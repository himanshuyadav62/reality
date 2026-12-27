import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fetchOwidDataset } from "../src/ingestion/owid.js";
import { OWID_DATASET_REGISTRY } from "../src/ingestion/registry.js";
import {
  type DatasetManifest,
  type DatasetManifestEntry,
  DatasetManifestSchema,
} from "../src/schema/index.js";

interface CliOptions {
  dryRun: boolean;
  only: Set<string> | null;
}

function parseArgs(argv: string[]): CliOptions {
  let dryRun = false;
  let only: Set<string> | null = null;

  for (const arg of argv) {
    if (arg === "--") {
      continue;
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg.startsWith("--only=")) {
      const ids = arg
        .slice("--only=".length)
        .split(",")
        .map((id) => id.trim())
        .filter(Boolean);
      only = new Set(ids);
    } else if (arg === "--help" || arg === "-h") {
      console.log(
        [
          "Usage: pnpm sync:data [--dry-run] [--only=id1,id2]",
          "",
          "Available dataset IDs:",
          ...OWID_DATASET_REGISTRY.map(
            (spec) => `  - ${spec.id} (${spec.category})`,
          ),
        ].join("\n"),
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return { dryRun, only };
}

async function readExistingManifest(
  manifestPath: string,
): Promise<Map<string, DatasetManifestEntry>> {
  const map = new Map<string, DatasetManifestEntry>();
  try {
    const raw = await readFile(manifestPath, "utf8");
    const parsed = DatasetManifestSchema.parse(JSON.parse(raw));
    for (const entry of parsed.datasets) {
      map.set(entry.id, entry);
    }
  } catch {
    // No existing manifest yet.
  }
  return map;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const specs = options.only
    ? OWID_DATASET_REGISTRY.filter((spec) => options.only?.has(spec.id))
    : OWID_DATASET_REGISTRY;

  if (specs.length === 0) {
    throw new Error("No matching datasets found for --only filter.");
  }

  const datasetsDir = path.resolve(process.cwd(), "data", "datasets");
  const manifestPath = path.join(datasetsDir, "manifest.json");

  if (!options.dryRun) {
    await mkdir(datasetsDir, { recursive: true });
  }

  const manifestEntries = options.only
    ? await readExistingManifest(manifestPath)
    : new Map<string, DatasetManifestEntry>();

  console.log(
    `${options.dryRun ? "[DRY RUN] " : ""}Syncing ${specs.length} open dataset(s)...\n`,
  );

  let totalBytes = 0;

  for (const spec of specs) {
    const start = Date.now();
    const dataset = await fetchOwidDataset(spec);
    const serialized = `${JSON.stringify(dataset, null, 2)}\n`;
    const byteSize = Buffer.byteLength(serialized, "utf8");
    totalBytes += byteSize;

    const sha256 = createHash("sha256").update(serialized).digest("hex");
    const fileName = `${dataset.id}.json`;

    if (!options.dryRun) {
      await writeFile(path.join(datasetsDir, fileName), serialized, "utf8");
    }

    manifestEntries.set(dataset.id, {
      id: dataset.id,
      file: fileName,
      category: dataset.category,
      title: dataset.title,
      recordCount: dataset.records.length,
      entityCount: dataset.entities.length,
      yearRange: dataset.yearRange,
      license: dataset.provenance.license,
      sha256,
      fetchedAt: dataset.provenance.fetchedAt,
    });

    const elapsedMs = Date.now() - start;
    console.log(
      `  OK  ${dataset.id.padEnd(32)} ${String(dataset.records.length).padStart(4)} rows | ` +
        `${String(dataset.entities.length).padStart(2)} entities | ` +
        `${dataset.yearRange.min}-${dataset.yearRange.max} | ` +
        `${(byteSize / 1024).toFixed(1).padStart(6)} KB (${elapsedMs}ms)`,
    );
  }

  const manifest: DatasetManifest = DatasetManifestSchema.parse({
    generatedAt: new Date().toISOString(),
    datasets: [...manifestEntries.values()].sort((a, b) =>
      a.id.localeCompare(b.id),
    ),
  });

  if (!options.dryRun) {
    await writeFile(
      manifestPath,
      `${JSON.stringify(manifest, null, 2)}\n`,
      "utf8",
    );
  }

  console.log(
    `\nDone. ${specs.length} dataset(s), total snapshot size: ${(totalBytes / 1024).toFixed(1)} KB.`,
  );
}

main().catch((error) => {
  console.error("Dataset sync failed:", error);
  process.exit(1);
});
