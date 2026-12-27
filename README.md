# reality

Data layer, strict TypeScript/Zod schemas, and automated open-dataset ingestion pipeline for the **Reality** ("Surface vs. Reality") web project—revealing the documented human, animal, and environmental reality behind everyday products.

Designed to plug directly into a static-first **Next.js (App Router)** site hosted on **Vercel**.

## Structure

- `src/schema/` — Strict Zod schemas and inferred TypeScript types:
  - `common.ts` — Categories (`food`, `fashion`, `tech`, `plastics`), licenses, content warnings, citations, and media attribution.
  - `dataset.ts` — `NormalizedDatasetSchema` and `DatasetManifestSchema` for open-data snapshots.
  - `topic.ts` — `TopicSchema` enforcing internal referential integrity (all `citationId` references must exist, supply-chain steps are sequential, graphic media requires `contentWarning.required` and `blurMediaByDefault`).
- `src/ingestion/` — Zero-dependency RFC-4180 CSV parser (`csv.ts`), Our World in Data Chart Data API fetcher (`owid.ts`), and declarative dataset registry (`registry.ts`).
- `src/lib/load-data.ts` — Typed filesystem loaders (`getAllTopics`, `getTopicBySlug`, `getTopicsByCategory`, `getDatasetById`, `getDatasetManifest`) ready for Next.js Server Components and `generateStaticParams`.
- `scripts/sync-datasets.ts` — Fetches live CSV + metadata JSON from open-data providers, normalizes and validates them, and writes snapshots + SHA-256 `manifest.json` into `data/datasets/`.
- `scripts/validate-content.ts` — CI / pre-build check validating all dataset checksums, topic schemas, and cross-references between topic charts/metrics and dataset entities/series.
- `data/datasets/` — 25 live-synced CC BY open datasets (~1.37 MB total, well within Vercel Hobby static limits).
- `data/topics/` — 15 curated flagship topics spanning Food & Animal Welfare (7), Fashion & Labor (3), Tech & Electronics (3), and Plastics & Packaging (2).

## Commands

```bash
pnpm install

# Refresh all open dataset snapshots from live sources
pnpm sync:data

# Preview a single dataset sync without writing files
pnpm sync:data -- --dry-run --only=animals-slaughtered-for-meat

# Run TypeScript check, cross-file content validation, and unit/integrity tests
pnpm check
```

## Datasets Included

| Dataset ID | Category | Primary Source (via Our World in Data, CC BY) |
| :--- | :--- | :--- |
| `animals-slaughtered-for-meat` | `food` | UN FAO (1961–2024) |
| `laying-hens-housing` | `food` | European Commission, USDA, Defra, Welfare Footprint Institute |
| `hen-pain-by-system` | `food` | Welfare Footprint Institute (2021) |
| `food-emissions-supply-chain` | `food` | Poore & Nemecek (2018), *Science* |
| `plastic-use-by-sector` | `fashion` | OECD Global Plastics Outlook (1990–2019) |
| `child-labor-prevalence` | `fashion` | ILO & UNICEF (2000–2024) |
| `child-labor-by-sector` | `fashion` | ILO & UNICEF (2024) |
| `cobalt-production` | `tech` | Energy Institute Statistical Review of World Energy (1995–2025) |
| `ewaste-recycling-rate` | `tech` | UNSD & UNEP (2010–2022) |
| `global-plastics-production` | `plastics` | Geyer et al. (2017) & OECD (2022) |
| `plastic-waste-fate-share` | `plastics` | OECD Global Plastics Outlook (2000–2019) |
| `environmental-footprint-milks` | `food` | Poore & Nemecek (2018), *Science* |
| `milk-production-tonnes` | `food` | UN FAO (1961–2024) |
| `cocoa-bean-production` | `food` | UN FAO (1961–2024) |
| `coffee-bean-production` | `food` | UN FAO (1961–2024) |
| `palm-oil-production` | `food` | UN FAO (1961–2023) |
| `deforestation-by-commodity` | `food` | Singh & Persson (2026) (2001–2023) |
| `fish-stocks-status` | `food` | UN FAO (1974–2023) |
| `capture-vs-aquaculture` | `food` | UN FAO via World Bank (1960–2024) |
| `data-centers-electricity-share` | `tech` | International Energy Agency (IEA) (2020–2025) |
| `electricity-generation-mix` | `tech` | Ember & Energy Institute (1985–2025) |
| `lithium-production` | `tech` | Energy Institute Statistical Review of World Energy (1995–2025) |
| `ocean-plastic-emissions` | `plastics` | Meijer et al. (2021), *Science Advances* |
| `plastic-waste-per-capita` | `plastics` | Jambeck et al. (2015), *Science* |
| `freshwater-stress` | `fashion` | UN FAO (2000–2023) |

## Adding a New Dataset or Topic

1. Add a new `OwidDatasetSpec` entry in `src/ingestion/registry.ts` and run `pnpm sync:data`.
2. Add a new JSON file in `data/topics/<slug>.json` matching `TopicSchema`.
3. Run `pnpm check` to verify schemas, citations, checksums, and chart bindings.
