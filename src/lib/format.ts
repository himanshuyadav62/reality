import type { Category } from "@/schema";

export function formatCompactNumber(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(abs >= 10_000_000_000 ? 1 : 2)}B`;
  }
  if (abs >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(abs >= 10_000_000 ? 1 : 2)}M`;
  }
  if (abs >= 10_000) {
    return `${(value / 1_000).toFixed(1)}k`;
  }
  if (abs >= 100) {
    return value.toLocaleString("en-US", { maximumFractionDigits: 1 });
  }
  if (abs >= 1) {
    return value.toLocaleString("en-US", { maximumFractionDigits: 2 });
  }
  return value.toLocaleString("en-US", { maximumFractionDigits: 3 });
}

export function formatValueWithUnit(value: number | null | undefined, unit: string): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "No data";
  }
  if (unit === "%") {
    return `${value.toFixed(1)}%`;
  }
  return `${formatCompactNumber(value)} ${unit}`;
}

export const CATEGORY_STYLES: Record<
  Category,
  {
    shortLabel: string;
    surfaceBadge: string;
    realityBadge: string;
    dotColor: string;
  }
> = {
  food: {
    shortLabel: "Food & Animals",
    surfaceBadge: "bg-amber-50 text-amber-900 border-amber-200/80",
    realityBadge: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    dotColor: "bg-amber-500",
  },
  fashion: {
    shortLabel: "Fashion & Labor",
    surfaceBadge: "bg-rose-50 text-rose-900 border-rose-200/80",
    realityBadge: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    dotColor: "bg-rose-500",
  },
  tech: {
    shortLabel: "Tech & Energy",
    surfaceBadge: "bg-sky-50 text-sky-900 border-sky-200/80",
    realityBadge: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    dotColor: "bg-sky-500",
  },
  plastics: {
    shortLabel: "Plastics & Waste",
    surfaceBadge: "bg-emerald-50 text-emerald-900 border-emerald-200/80",
    realityBadge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    dotColor: "bg-emerald-500",
  },
};

export const CHART_PALETTE = [
  "#e04f3e",
  "#f59e0b",
  "#38bdf8",
  "#10b981",
  "#a855f7",
  "#fb7185",
  "#14b8a6",
  "#eab308",
];
