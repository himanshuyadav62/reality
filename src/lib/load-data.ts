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
} from "../schema/index";

export function getDataPaths(dataDir?: string) {
  const root = dataDir ?? path.join(process.cwd(), "data");
  return {
    root,
    topicsDir: path.join(root, "topics"),
    datasetsDir: path.join(root, "datasets"),
    manifestPath: path.join(root, "datasets", "manifest.json"),
  };
}

export async function getAllTopics(dataDir?: string): Promise<Topic[]> {
  const topicsDir = dataDir
    ? path.join(dataDir, "topics")
    : path.join(process.cwd(), "data", "topics");
  const files = (await readdir(/*turbopackIgnore: true*/ topicsDir))
    .filter((name) => name.endsWith(".json"))
    .sort((a, b) => a.localeCompare(b));

  const topics = await Promise.all(
    files.map(async (file) => {
      const raw = await readFile(
        /*turbopackIgnore: true*/ path.join(topicsDir, file),
        "utf8",
      );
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
  dataDir?: string,
): Promise<Topic | null> {
  const filePath = dataDir
    ? path.join(dataDir, "topics", `${slug}.json`)
    : path.join(process.cwd(), "data", "topics", `${slug}.json`);
  try {
    const raw = await readFile(/*turbopackIgnore: true*/ filePath, "utf8");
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
  dataDir?: string,
): Promise<Topic[]> {
  const all = await getAllTopics(dataDir);
  return all.filter((topic) => topic.category === category);
}

export async function getDatasetById(
  id: string,
  dataDir?: string,
): Promise<NormalizedDataset | null> {
  const filePath = dataDir
    ? path.join(dataDir, "datasets", `${id}.json`)
    : path.join(process.cwd(), "data", "datasets", `${id}.json`);
  try {
    const raw = await readFile(/*turbopackIgnore: true*/ filePath, "utf8");
    return NormalizedDatasetSchema.parse(JSON.parse(raw));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return null;
    }
    throw error;
  }
}

export async function getAllDatasets(
  dataDir?: string,
): Promise<NormalizedDataset[]> {
  const datasetsDir = dataDir
    ? path.join(dataDir, "datasets")
    : path.join(process.cwd(), "data", "datasets");
  const files = (await readdir(/*turbopackIgnore: true*/ datasetsDir))
    .filter((name) => name.endsWith(".json") && name !== "manifest.json")
    .sort((a, b) => a.localeCompare(b));

  return Promise.all(
    files.map(async (file) => {
      const raw = await readFile(
        /*turbopackIgnore: true*/ path.join(datasetsDir, file),
        "utf8",
      );
      return NormalizedDatasetSchema.parse(JSON.parse(raw));
    }),
  );
}

export async function getDatasetManifest(
  dataDir?: string,
): Promise<DatasetManifest> {
  const manifestPath = dataDir
    ? path.join(dataDir, "datasets", "manifest.json")
    : path.join(process.cwd(), "data", "datasets", "manifest.json");
  const raw = await readFile(/*turbopackIgnore: true*/ manifestPath, "utf8");
  return DatasetManifestSchema.parse(JSON.parse(raw));
}
