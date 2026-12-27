import {
  type Category,
  type DatasetPoint,
  type DatasetSeriesMeta,
  type NormalizedDataset,
  NormalizedDatasetSchema,
} from "../schema/index.js";
import { parseCsv } from "./csv.js";

export interface OwidColumnMapping {
  csvColumn: string;
  key: string;
  label: string;
  unit: string;
  description?: string;
}

export interface OwidDatasetSpec {
  id: string;
  owidSlug: string;
  title: string;
  description: string;
  category: Category;
  columns: OwidColumnMapping[];
  /** Optional allowlist of Entity names to keep snapshots compact for static bundling. */
  entities?: string[];
  /** Optional minimum year filter (inclusive). */
  minYear?: number;
  /** Optional fallback attribution if OWID metadata omits citationShort. */
  fallbackAttribution: string;
}

interface OwidMetadataResponse {
  chart?: {
    title?: string;
    subtitle?: string;
    citation?: string;
  };
  dateDownloaded?: string;
  columns?: Record<
    string,
    {
      citationShort?: string;
      lastUpdated?: string;
      unit?: string;
    }
  >;
}

const OWID_BASE = "https://ourworldindata.org/grapher";

export function buildOwidUrls(slug: string) {
  return {
    sourceUrl: `${OWID_BASE}/${slug}`,
    dataUrl: `${OWID_BASE}/${slug}.csv?v=1&csvType=full&useColumnShortNames=false`,
    metadataUrl: `${OWID_BASE}/${slug}.metadata.json?v=1&csvType=full&useColumnShortNames=false`,
  };
}

function parseNumericCell(raw: string | undefined): number | null {
  if (raw === undefined) return null;
  const trimmed = raw.trim();
  if (trimmed === "") return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num)) return null;
  return num;
}

async function fetchTextWithRetry(url: string, attempts = 3): Promise<string> {
  let lastError: unknown;
  for (let i = 1; i <= attempts; i++) {
    try {
      const response = await fetch(url, {
        headers: {
          "User-Agent": "reality-data-sync/0.1 (+https://github.com)",
          Accept: "text/csv,application/json;q=0.9,*/*;q=0.8",
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText} for ${url}`);
      }
      return await response.text();
    } catch (error) {
      lastError = error;
      if (i < attempts) {
        await new Promise((resolve) => setTimeout(resolve, i * 1000));
      }
    }
  }
  throw lastError;
}

export async function fetchOwidDataset(
  spec: OwidDatasetSpec,
): Promise<NormalizedDataset> {
  const urls = buildOwidUrls(spec.owidSlug);

  const [csvText, metadataText] = await Promise.all([
    fetchTextWithRetry(urls.dataUrl),
    fetchTextWithRetry(urls.metadataUrl).catch(() => null),
  ]);

  let metadata: OwidMetadataResponse | null = null;
  if (metadataText) {
    try {
      metadata = JSON.parse(metadataText) as OwidMetadataResponse;
    } catch {
      metadata = null;
    }
  }

  const parsed = parseCsv(csvText);
  for (const col of spec.columns) {
    if (!parsed.headers.includes(col.csvColumn)) {
      throw new Error(
        `Dataset '${spec.id}' (${spec.owidSlug}): expected CSV column '${col.csvColumn}', found [${parsed.headers.join(", ")}]`,
      );
    }
  }

  const entityAllowlist = spec.entities ? new Set(spec.entities) : null;
  const records: DatasetPoint[] = [];
  const entitySet = new Set<string>();
  let minYear = Number.POSITIVE_INFINITY;
  let maxYear = Number.NEGATIVE_INFINITY;

  for (const row of parsed.rows) {
    const entity = row["Entity"]?.trim();
    const yearRaw = row["Year"]?.trim();
    if (!entity || !yearRaw) continue;
    if (entityAllowlist && !entityAllowlist.has(entity)) continue;

    const year = Number.parseInt(yearRaw, 10);
    if (!Number.isInteger(year)) continue;
    if (spec.minYear !== undefined && year < spec.minYear) continue;

    const codeRaw = row["Code"]?.trim() ?? "";
    const code = codeRaw.length > 0 ? codeRaw : null;

    const values: Record<string, number | null> = {};
    let hasAnyValue = false;
    for (const col of spec.columns) {
      const value = parseNumericCell(row[col.csvColumn]);
      values[col.key] = value;
      if (value !== null) {
        hasAnyValue = true;
      }
    }

    if (!hasAnyValue) continue;

    entitySet.add(entity);
    if (year < minYear) minYear = year;
    if (year > maxYear) maxYear = year;

    records.push({ entity, code, year, values });
  }

  if (records.length === 0) {
    throw new Error(
      `Dataset '${spec.id}' (${spec.owidSlug}) produced 0 records after filtering`,
    );
  }

  records.sort((a, b) =>
    a.entity === b.entity ? a.year - b.year : a.entity.localeCompare(b.entity),
  );

  const series: DatasetSeriesMeta[] = spec.columns.map((col) => ({
    key: col.key,
    label: col.label,
    unit: col.unit,
    ...(col.description ? { description: col.description } : {}),
  }));

  const firstMetaColumn = metadata?.columns
    ? Object.values(metadata.columns).find((c) => c.lastUpdated || c.citationShort)
    : undefined;

  const attribution =
    metadata?.chart?.citation?.trim() ||
    firstMetaColumn?.citationShort?.trim() ||
    spec.fallbackAttribution;

  const normalized: NormalizedDataset = {
    id: spec.id,
    title: spec.title,
    description: spec.description,
    category: spec.category,
    provenance: {
      provider: "our-world-in-data",
      sourceUrl: urls.sourceUrl,
      dataUrl: urls.dataUrl,
      metadataUrl: urls.metadataUrl,
      attribution,
      license: "CC-BY-4.0",
      fetchedAt: new Date().toISOString(),
      ...(firstMetaColumn?.lastUpdated
        ? { sourceLastUpdated: firstMetaColumn.lastUpdated }
        : {}),
    },
    yearRange: { min: minYear, max: maxYear },
    entities: [...entitySet].sort((a, b) => a.localeCompare(b)),
    series,
    records,
  };

  return NormalizedDatasetSchema.parse(normalized);
}
