import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import {
  type Category,
  type DatasetManifest,
  DatasetManifestSchema,
  type NormalizedDataset,
  NormalizedDatasetSchema,
  type Topic,
  TopicSchema,
} from "../schema/index.js";

const DEFAULT_DATA_DIR = path.resolve(process.cwd(), "data");

export function getDataPaths(dataDir = DEFAULT_DATA_DIR) {
  return {
    root: dataDir,
    topicsDir: path.join(dataDir, "topics"),
    datasetsDir: path.join(dataDir, "datasets"),
    manifestPath: path.join(dataDir, "datasets", "manifest.json"),
  };
}

export async function getAllTopics(dataDir = DEFAULT_DATA_DIR): Promise<Topic[]> {
  const { topicsDir } = getDataPaths(dataDir);
  const files = (await readdir(topicsDir))
    .filter((name) => name.endsWith(".json"))
    .sort((a, b) => a.localeCompare(b));

  const topics = await Promise.all(
    files.map(async (file) => {
      const raw = await readFile(path.join(topicsDir, file), "utf8");
      const parsed = TopicSchema.parse(JSON.parse(raw));
      const expectedFile = `${parsed.slug}.json`;
      if (file !== expectedFile) {
        throw new Error(
          `Topic file '${file}' does not match its slug '${parsed.slug}' (expected '${expectedFile}')`,
        );
      }
      return parsed;
    }),
  );

  return topics;
}

export async function getTopicBySlug(
  slug: string,
  dataDir = DEFAULT_DATA_DIR,
): Promise<Topic | null> {
  const { topicsDir } = getDataPaths(dataDir);
  const filePath = path.join(topicsDir, `${slug}.json`);
  try {
    const raw = await readFile(filePath, "utf8");
    return TopicSchema.parse(JSON.parse(raw));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return null;
    }
    throw error;
  }
}

export async function getTopicsByCategory(
  category: Category,
  dataDir = DEFAULT_DATA_DIR,
): Promise<Topic[]> {
  const all = await getAllTopics(dataDir);
  return all.filter((topic) => topic.category === category);
}

export async function getDatasetById(
  id: string,
  dataDir = DEFAULT_DATA_DIR,
): Promise<NormalizedDataset | null> {
  const { datasetsDir } = getDataPaths(dataDir);
  const filePath = path.join(datasetsDir, `${id}.json`);
  try {
    const raw = await readFile(filePath, "utf8");
    return NormalizedDatasetSchema.parse(JSON.parse(raw));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return null;
    }
    throw error;
  }
}

export async function getAllDatasets(
  dataDir = DEFAULT_DATA_DIR,
): Promise<NormalizedDataset[]> {
  const { datasetsDir } = getDataPaths(dataDir);
  const files = (await readdir(datasetsDir))
    .filter((name) => name.endsWith(".json") && name !== "manifest.json")
    .sort((a, b) => a.localeCompare(b));

  return Promise.all(
    files.map(async (file) => {
      const raw = await readFile(path.join(datasetsDir, file), "utf8");
      return NormalizedDatasetSchema.parse(JSON.parse(raw));
    }),
  );
}

export async function getDatasetManifest(
  dataDir = DEFAULT_DATA_DIR,
): Promise<DatasetManifest> {
  const { manifestPath } = getDataPaths(dataDir);
  const raw = await readFile(manifestPath, "utf8");
  return DatasetManifestSchema.parse(JSON.parse(raw));
}
