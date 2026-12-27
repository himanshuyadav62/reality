"use client";

import { Eye, EyeOff, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { DocumentaryMedia } from "@/components/DocumentaryMedia";
import type { Topic } from "@/schema";

interface SurfaceRealityRevealProps {
  topic: Topic;
  citationIndexById: Record<string, number>;
}

export function SurfaceRealityReveal({
  topic,
  citationIndexById,
}: SurfaceRealityRevealProps) {
  const [mode, setMode] = useState<"surface" | "reality">("surface");
  const [warningAcknowledged, setWarningAcknowledged] = useState(
    !topic.contentWarning.required,
  );

  const canShowReality = !topic.contentWarning.required || warningAcknowledged;

  return (
    <section
      aria-label="Surface versus Reality comparison"
      className="overflow-hidden rounded-2xl border border-surface-border shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-border bg-white px-5 py-3.5 sm:px-6">
        <div className="inline-flex rounded-full border border-surface-border bg-surface-bg p-1">
          <button
            type="button"
            onClick={() => setMode("surface")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              mode === "surface"
                ? "bg-surface-ink text-surface-bg"
                : "text-surface-muted hover:text-surface-ink"
            }`}
          >
            <EyeOff className="h-3.5 w-3.5" />
            1. What We See (Surface)
          </button>
          <button
            type="button"
            onClick={() => setMode("reality")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              mode === "reality"
                ? "bg-reality-accent text-white"
                : "text-surface-muted hover:text-surface-ink"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            2. The Reality
          </button>
        </div>

        <span className="font-mono text-[11px] uppercase tracking-wider text-surface-muted">
          {mode === "surface" ? "Everyday perception" : "Documented evidence"}
        </span>
      </div>

      {mode === "surface" ? (
        <div className="space-y-6 bg-surface-card p-6 sm:p-8">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-surface-muted">
                The Surface Narrative
              </p>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-surface-ink sm:text-3xl">
                &ldquo;{topic.surface.headline}&rdquo;
              </h2>
              <p className="text-base leading-relaxed text-surface-muted">
                {topic.surface.summary}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setMode("reality")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-reality-bg px-5 py-2.5 text-sm font-semibold text-reality-ink transition-colors hover:bg-reality-accent"
                >
                  <Eye className="h-4 w-4" />
                  Lift the Curtain — See the Reality
                </button>
              </div>
            </div>

            {topic.surface.media && (
              <div className="lg:col-span-6">
                <DocumentaryMedia
                  media={topic.surface.media}
                  theme="surface"
                  variant="full"
                  blurByDefault={false}
                />
              </div>
            )}
          </div>

          <div className="rounded-xl border border-surface-border bg-surface-bg p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-surface-muted">
              Common Perceptions
            </p>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {topic.surface.commonPerceptions.map((perception) => (
                <li
                  key={perception}
                  className="flex gap-2.5 text-sm leading-relaxed text-surface-ink/90"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-surface-muted"
                  />
                  <span>{perception}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : !canShowReality ? (
        <div className="bg-reality-bg px-6 py-12 text-center text-reality-ink sm:px-10">
          <div className="mx-auto max-w-lg space-y-4">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/15 text-amber-300">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-300">
              Content Notice &middot; {topic.contentWarning.severity}
            </p>
            <p className="text-sm leading-relaxed text-reality-muted">
              {topic.contentWarning.label}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setWarningAcknowledged(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-reality-accent px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Eye className="h-4 w-4" />
                Reveal Documented Reality
              </button>
              <button
                type="button"
                onClick={() => setMode("surface")}
                className="cursor-pointer rounded-full border border-reality-border px-4 py-2.5 text-sm font-medium text-reality-muted hover:text-reality-ink"
              >
                Stay on Surface
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6 bg-reality-bg p-6 text-reality-ink sm:p-8">
          <div className="grid items-start gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-reality-accent">
                Documented Reality
              </p>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-reality-ink sm:text-3xl">
                {topic.reality.headline}
              </h2>
              <p className="text-base leading-relaxed text-reality-muted">
                {topic.reality.summary}
              </p>
            </div>

            {topic.reality.media && (
              <div className="lg:col-span-6">
                <DocumentaryMedia
                  media={topic.reality.media}
                  theme="reality"
                  variant="full"
                  blurByDefault={
                    topic.reality.media.isGraphic ||
                    topic.contentWarning.blurMediaByDefault
                  }
                  warningLabel={topic.contentWarning.label}
                />
              </div>
            )}
          </div>

          <div className="rounded-xl border border-reality-border bg-reality-card p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-reality-accent">
              Verified Key Findings
            </p>
            <ol className="mt-3 grid gap-3.5 md:grid-cols-2">
              {topic.reality.keyFacts.map((fact, idx) => {
                const citationNum = citationIndexById[fact.citationId];
                return (
                  <li
                    key={fact.statement}
                    className="flex gap-3 text-sm leading-relaxed text-reality-ink/90"
                  >
                    <span className="font-mono text-xs font-semibold text-reality-accent">
                      0{idx + 1}
                    </span>
                    <span>
                      {fact.statement}{" "}
                      {citationNum && (
                        <a
                          href={`#citation-${fact.citationId}`}
                          className="font-mono text-xs text-reality-amber hover:underline"
                        >
                          [{citationNum}]
                        </a>
                      )}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}
    </section>
  );
}
