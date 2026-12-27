import { z } from "zod";
import {
  CategorySchema,
  CitationSchema,
  ContentWarningSchema,
  HttpsUrlSchema,
  IsoDateSchema,
  MediaAssetSchema,
  SlugSchema,
} from "./common.js";

export const CitedFactSchema = z.object({
  statement: z.string().min(10).max(400),
  citationId: SlugSchema,
});
export type CitedFact = z.infer<typeof CitedFactSchema>;

export const SurfaceViewSchema = z.object({
  headline: z.string().min(5).max(160),
  summary: z.string().min(20).max(600),
  commonPerceptions: z.array(z.string().min(5).max(200)).min(2).max(6),
  media: MediaAssetSchema.optional(),
});
export type SurfaceView = z.infer<typeof SurfaceViewSchema>;

export const RealityViewSchema = z.object({
  headline: z.string().min(5).max(160),
  summary: z.string().min(20).max(800),
  keyFacts: z.array(CitedFactSchema).min(2).max(8),
  media: MediaAssetSchema.optional(),
});
export type RealityView = z.infer<typeof RealityViewSchema>;

export const MetricHighlightSchema = z.object({
  id: SlugSchema,
  label: z.string().min(3).max(100),
  value: z.string().min(1).max(40),
  unit: z.string().max(60).optional(),
  context: z.string().min(10).max(300),
  citationId: SlugSchema,
  datasetId: SlugSchema.optional(),
});
export type MetricHighlight = z.infer<typeof MetricHighlightSchema>;

export const SupplyChainStageSchema = z.object({
  order: z.number().int().positive(),
  stage: z.string().min(2).max(100),
  locationHint: z.string().max(120).optional(),
  whatHappens: z.string().min(15).max(400),
  hiddenCost: z.string().min(15).max(400),
  citationId: SlugSchema,
});
export type SupplyChainStage = z.infer<typeof SupplyChainStageSchema>;

export const ChartBindingSchema = z.object({
  datasetId: SlugSchema,
  title: z.string().min(5).max(160),
  subtitle: z.string().min(10).max(300),
  recommendedChart: z.enum([
    "line",
    "bar",
    "stacked-bar",
    "area",
    "comparison",
  ]),
  defaultEntities: z.array(z.string().min(1)).min(1),
  seriesKeys: z.array(z.string().min(1)).min(1),
  note: z.string().max(300).optional(),
});
export type ChartBinding = z.infer<typeof ChartBindingSchema>;

export const AlternativeActionSchema = z.object({
  title: z.string().min(3).max(120),
  description: z.string().min(15).max(400),
  impactLevel: z.enum(["individual", "community", "systemic"]),
  learnMoreUrl: HttpsUrlSchema.optional(),
});
export type AlternativeAction = z.infer<typeof AlternativeActionSchema>;

export const TopicSchema = z
  .object({
    slug: SlugSchema,
    title: z.string().min(3).max(120),
    everydayObject: z.string().min(5).max(140),
    category: CategorySchema,
    tags: z.array(SlugSchema).min(1).max(10),
    publishedAt: IsoDateSchema,
    updatedAt: IsoDateSchema,
    contentWarning: ContentWarningSchema,
    surface: SurfaceViewSchema,
    reality: RealityViewSchema,
    metrics: z.array(MetricHighlightSchema).min(2).max(6),
    supplyChain: z.array(SupplyChainStageSchema).min(3).max(8),
    charts: z.array(ChartBindingSchema).min(1).max(4),
    alternatives: z.array(AlternativeActionSchema).min(2).max(6),
    citations: z.array(CitationSchema).min(1),
  })
  .superRefine((topic, ctx) => {
    const citationIds = new Set<string>();
    for (let i = 0; i < topic.citations.length; i++) {
      const citation = topic.citations[i];
      if (!citation) continue;
      if (citationIds.has(citation.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["citations", i, "id"],
          message: `Duplicate citation id '${citation.id}'`,
        });
      }
      citationIds.add(citation.id);
    }

    const assertCitation = (id: string, path: (string | number)[]) => {
      if (!citationIds.has(id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path,
          message: `Unknown citationId '${id}' (not listed in topic.citations)`,
        });
      }
    };

    topic.reality.keyFacts.forEach((fact, index) => {
      assertCitation(fact.citationId, ["reality", "keyFacts", index, "citationId"]);
    });

    topic.metrics.forEach((metric, index) => {
      assertCitation(metric.citationId, ["metrics", index, "citationId"]);
    });

    topic.supplyChain.forEach((stage, index) => {
      assertCitation(stage.citationId, ["supplyChain", index, "citationId"]);
      const expectedOrder = index + 1;
      if (stage.order !== expectedOrder) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["supplyChain", index, "order"],
          message: `Expected supplyChain[${index}].order to be ${expectedOrder}, got ${stage.order}`,
        });
      }
    });

    if (topic.reality.media?.isGraphic) {
      if (!topic.contentWarning.required || !topic.contentWarning.blurMediaByDefault) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["contentWarning"],
          message:
            "Topics with graphic reality media must set contentWarning.required and blurMediaByDefault to true",
        });
      }
    }
  });
export type Topic = z.infer<typeof TopicSchema>;
