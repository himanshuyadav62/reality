import assert from "node:assert/strict";
import { stat } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import {
  getAllDatasets,
  getAllTopics,
  getDatasetById,
  getDatasetManifest,
  getTopicBySlug,
  getTopicsByCategory,
} from "../src/lib/load-data";

describe("synced datasets and curated topics integrity", () => {
  it("loads all synced datasets and matches manifest", async () => {
    const [datasets, manifest] = await Promise.all([
      getAllDatasets(),
      getDatasetManifest(),
    ]);

    assert.ok(datasets.length >= 25, "Expected at least 25 open datasets");
    assert.equal(manifest.datasets.length, datasets.length);

    for (const entry of manifest.datasets) {
      const ds = await getDatasetById(entry.id);
      assert.ok(ds, `Expected dataset '${entry.id}' to load`);
      assert.equal(ds.records.length, entry.recordCount);
    }
  });

  it("covers all four broad everyday categories with validated topics", async () => {
    const topics = await getAllTopics();
    assert.ok(topics.length >= 15, "Expected at least 15 flagship topics");

    for (const category of ["food", "fashion", "tech", "plastics"] as const) {
      const matching = await getTopicsByCategory(category);
      assert.ok(
        matching.length >= 2,
        `Expected at least 2 topics in category '${category}'`,
      );
    }

    const meat = await getTopicBySlug("factory-farmed-meat");
    assert.ok(meat);
    assert.equal(meat.contentWarning.required, true);
    assert.equal(meat.contentWarning.blurMediaByDefault, true);
  });

  it("ensures every topic chart binds to valid datasets, entities, and series", async () => {
    const topics = await getAllTopics();

    for (const topic of topics) {
      for (const chart of topic.charts) {
        const dataset = await getDatasetById(chart.datasetId);
        assert.ok(
          dataset,
          `Topic '${topic.slug}' references missing dataset '${chart.datasetId}'`,
        );

        const seriesKeys = new Set(dataset.series.map((s) => s.key));
        for (const key of chart.seriesKeys) {
          assert.ok(
            seriesKeys.has(key),
            `Topic '${topic.slug}' chart references unknown series '${key}' in '${dataset.id}'`,
          );
        }

        const entities = new Set(dataset.entities);
        for (const entity of chart.defaultEntities) {
          assert.ok(
            entities.has(entity),
            `Topic '${topic.slug}' chart references unknown entity '${entity}' in '${dataset.id}'`,
          );
        }
      }
    }
  });

  it("ensures every topic has verified Surface and Reality documentary imagery on disk", async () => {
    const topics = await getAllTopics();

    for (const topic of topics) {
      assert.ok(
        topic.surface.media,
        `Topic '${topic.slug}' should define surface.media`,
      );
      assert.ok(
        topic.reality.media,
        `Topic '${topic.slug}' should define reality.media`,
      );

      for (const media of [topic.surface.media, topic.reality.media]) {
        assert.ok(
          media.sourceUrl,
          `Topic '${topic.slug}' media '${media.url}' should include a sourceUrl for attribution`,
        );
        if (media.url.startsWith("/")) {
          const diskPath = path.join(process.cwd(), "public", media.url.slice(1));
          const fileStat = await stat(diskPath);
          assert.ok(
            fileStat.isFile() && fileStat.size > 0,
            `Topic '${topic.slug}' media file '${media.url}' must exist on disk`,
          );
        }
      }
    }
  });
});
