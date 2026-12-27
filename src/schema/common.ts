import { z } from "zod";

export const CategorySchema = z.enum(["food", "fashion", "tech", "plastics"]);
export type Category = z.infer<typeof CategorySchema>;

export const CATEGORY_META: Record<
  Category,
  { label: string; description: string }
> = {
  food: {
    label: "Food & Animal Welfare",
    description:
      "Hidden confinement, slaughter scale, and environmental footprint behind everyday meals.",
  },
  fashion: {
    label: "Fashion & Labor",
    description:
      "Synthetic fiber growth, garment supply chains, and labor conditions behind low-cost clothing.",
  },
  tech: {
    label: "Tech & Electronics",
    description:
      "Critical mineral extraction and global electronic waste behind phones, laptops, and batteries.",
  },
  plastics: {
    label: "Plastics & Packaging",
    description:
      "Exponential polymer production and what actually happens to single-use packaging after disposal.",
  },
};

export const LicenseSchema = z.enum([
  "CC-BY-4.0",
  "CC-BY-3.0",
  "CC-BY-2.5",
  "CC-BY-2.0",
  "CC-BY-SA-4.0",
  "CC-BY-SA-3.0",
  "CC-BY-SA-2.0",
  "CC0-1.0",
  "ODbL-1.0",
  "PUBLIC-DOMAIN",
  "NON-COMMERCIAL-EDITORIAL",
  "OTHER",
]);
export type License = z.infer<typeof LicenseSchema>;

export const IsoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Expected ISO date formatted as YYYY-MM-DD");

export const SlugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Expected lowercase kebab-case slug");

export const HttpsUrlSchema = z
  .string()
  .url()
  .refine((value) => value.startsWith("https://"), {
    message: "External URLs must use https://",
  });

export const ContentWarningSchema = z
  .object({
    required: z.boolean(),
    severity: z.enum(["none", "mild", "moderate", "graphic"]),
    label: z.string().min(5).max(200).optional(),
    blurMediaByDefault: z.boolean(),
  })
  .superRefine((warning, ctx) => {
    if (warning.required) {
      if (warning.severity === "none") {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["severity"],
          message:
            "Severity cannot be 'none' when a content warning is required",
        });
      }
      if (!warning.label) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["label"],
          message: "A descriptive label is required when contentWarning.required is true",
        });
      }
    }
  });
export type ContentWarning = z.infer<typeof ContentWarningSchema>;

export const CitationSchema = z.object({
  id: SlugSchema,
  title: z.string().min(3).max(240),
  publisher: z.string().min(2).max(160),
  year: z.number().int().min(1900).max(2100),
  url: HttpsUrlSchema,
  license: LicenseSchema.optional(),
  accessedAt: IsoDateSchema,
  notes: z.string().max(400).optional(),
});
export type Citation = z.infer<typeof CitationSchema>;

export const MediaAssetSchema = z.object({
  url: z
    .string()
    .min(1)
    .refine(
      (value) => value.startsWith("https://") || value.startsWith("/"),
      "Media URL must be an https:// URL or a root-relative path",
    ),
  alt: z.string().min(5).max(240),
  caption: z.string().max(320).optional(),
  credit: z.string().min(2).max(160),
  sourceUrl: HttpsUrlSchema.optional(),
  license: LicenseSchema,
  isGraphic: z.boolean(),
});
export type MediaAsset = z.infer<typeof MediaAssetSchema>;
