# reality

An interactive open-data web app revealing the documented animal, human, and environmental realities behind everyday food, fashion, tech, and plastics—built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Recharts**, and **Zod**, and optimized for **Vercel's Hobby plan**.

## Features

- **Surface vs. Reality Interactive Archive (`/`)**: Above-the-fold curtain preview, category filters, instant search, per-card and global **Reveal Reality** toggles across 15 everyday investigations.
- **Topic Deep-Dive Dossiers (`/topics/[slug]`)**: Statically pre-rendered (`generateStaticParams`) with consent-first content warnings, interactive Surface-vs-Reality reveal, key verified metrics, interactive Recharts visualizations driven by live-synced open datasets, stage-by-stage supply-chain timelines, constructive alternatives, and numbered primary citations.
- **Pre-Rendered Social Share Cards (`/topics/[slug]/opengraph-image`)**: 1200×630 PNG Open Graph cards generated at build time for every topic.
- **A Day in Your Life (`/daily-life`)**: Interactive daily routine builder mapping ordinary habits to their connected supply chains.
- **Data & Methodology (`/methodology`)**: Editorial standards and live table of all **25 synced CC BY datasets** with SHA-256 verification hashes and primary source links.
- **Vercel Hobby Optimizations**: Full static pre-rendering (`35/35` routes), `images: { unoptimized: true }` to avoid the 5,000/mo image transformation cap, `@vercel/analytics` wired in `src/app/layout.tsx`, and total dataset snapshots kept at ~1.37 MB.

## Structure

- `src/app/` — Next.js App Router pages, layout, global styles, and static Open Graph image route.
- `src/components/` — Interactive client components (`HeroSpotlight`, `TopicExplorer`, `SurfaceRealityReveal`, `DatasetChart`, `DailyLifeExplorer`) and layout chrome.
- `src/schema/` — Strict Zod schemas (`common.ts`, `dataset.ts`, `topic.ts`) enforcing citation integrity, sequential supply-chain stages, and content-warning safeguards.
- `src/ingestion/` — RFC-4180 CSV parser (`csv.ts`), Our World in Data Chart Data API fetcher (`owid.ts`), and declarative 25-dataset registry (`registry.ts`).
- `src/lib/` — Typed filesystem loaders (`load-data.ts`) and number/category formatters (`format.ts`).
- `scripts/` — `sync-datasets.ts` (live open-data sync + SHA-256 manifest) and `validate-content.ts` (pre-build integrity validator).
- `data/datasets/` — 25 live-synced CC BY open datasets (~1.37 MB total).
- `data/topics/` — 15 curated flagship topics across Food & Animal Welfare (7), Fashion & Labor (3), Tech & Electronics (3), and Plastics & Packaging (2).

## Commands

```bash
pnpm install

# Run local Next.js dev server
pnpm dev

# Validate all datasets & topics, then build production static bundle
pnpm build

# Refresh all 25 open dataset snapshots from live sources
pnpm sync:data

# Preview a single dataset sync without writing files
pnpm sync:data --dry-run --only=animals-slaughtered-for-meat

# Run TypeScript check, cross-file content validation, and unit/integrity tests
pnpm check
```

## Deploying on Vercel (Hobby Plan)

1. Merge this repository branch to `main`.
2. In the [Vercel Dashboard](https://vercel.com/new), import your GitHub repository (`reality`).
3. Keep the default Next.js settings (`Build Command: pnpm build`, `Install Command: pnpm install`).
4. Click **Deploy** — Vercel will run `pnpm validate && next build`, pre-render all 35 static routes and Open Graph cards onto its CDN, and enable Web Analytics automatically.

## Adding a New Dataset or Topic

1. Add an `OwidDatasetSpec` entry in `src/ingestion/registry.ts` and run `pnpm sync:data`.
2. Add a JSON file in `data/topics/<slug>.json` matching `TopicSchema`.
3. Run `pnpm check && pnpm build` to verify schemas, citations, checksums, chart bindings, and static generation.
