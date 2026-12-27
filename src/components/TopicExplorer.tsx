"use client";

import { ArrowRight, Eye, EyeOff, Search, ShieldAlert, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { DocumentaryMedia } from "@/components/DocumentaryMedia";
import { CATEGORY_STYLES } from "@/lib/format";
import { CATEGORY_META, type Category, type Topic } from "@/schema";

interface TopicExplorerProps {
  topics: Topic[];
}

const CATEGORIES: Array<{ id: "all" | Category; label: string }> = [
  { id: "all", label: "All Everyday Things" },
  { id: "food", label: CATEGORY_META.food.label },
  { id: "fashion", label: CATEGORY_META.fashion.label },
  { id: "tech", label: CATEGORY_META.tech.label },
  { id: "plastics", label: CATEGORY_META.plastics.label },
];

export function TopicExplorer({ topics }: TopicExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | Category>("all");
  const [query, setQuery] = useState("");
  const [revealedSlugs, setRevealedSlugs] = useState<Set<string>>(() => new Set());

  const counts = useMemo(() => {
    const map: Record<"all" | Category, number> = {
      all: topics.length,
      food: 0,
      fashion: 0,
      tech: 0,
      plastics: 0,
    };
    for (const topic of topics) {
      map[topic.category] += 1;
    }
    return map;
  }, [topics]);

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return topics.filter((topic) => {
      if (selectedCategory !== "all" && topic.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.everydayObject.toLowerCase().includes(q) ||
        topic.surface.headline.toLowerCase().includes(q) ||
        topic.reality.headline.toLowerCase().includes(q) ||
        topic.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [topics, selectedCategory, query]);

  const allFilteredRevealed =
    filteredTopics.length > 0 &&
    filteredTopics.every((t) => revealedSlugs.has(t.slug));

  const toggleTopic = (slug: string) => {
    setRevealedSlugs((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) {
        next.delete(slug);
      } else {
        next.add(slug);
      }
      return next;
    });
  };

  const toggleAllFiltered = () => {
    setRevealedSlugs((prev) => {
      const next = new Set(prev);
      if (allFilteredRevealed) {
        for (const t of filteredTopics) next.delete(t.slug);
      } else {
        for (const t of filteredTopics) next.add(t.slug);
      }
      return next;
    });
  };

  return (
    <section id="explore" className="scroll-mt-20 space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-surface-muted">
            Interactive Archive
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-surface-ink sm:text-4xl">
            Everyday things, uncovered
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-surface-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search meat, phone, coffee..."
              aria-label="Search everyday topics"
              className="w-full rounded-full border border-surface-border bg-white py-2 pr-8 pl-9 text-sm text-surface-ink placeholder:text-surface-muted/70 focus:border-surface-ink focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-surface-muted hover:text-surface-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={toggleAllFiltered}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-surface-ink bg-surface-ink px-4 py-2 text-xs font-semibold text-surface-bg transition-colors hover:bg-reality-accent hover:border-reality-accent"
          >
            {allFilteredRevealed ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                Reset to Surface
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                Reveal All ({filteredTopics.length})
              </>
            )}
          </button>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Filter topics by category"
        className="flex flex-wrap gap-2 border-b border-surface-border pb-4"
      >
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(category.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                isSelected
                  ? "border-surface-ink bg-surface-ink text-surface-bg"
                  : "border-surface-border bg-white text-surface-muted hover:border-surface-ink/40 hover:text-surface-ink"
              }`}
            >
              <span>{category.label}</span>
              <span
                className={`font-mono text-xs ${
                  isSelected ? "text-surface-bg/75" : "text-surface-muted/80"
                }`}
              >
                {counts[category.id]}
              </span>
            </button>
          );
        })}
      </div>

      {filteredTopics.length === 0 ? (
        <div className="rounded-xl border border-dashed border-surface-border bg-white p-12 text-center">
          <p className="font-serif text-xl text-surface-ink">
            No topics match &ldquo;{query}&rdquo;
          </p>
          <p className="mt-1 text-sm text-surface-muted">
            Try searching for meat, eggs, dairy, chocolate, coffee, cotton,
            cobalt, AI, or plastic.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTopics.map((topic) => {
            const isRevealed = revealedSlugs.has(topic.slug);
            const style = CATEGORY_STYLES[topic.category];
            const leadMetric = topic.metrics[0];

            const cardMedia = isRevealed
              ? topic.reality.media
              : topic.surface.media;

            return (
              <article
                key={topic.slug}
                className={`flex flex-col justify-between overflow-hidden rounded-xl border transition-all duration-300 ${
                  isRevealed
                    ? "border-reality-border bg-reality-bg text-reality-ink shadow-lg"
                    : "border-surface-border bg-surface-card text-surface-ink hover:border-surface-ink/35 hover:shadow-sm"
                }`}
              >
                <div>
                  {cardMedia && (
                    <DocumentaryMedia
                      media={cardMedia}
                      theme={isRevealed ? "reality" : "surface"}
                      variant="card"
                      blurByDefault={
                        isRevealed &&
                        (cardMedia.isGraphic ||
                          topic.contentWarning.blurMediaByDefault)
                      }
                    />
                  )}

                  <div className="space-y-4 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                        isRevealed ? style.realityBadge : style.surfaceBadge
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${style.dotColor}`}
                      />
                      {style.shortLabel}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleTopic(topic.slug)}
                      aria-pressed={isRevealed}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                        isRevealed
                          ? "bg-white/10 text-reality-ink hover:bg-white/20"
                          : "bg-surface-bg text-surface-ink hover:bg-reality-bg hover:text-reality-ink"
                      }`}
                    >
                      {isRevealed ? (
                        <>
                          <EyeOff className="h-3 w-3" />
                          Surface
                        </>
                      ) : (
                        <>
                          <Eye className="h-3 w-3" />
                          Reality
                        </>
                      )}
                    </button>
                  </div>

                  {!isRevealed ? (
                    <div className="space-y-2.5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-surface-muted">
                        What We See
                      </p>
                      <h3 className="font-serif text-xl font-semibold leading-snug text-surface-ink">
                        <Link
                          href={`/topics/${topic.slug}`}
                          className="hover:underline"
                        >
                          {topic.title}
                        </Link>
                      </h3>
                      <p className="text-sm font-medium text-surface-ink/80">
                        {topic.everydayObject}
                      </p>
                      <p className="line-clamp-3 text-sm leading-relaxed text-surface-muted">
                        {topic.surface.summary}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-reality-accent">
                          Behind the Curtain
                        </p>
                        {topic.contentWarning.required && (
                          <span
                            title={topic.contentWarning.label}
                            className="inline-flex items-center gap-1 rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] text-amber-300"
                          >
                            <ShieldAlert className="h-3 w-3" />
                            CW
                          </span>
                        )}
                      </div>

                      {leadMetric && (
                        <div className="rounded-lg border border-reality-border bg-reality-card px-3.5 py-2.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-mono text-2xl font-bold text-reality-ink">
                              {leadMetric.value}
                            </span>
                            {leadMetric.unit && (
                              <span className="font-mono text-[11px] text-reality-muted">
                                {leadMetric.unit}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs text-reality-accent">
                            {leadMetric.label}
                          </p>
                        </div>
                      )}

                      <h3 className="font-serif text-lg font-semibold leading-snug text-reality-ink">
                        <Link
                          href={`/topics/${topic.slug}`}
                          className="hover:underline"
                        >
                          {topic.reality.headline}
                        </Link>
                      </h3>
                    </div>
                  )}
                  </div>
                </div>

                <div
                  className={`flex items-center justify-between border-t px-5 py-3 text-xs ${
                    isRevealed
                      ? "border-reality-border bg-reality-card/60 text-reality-muted"
                      : "border-surface-border bg-surface-bg/50 text-surface-muted"
                  }`}
                >
                  <span className="font-mono">
                    {topic.charts.length} charts &middot; {topic.citations.length}{" "}
                    sources
                  </span>
                  <Link
                    href={`/topics/${topic.slug}`}
                    className={`inline-flex items-center gap-1 font-semibold transition-colors ${
                      isRevealed
                        ? "text-reality-accent hover:text-white"
                        : "text-surface-ink hover:text-reality-accent"
                    }`}
                  >
                    Read dossier
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
