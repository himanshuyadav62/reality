"use client";

import { ArrowRight, Eye, EyeOff, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CATEGORY_STYLES } from "@/lib/format";
import type { Topic } from "@/schema";

interface HeroSpotlightProps {
  featuredTopics: Topic[];
}

export function HeroSpotlight({ featuredTopics }: HeroSpotlightProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const active = featuredTopics[selectedIndex] ?? featuredTopics[0];
  if (!active) return null;

  const leadMetric = active.metrics[0];
  const style = CATEGORY_STYLES[active.category];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-surface-muted">
          Interactive Preview — Try Lifting the Curtain
        </span>
        <div className="flex flex-wrap gap-1.5">
          {featuredTopics.map((topic, idx) => (
            <button
              key={topic.slug}
              type="button"
              onClick={() => {
                setSelectedIndex(idx);
                setRevealed(false);
              }}
              className={`cursor-pointer rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                idx === selectedIndex
                  ? "border-surface-ink bg-surface-ink text-surface-bg"
                  : "border-surface-border bg-white text-surface-muted hover:border-surface-ink/40 hover:text-surface-ink"
              }`}
            >
              {topic.title}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`relative overflow-hidden rounded-xl border transition-all duration-300 ${
          revealed
            ? "border-reality-border bg-reality-bg text-reality-ink shadow-xl"
            : "border-surface-border bg-surface-card text-surface-ink shadow-sm"
        }`}
      >
        <div className="flex items-center justify-between border-b border-current/10 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                revealed ? style.realityBadge : style.surfaceBadge
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${style.dotColor}`} />
              {style.shortLabel}
            </span>
            <span
              className={`font-mono text-[11px] uppercase tracking-[0.15em] ${
                revealed ? "text-reality-accent" : "text-surface-muted"
              }`}
            >
              {revealed ? "Behind the Curtain" : "What We See"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              revealed
                ? "bg-white/10 text-reality-ink hover:bg-white/20"
                : "bg-reality-bg text-reality-ink hover:bg-reality-accent"
            }`}
          >
            {revealed ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                Back to Surface
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                Reveal Reality
              </>
            )}
          </button>
        </div>

        <div className="p-5 sm:p-7">
          {!revealed ? (
            <div className="space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-surface-muted">
                  Everyday Object
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold tracking-tight text-surface-ink sm:text-3xl">
                  {active.everydayObject}
                </p>
              </div>

              <div className="rounded-lg border border-surface-border bg-surface-bg/70 p-4">
                <p className="text-sm font-semibold text-surface-ink">
                  &ldquo;{active.surface.headline}&rdquo;
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-surface-muted">
                  {active.surface.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {active.contentWarning.required ? (
                  <span className="inline-flex items-center gap-1.5 text-xs text-surface-muted">
                    <ShieldAlert className="h-3.5 w-3.5 text-amber-600" />
                    Content notice applies when revealed
                  </span>
                ) : (
                  <span className="text-xs text-surface-muted">
                    Backed by {active.citations.length} primary open sources
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-reality-accent hover:underline"
                >
                  See what the data shows
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="max-w-lg space-y-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-reality-accent">
                    Documented Reality — {active.title}
                  </p>
                  <p className="font-serif text-2xl font-semibold tracking-tight text-reality-ink sm:text-3xl">
                    {active.reality.headline}
                  </p>
                </div>

                {leadMetric && (
                  <div className="shrink-0 rounded-lg border border-reality-accent/40 bg-reality-accent/10 px-4 py-3 sm:text-right">
                    <p className="font-mono text-2xl font-bold text-reality-ink sm:text-3xl">
                      {leadMetric.value}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-reality-accent">
                      {leadMetric.label}
                    </p>
                  </div>
                )}
              </div>

              <p className="text-sm leading-relaxed text-reality-muted">
                {active.reality.summary}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-reality-border pt-4">
                <span className="font-mono text-xs text-reality-muted">
                  {active.charts.length} interactive charts &middot;{" "}
                  {active.supplyChain.length} supply-chain stages &middot;{" "}
                  {active.citations.length} citations
                </span>
                <Link
                  href={`/topics/${active.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-reality-accent px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Open Full Investigation
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
