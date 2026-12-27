import { ArrowLeft, ArrowRight, ExternalLink, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DatasetChart } from "@/components/DatasetChart";
import { SurfaceRealityReveal } from "@/components/SurfaceRealityReveal";
import { CATEGORY_STYLES } from "@/lib/format";
import { getAllTopics, getDatasetById, getTopicBySlug } from "@/lib/load-data";
import type { NormalizedDataset } from "@/schema";

interface TopicPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const topics = await getAllTopics();
  return topics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({
  params,
}: TopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = await getTopicBySlug(slug);
  if (!topic) {
    return { title: "Topic Not Found" };
  }
  const leadMetric = topic.metrics[0];
  const description = leadMetric
    ? `${leadMetric.label}: ${leadMetric.value}${leadMetric.unit ? ` ${leadMetric.unit}` : ""}. ${topic.reality.summary}`
    : topic.reality.summary;

  return {
    title: topic.title,
    description,
    openGraph: {
      title: `${topic.title} — Surface vs. Reality`,
      description,
      type: "article",
    },
  };
}

const IMPACT_BADGES = {
  individual: "bg-sky-50 text-sky-900 border-sky-200",
  community: "bg-amber-50 text-amber-900 border-amber-200",
  systemic: "bg-emerald-50 text-emerald-900 border-emerald-200",
} as const;

export default async function TopicDetailPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const topic = await getTopicBySlug(slug);
  if (!topic) {
    notFound();
  }

  const [allTopics, chartDatasets] = await Promise.all([
    getAllTopics(),
    Promise.all(
      topic.charts.map(async (binding) => {
        const dataset = await getDatasetById(binding.datasetId);
        return { binding, dataset };
      }),
    ),
  ]);

  const validCharts = chartDatasets.filter(
    (item): item is { binding: (typeof topic.charts)[number]; dataset: NormalizedDataset } =>
      item.dataset !== null,
  );

  const citationIndexById: Record<string, number> = {};
  topic.citations.forEach((citation, index) => {
    citationIndexById[citation.id] = index + 1;
  });

  const style = CATEGORY_STYLES[topic.category];

  const relatedTopics = allTopics
    .filter((t) => t.slug !== topic.slug)
    .sort((a, b) => {
      const aSame = a.category === topic.category ? 0 : 1;
      const bSame = b.category === topic.category ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, 3);

  return (
    <article className="mx-auto max-w-5xl space-y-14 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="space-y-4">
        <Link
          href="/#explore"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-surface-muted transition-colors hover:text-surface-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Investigations
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-xs font-medium ${style.surfaceBadge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${style.dotColor}`} />
            {style.shortLabel}
          </span>
          <span className="font-mono text-xs text-surface-muted">
            Updated {topic.updatedAt} &middot; {topic.citations.length} primary
            sources
          </span>
        </div>

        <h1 className="font-serif text-4xl font-semibold tracking-tight text-surface-ink sm:text-5xl">
          {topic.title}
        </h1>

        <p className="text-lg text-surface-muted">
          <span className="font-mono text-xs uppercase tracking-wider text-surface-muted">
            Everyday object:{" "}
          </span>
          <span className="font-medium text-surface-ink">
            {topic.everydayObject}
          </span>
        </p>
      </header>

      <SurfaceRealityReveal
        topic={topic}
        citationIndexById={citationIndexById}
      />

      <section aria-label="Key verified metrics" className="space-y-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-surface-muted">
            By the Numbers
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-surface-ink sm:text-3xl">
            Key verified indicators
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {topic.metrics.map((metric) => {
            const citNum = citationIndexById[metric.citationId];
            return (
              <div
                key={metric.id}
                className="flex flex-col justify-between rounded-xl border border-reality-border bg-reality-bg p-5 text-reality-ink"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-mono text-3xl font-bold text-reality-ink">
                      {metric.value}
                    </p>
                    {citNum && (
                      <a
                        href={`#citation-${metric.citationId}`}
                        className="font-mono text-xs text-reality-amber hover:underline"
                      >
                        [{citNum}]
                      </a>
                    )}
                  </div>
                  {metric.unit && (
                    <p className="font-mono text-xs text-reality-muted">
                      {metric.unit}
                    </p>
                  )}
                  <p className="mt-2 text-sm font-semibold text-reality-accent">
                    {metric.label}
                  </p>
                </div>
                <p className="mt-3 border-t border-reality-border pt-3 text-xs leading-relaxed text-reality-muted">
                  {metric.context}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-label="Interactive open-data charts" className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-surface-muted">
            Open-Data Evidence
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-surface-ink sm:text-3xl">
            Explore the underlying data
          </h2>
        </div>

        <div className="space-y-6">
          {validCharts.map(({ binding, dataset }) => (
            <DatasetChart
              key={`${binding.datasetId}-${binding.title}`}
              binding={binding}
              dataset={dataset}
            />
          ))}
        </div>
      </section>

      <section aria-label="Supply chain breakdown" className="space-y-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-surface-muted">
            Follow the Chain
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-surface-ink sm:text-3xl">
            From origin to everyday shelf
          </h2>
        </div>

        <ol className="space-y-4">
          {topic.supplyChain.map((stage) => {
            const citNum = citationIndexById[stage.citationId];
            return (
              <li
                key={stage.order}
                className="overflow-hidden rounded-xl border border-surface-border bg-white"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-surface-border bg-surface-bg/70 px-5 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-surface-ink font-mono text-xs font-semibold text-surface-bg">
                      {stage.order}
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-surface-ink">
                      {stage.stage}
                    </h3>
                  </div>
                  {stage.locationHint && (
                    <span className="inline-flex items-center gap-1 text-xs text-surface-muted">
                      <MapPin className="h-3.5 w-3.5" />
                      {stage.locationHint}
                    </span>
                  )}
                </div>

                <div className="grid gap-4 p-5 md:grid-cols-2">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-surface-muted">
                      What Happens
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-surface-ink/90">
                      {stage.whatHappens}
                    </p>
                  </div>
                  <div className="rounded-lg border border-reality-accent/20 bg-reality-accent/5 p-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-reality-accent">
                      Hidden Cost
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-surface-ink">
                      {stage.hiddenCost}{" "}
                      {citNum && (
                        <a
                          href={`#citation-${stage.citationId}`}
                          className="font-mono text-xs font-semibold text-reality-accent hover:underline"
                        >
                          [{citNum}]
                        </a>
                      )}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-label="Constructive alternatives" className="space-y-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-surface-muted">
            Beyond Awareness
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-surface-ink sm:text-3xl">
            What you can do
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {topic.alternatives.map((alt) => (
            <div
              key={alt.title}
              className="flex flex-col justify-between rounded-xl border border-surface-border bg-white p-5"
            >
              <div className="space-y-2.5">
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[11px] capitalize ${IMPACT_BADGES[alt.impactLevel]}`}
                >
                  {alt.impactLevel} action
                </span>
                <h3 className="font-serif text-lg font-semibold text-surface-ink">
                  {alt.title}
                </h3>
                <p className="text-sm leading-relaxed text-surface-muted">
                  {alt.description}
                </p>
              </div>
              {alt.learnMoreUrl && (
                <div className="pt-4">
                  <a
                    href={alt.learnMoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-surface-ink hover:text-reality-accent"
                  >
                    Learn more
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section
        aria-label="Primary sources and citations"
        className="rounded-xl border border-surface-border bg-white p-6"
      >
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-surface-muted">
          Primary Sources &amp; Citations
        </p>
        <ol className="mt-4 space-y-3">
          {topic.citations.map((citation, idx) => (
            <li
              key={citation.id}
              id={`citation-${citation.id}`}
              className="scroll-mt-24 flex flex-wrap items-baseline justify-between gap-2 border-b border-surface-border/70 pb-3 text-sm last:border-b-0 last:pb-0"
            >
              <div className="space-y-0.5">
                <span className="mr-2 font-mono text-xs font-semibold text-reality-accent">
                  [{idx + 1}]
                </span>
                <a
                  href={citation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-surface-ink hover:text-reality-accent hover:underline"
                >
                  {citation.title}
                </a>
                <p className="pl-7 text-xs text-surface-muted">
                  {citation.publisher} ({citation.year}) &middot; Accessed{" "}
                  {citation.accessedAt}
                </p>
              </div>
              {citation.license && (
                <span className="rounded bg-surface-bg px-2 py-0.5 font-mono text-[11px] text-surface-muted">
                  {citation.license}
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Related investigations" className="space-y-4 border-t border-surface-border pt-10">
        <h2 className="font-serif text-2xl font-semibold text-surface-ink">
          Continue exploring
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {relatedTopics.map((related) => {
            const metric = related.metrics[0];
            return (
              <Link
                key={related.slug}
                href={`/topics/${related.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-surface-border bg-white p-5 transition-colors hover:border-surface-ink"
              >
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-surface-muted">
                    {CATEGORY_STYLES[related.category].shortLabel}
                  </p>
                  <h3 className="font-serif text-lg font-semibold text-surface-ink group-hover:text-reality-accent">
                    {related.title}
                  </h3>
                  {metric && (
                    <p className="font-mono text-xs text-surface-muted">
                      <span className="font-semibold text-surface-ink">
                        {metric.value}
                      </span>{" "}
                      — {metric.label}
                    </p>
                  )}
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-surface-ink group-hover:text-reality-accent">
                  Open investigation
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </article>
  );
}
