import { z } from "zod";
import {
  CategorySchema,
  HttpsUrlSchema,
  LicenseSchema,
  SlugSchema,
} from "./common.js";

export const DatasetSeriesMetaSchema = z.object({
  key: z.string().min(1),
  label: z.string().min(1),
  unit: z.string().min(1),
  description: z.string().optional(),
});
export type DatasetSeriesMeta = z.infer<typeof DatasetSeriesMetaSchema>;

export const DatasetPointSchema = z.object({
  entity: z.string().min(1),
  code: z.string().min(1).nullable(),
  year: z.number().int().min(1800).max(2100),
  values: z.record(z.string(), z.number().finite().nullable()),
});
export type DatasetPoint = z.infer<typeof DatasetPointSchema>;

export const DatasetProvenanceSchema = z.object({
  provider: z.enum([
    "our-world-in-data",
    "us-dol",
    "wikirate",
    "usgs",
    "other",
  ]),
  sourceUrl: HttpsUrlSchema,
  dataUrl: HttpsUrlSchema,
  metadataUrl: HttpsUrlSchema.optional(),
  attribution: z.string().min(3).max(400),
  license: LicenseSchema,
  fetchedAt: z.string().datetime(),
  sourceLastUpdated: z.string().optional(),
});
export type DatasetProvenance = z.infer<typeof DatasetProvenanceSchema>;

export const NormalizedDatasetSchema = z
  .object({
    id: SlugSchema,
    title: z.string().min(3).max(200),
    description: z.string().min(10).max(800),
    category: CategorySchema,
    provenance: DatasetProvenanceSchema,
    yearRange: z.object({
      min: z.number().int(),
      max: z.number().int(),
    }),
    entities: z.array(z.string().min(1)).min(1),
    series: z.array(DatasetSeriesMetaSchema).min(1),
    records: z.array(DatasetPointSchema).min(1),
  })
  .superRefine((dataset, ctx) => {
    if (dataset.yearRange.min > dataset.yearRange.max) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["yearRange"],
        message: "yearRange.min cannot exceed yearRange.max",
      });
    }

    const declaredSeries = new Set(dataset.series.map((item) => item.key));
    if (declaredSeries.size !== dataset.series.length) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["series"],
        message: "Dataset series keys must be unique",
      });
    }

    for (let i = 0; i < dataset.records.length; i++) {
      const record = dataset.records[i];
      if (!record) continue;
      for (const key of Object.keys(record.values)) {
        if (!declaredSeries.has(key)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ["records", i, "values", key],
            message: `Record contains undeclared series key '${key}'`,
          });
        }
      }
    }
  });
export type NormalizedDataset = z.infer<typeof NormalizedDatasetSchema>;

export const DatasetManifestEntrySchema = z.object({
  id: SlugSchema,
  file: z.string().min(1),
  category: CategorySchema,
  title: z.string().min(3),
  recordCount: z.number().int().positive(),
  entityCount: z.number().int().positive(),
  yearRange: z.object({
    min: z.number().int(),
    max: z.number().int(),
  }),
  license: LicenseSchema,
  sha256: z.string().regex(/^[a-f0-9]{64}$/),
  fetchedAt: z.string().datetime(),
});
export type DatasetManifestEntry = z.infer<typeof DatasetManifestEntrySchema>;

export const DatasetManifestSchema = z.object({
  generatedAt: z.string().datetime(),
  datasets: z.array(DatasetManifestEntrySchema),
});
export type DatasetManifest = z.infer<typeof DatasetManifestSchema>;
