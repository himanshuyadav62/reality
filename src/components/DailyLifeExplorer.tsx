"use client";

import { ArrowRight, Check, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CATEGORY_STYLES } from "@/lib/format";
import type { Topic } from "@/schema";

interface RoutineMoment {
  timeOfDay: "Morning" | "Midday" | "Afternoon & Work" | "Evening & Shopping";
  label: string;
  slug: string;
}

const ROUTINE_MOMENTS: RoutineMoment[] = [
  { timeOfDay: "Morning", label: "Brewing a morning cup of coffee", slug: "daily-coffee-footprint" },
  { timeOfDay: "Morning", label: "Pouring dairy milk into cereal or a latte", slug: "industrial-dairy-farming" },
  { timeOfDay: "Morning", label: "Scrambling grocery-store eggs", slug: "battery-cage-eggs" },
  { timeOfDay: "Morning", label: "Putting on a basic cotton tee or jeans", slug: "cotton-and-water-stress" },
  { timeOfDay: "Midday", label: "Eating a burger, chicken, or pork meal", slug: "factory-farmed-meat" },
  { timeOfDay: "Midday", label: "Grabbing a bottled drink or takeout wrapper", slug: "single-use-plastics" },
  { timeOfDay: "Midday", label: "Snacking on packaged cookies or soap/cosmetics", slug: "palm-oil-and-deforestation" },
  { timeOfDay: "Afternoon & Work", label: "Using a smartphone upgraded every 2–3 years", slug: "smartphone-cobalt-and-ewaste" },
  { timeOfDay: "Afternoon & Work", label: "Running AI prompts, streaming, or cloud backups", slug: "ai-and-cloud-data-centers" },
  { timeOfDay: "Afternoon & Work", label: "Driving an EV or using rechargeable battery gear", slug: "lithium-and-battery-boom" },
  { timeOfDay: "Afternoon & Work", label: "Treating yourself to a chocolate bar", slug: "chocolate-cocoa-supply-chain" },
  { timeOfDay: "Evening & Shopping", label: "Ordering fish, sushi, or shrimp for dinner", slug: "industrial-fishing-and-seafood" },
  { timeOfDay: "Evening & Shopping", label: "Buying a cheap trendy shirt online", slug: "fast-fashion-clothing" },
  { timeOfDay: "Evening & Shopping", label: "Wearing leather shoes, a belt, or a handbag", slug: "leather-and-cattle-fashion" },
  { timeOfDay: "Evening & Shopping", label: "Tossing a disposable drink cup or bottle", slug: "ocean-plastics-and-bottled-drinks" },
];

const GROUPS: RoutineMoment["timeOfDay"][] = [
  "Morning",
  "Midday",
  "Afternoon & Work",
  "Evening & Shopping",
];

const DEFAULT_SELECTED = new Set([
  "daily-coffee-footprint",
  "factory-farmed-meat",
  "smartphone-cobalt-and-ewaste",
  "single-use-plastics",
]);

export function DailyLifeExplorer({ topics }: { topics: Topic[] }) {
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(DEFAULT_SELECTED),
  );

  const topicBySlug = useMemo(
    () => new Map(topics.map((t) => [t.slug, t])),
    [topics],
  );

  const selectedTopics = useMemo(
    () =>
      ROUTINE_MOMENTS.filter((m) => selected.has(m.slug))
        .map((m) => topicBySlug.get(m.slug))
        .filter((t): t is Topic => Boolean(t)),
    [selected, topicBySlug],
  );

  const toggleSlug = (slug: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) {
        next.delete(slug);
      } else {
        next.add(slug);
      }
      return next;
    });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-6">
        <div className="flex items-center justify-between">
          <p className="font-mono text-xs uppercase tracking-wider text-surface-muted">
            Select items in your typical day ({selected.size} selected)
          </p>
          <button
            type="button"
            onClick={() => setSelected(new Set())}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-surface-muted hover:text-surface-ink"
          >
            <RotateCcw className="h-3 w-3" />
            Clear all
          </button>
        </div>

        {GROUPS.map((group) => (
          <div key={group} className="space-y-2.5">
            <h2 className="font-serif text-lg font-semibold text-surface-ink">
              {group}
            </h2>
            <div className="space-y-2">
              {ROUTINE_MOMENTS.filter((m) => m.timeOfDay === group).map(
                (moment) => {
                  const topic = topicBySlug.get(moment.slug);
                  if (!topic) return null;
                  const isChecked = selected.has(moment.slug);
                  const style = CATEGORY_STYLES[topic.category];

                  return (
                    <button
                      key={moment.slug}
                      type="button"
                      onClick={() => toggleSlug(moment.slug)}
                      aria-pressed={isChecked}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                        isChecked
                          ? "border-surface-ink bg-surface-ink text-surface-bg"
                          : "border-surface-border bg-white text-surface-ink hover:border-surface-ink/40"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                            isChecked
                              ? "border-reality-accent bg-reality-accent text-white"
                              : "border-surface-border bg-surface-bg"
                          }`}
                        >
                          {isChecked && <Check className="h-3.5 w-3.5" />}
                        </span>
                        <span className="text-sm font-medium">
                          {moment.label}
                        </span>
                      </div>
                      <span
                        className={`hidden shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] sm:inline-block ${
                          isChecked ? style.realityBadge : style.surfaceBadge
                        }`}
                      >
                        {style.shortLabel}
                      </span>
                    </button>
                  );
                },
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="lg:col-span-6">
        <div className="sticky top-24 overflow-hidden rounded-2xl border border-reality-border bg-reality-bg text-reality-ink shadow-xl">
          <div className="border-b border-reality-border px-6 py-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-reality-accent">
              Behind Your Day
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold">
              {selectedTopics.length === 0
                ? "Pick an item to see what sits behind it"
                : `${selectedTopics.length} hidden supply chains connected to your routine`}
            </h2>
          </div>

          <div className="max-h-[65vh] space-y-3 overflow-y-auto p-6">
            {selectedTopics.length === 0 ? (
              <p className="text-sm text-reality-muted">
                Check off everyday moments on the left to build a snapshot of
                the animal, human, and environmental realities connected to a
                single ordinary day.
              </p>
            ) : (
              selectedTopics.map((topic) => {
                const metric = topic.metrics[0];
                return (
                  <div
                    key={topic.slug}
                    className="rounded-xl border border-reality-border bg-reality-card p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-serif text-base font-semibold text-reality-ink">
                          {topic.title}
                        </p>
                        <p className="mt-0.5 text-xs text-reality-muted">
                          {topic.reality.headline}
                        </p>
                      </div>
                      {metric && (
                        <div className="shrink-0 text-right">
                          <p className="font-mono text-lg font-bold text-reality-accent">
                            {metric.value}
                          </p>
                          <p className="font-mono text-[10px] text-reality-muted">
                            {metric.label}
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="mt-3 flex justify-end">
                      <Link
                        href={`/topics/${topic.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-reality-ink hover:text-reality-accent"
                      >
                        Explore data &amp; alternatives
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
