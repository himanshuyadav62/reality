import { createHash } from "node:crypto";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import {
  getAllDatasets,
  getAllTopics,
  getDataPaths,
  getDatasetManifest,
} from "../src/lib/load-data";
import type { NormalizedDataset } from "../src/schema/index";

async function main() {
  const paths = getDataPaths();
  const errors: string[] = [];

  const [datasets, manifest, topics] = await Promise.all([
    getAllDatasets(),
    getDatasetManifest(),
    getAllTopics(),
  ]);

  const datasetMap = new Map<string, NormalizedDataset>();
  for (const dataset of datasets) {
    datasetMap.set(dataset.id, dataset);
  }

  // 1. Verify manifest matches every dataset file and SHA-256 checksum
  if (manifest.datasets.length !== datasets.length) {
    errors.push(
      `Manifest lists ${manifest.datasets.length} datasets, but ${datasets.length} dataset files exist on disk.`,
    );
  }

  for (const entry of manifest.datasets) {
    const dataset = datasetMap.get(entry.id);
    if (!dataset) {
      errors.push(`Manifest entry '${entry.id}' has no matching JSON file.`);
      continue;
    }

    const raw = await readFile(path.join(paths.datasetsDir, entry.file), "utf8");
    const actualHash = createHash("sha256").update(raw).digest("hex");
    if (actualHash !== entry.sha256) {
      errors.push(
        `Checksum mismatch for dataset '${entry.id}' (${entry.file}): run 'pnpm sync:data' to refresh manifest.`,
      );
    }
  }

  // 2. Verify topic cross-references against datasets, entities, and series keys
  for (const topic of topics) {
    for (const metric of topic.metrics) {
      if (metric.datasetId && !datasetMap.has(metric.datasetId)) {
        errors.push(
          `Topic '${topic.slug}' metric '${metric.id}' references missing dataset '${metric.datasetId}'.`,
        );
      }
    }

    for (const chart of topic.charts) {
      const dataset = datasetMap.get(chart.datasetId);
      if (!dataset) {
        errors.push(
          `Topic '${topic.slug}' chart '${chart.title}' references missing dataset '${chart.datasetId}'.`,
        );
        continue;
      }

      const validSeries = new Set(dataset.series.map((s) => s.key));
      for (const seriesKey of chart.seriesKeys) {
        if (!validSeries.has(seriesKey)) {
          errors.push(
            `Topic '${topic.slug}' chart '${chart.title}' references unknown series '${seriesKey}' in dataset '${dataset.id}'.`,
          );
        }
      }

      const validEntities = new Set(dataset.entities);
      for (const entity of chart.defaultEntities) {
        if (!validEntities.has(entity)) {
          errors.push(
            `Topic '${topic.slug}' chart '${chart.title}' references unknown entity '${entity}' in dataset '${dataset.id}'.`,
          );
        }
      }
    }

    const mediaAssets = [
      { kind: "surface", media: topic.surface.media },
      { kind: "reality", media: topic.reality.media },
    ] as const;

    for (const { kind, media } of mediaAssets) {
      if (!media || !media.url.startsWith("/")) continue;
      const diskPath = path.join(process.cwd(), "public", media.url.slice(1));
      try {
        const fileStat = await stat(diskPath);
        if (!fileStat.isFile() || fileStat.size === 0) {
          errors.push(
            `Topic '${topic.slug}' ${kind}.media file '${media.url}' is empty or not a file.`,
          );
        }
      } catch {
        errors.push(
          `Topic '${topic.slug}' ${kind}.media file '${media.url}' is missing from public/.`,
        );
      }
    }
  }

  if (errors.length > 0) {
    console.error(`Validation failed with ${errors.length} error(s):\n`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `Validation passed: ${datasets.length} datasets (checksums verified) and ${topics.length} topics validated cleanly.`,
  );
}

main().catch((error) => {
  console.error("Validation error:", error);
  process.exit(1);
});
