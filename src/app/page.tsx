import { ArrowRight, Compass, Database } from "lucide-react";
import Link from "next/link";
import { HeroSpotlight } from "@/components/HeroSpotlight";
import { TopicExplorer } from "@/components/TopicExplorer";
import { getAllTopics, getDatasetManifest } from "@/lib/load-data";

const SPOTLIGHT_SLUGS = [
  "battery-cage-eggs",
  "factory-farmed-meat",
  "smartphone-cobalt-and-ewaste",
  "ocean-plastics-and-bottled-drinks",
];

export default async function HomePage() {
  const [topics, manifest] = await Promise.all([
    getAllTopics(),
    getDatasetManifest(),
  ]);

  const totalRecords = manifest.datasets.reduce(
    (sum, item) => sum + item.recordCount,
    0,
  );

  const featuredTopics = SPOTLIGHT_SLUGS.map((slug) =>
    topics.find((t) => t.slug === slug),
  ).filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="mx-auto max-w-6xl space-y-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <section className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-surface-muted">
            <span className="h-2 w-2 rounded-full bg-reality-accent" />
            Open-Data Investigative Archive
          </div>

          <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-surface-ink sm:text-5xl lg:text-[3.4rem]">
            Look past the surface of{" "}
            <span className="italic text-reality-accent">everyday things.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-surface-muted sm:text-lg">
            From a burger or a carton of eggs to a $10 shirt, a smartphone, or a
            bottled drink—what we see on the shelf hides vast industrial
            realities. Explore verified open datasets, trace each supply chain,
            and see what actually sits behind ordinary life.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#explore"
              className="inline-flex items-center gap-2 rounded-full bg-surface-ink px-5 py-2.5 text-sm font-semibold text-surface-bg transition-colors hover:bg-reality-accent"
            >
              Explore {topics.length} Investigations
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/daily-life"
              className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white px-5 py-2.5 text-sm font-semibold text-surface-ink transition-colors hover:border-surface-ink"
            >
              <Compass className="h-4 w-4 text-reality-accent" />
              Walk Through Your Day
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <HeroSpotlight featuredTopics={featuredTopics} />
        </div>
      </section>

      <section
        aria-label="Archive statistics"
        className="grid grid-cols-2 gap-4 rounded-2xl border border-surface-border bg-white p-5 sm:grid-cols-4 sm:p-6"
      >
        <div>
          <p className="font-mono text-2xl font-bold text-surface-ink sm:text-3xl">
            {topics.length}
          </p>
          <p className="mt-0.5 text-xs text-surface-muted">
            Curated everyday investigations
          </p>
        </div>
        <div>
          <p className="font-mono text-2xl font-bold text-surface-ink sm:text-3xl">
            {manifest.datasets.length}
          </p>
          <p className="mt-0.5 text-xs text-surface-muted">
            Live-synced CC BY datasets
          </p>
        </div>
        <div>
          <p className="font-mono text-2xl font-bold text-surface-ink sm:text-3xl">
            {totalRecords.toLocaleString("en-US")}
          </p>
          <p className="mt-0.5 text-xs text-surface-muted">
            Validated primary data points
          </p>
        </div>
        <div>
          <p className="font-mono text-2xl font-bold text-reality-accent sm:text-3xl">
            100%
          </p>
          <p className="mt-0.5 text-xs text-surface-muted">
            Cited to institutional sources
          </p>
        </div>
      </section>

      <TopicExplorer topics={topics} />

      <section className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-reality-border bg-reality-bg p-7 text-reality-ink">
          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-reality-accent">
              Interactive Exercise
            </p>
            <h2 className="font-serif text-2xl font-semibold">
              Trace a single day in your life
            </h2>
            <p className="text-sm leading-relaxed text-reality-muted">
              Check off ordinary moments—morning coffee, lunch, your phone, an
              evening purchase—and see how many global supply chains connect to
              one routine day.
            </p>
          </div>
          <div className="pt-6">
            <Link
              href="/daily-life"
              className="inline-flex items-center gap-2 rounded-full bg-reality-accent px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Start Daily Life Explorer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-surface-border bg-white p-7 text-surface-ink">
          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-surface-muted">
              Radical Transparency
            </p>
            <h2 className="font-serif text-2xl font-semibold">
              Every number is verifiable
            </h2>
            <p className="text-sm leading-relaxed text-surface-muted">
              Inspect all {manifest.datasets.length} open datasets, SHA-256
              snapshot checksums, attribution licenses, and our editorial
              standards for content warnings and sourcing.
            </p>
          </div>
          <div className="pt-6">
            <Link
              href="/methodology"
              className="inline-flex items-center gap-2 rounded-full border border-surface-ink px-5 py-2.5 text-sm font-semibold text-surface-ink transition-colors hover:bg-surface-ink hover:text-surface-bg"
            >
              <Database className="h-4 w-4" />
              Inspect Data &amp; Methodology
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
