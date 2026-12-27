"use client";

import { ExternalLink } from "lucide-react";
import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CHART_PALETTE,
  formatCompactNumber,
  formatValueWithUnit,
} from "@/lib/format";
import type { ChartBinding, NormalizedDataset } from "@/schema";

interface DatasetChartProps {
  binding: ChartBinding;
  dataset: NormalizedDataset;
}

export function DatasetChart({ binding, dataset }: DatasetChartProps) {
  const seriesMetaByKey = useMemo(() => {
    return new Map(dataset.series.map((s) => [s.key, s]));
  }, [dataset.series]);

  const activeSeriesMeta = useMemo(
    () =>
      binding.seriesKeys
        .map((key) => seriesMetaByKey.get(key))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [binding.seriesKeys, seriesMetaByKey],
  );

  const uniqueUnits = useMemo(
    () => new Set(activeSeriesMeta.map((s) => s.unit)),
    [activeSeriesMeta],
  );

  const isTimeSeries =
    binding.recommendedChart === "line" || binding.recommendedChart === "area";

  const hasHeterogeneousUnits =
    !isTimeSeries && uniqueUnits.size > 1 && activeSeriesMeta.length > 1;

  // When a time-series chart has multiple entities AND multiple series (e.g. electricity mix),
  // allow switching the focused entity cleanly so the chart stays readable.
  const isSingleEntitySwitcher =
    isTimeSeries &&
    binding.defaultEntities.length > 1 &&
    activeSeriesMeta.length > 1;

  const [selectedEntity, setSelectedEntity] = useState(
    binding.defaultEntities[0] ?? dataset.entities[0] ?? "World",
  );

  const [selectedEntities, setSelectedEntities] = useState<string[]>(
    binding.defaultEntities,
  );

  const [selectedMetricKey, setSelectedMetricKey] = useState(
    activeSeriesMeta[0]?.key ?? binding.seriesKeys[0] ?? "",
  );

  const toggleEntity = (entity: string) => {
    setSelectedEntities((prev) => {
      if (prev.includes(entity)) {
        return prev.length > 1 ? prev.filter((e) => e !== entity) : prev;
      }
      return [...prev, entity];
    });
  };

  // Time-series data preparation
  const timeSeriesData = useMemo(() => {
    if (!isTimeSeries) return [];

    if (activeSeriesMeta.length === 1) {
      const onlyKey = activeSeriesMeta[0]?.key;
      if (!onlyKey) return [];
      const byYear = new Map<number, Record<string, number | string | null>>();
      for (const rec of dataset.records) {
        if (!selectedEntities.includes(rec.entity)) continue;
        const row = byYear.get(rec.year) ?? { year: rec.year };
        row[rec.entity] = rec.values[onlyKey] ?? null;
        byYear.set(rec.year, row);
      }
      return [...byYear.entries()]
        .sort((a, b) => a[0] - b[0])
        .map(([, row]) => row);
    }

    const targetEntity = isSingleEntitySwitcher
      ? selectedEntity
      : (binding.defaultEntities[0] ?? dataset.entities[0]);

    return dataset.records
      .filter((rec) => rec.entity === targetEntity)
      .sort((a, b) => a.year - b.year)
      .map((rec) => {
        const row: Record<string, number | string | null> = { year: rec.year };
        for (const s of activeSeriesMeta) {
          row[s.key] = rec.values[s.key] ?? null;
        }
        return row;
      });
  }, [
    isTimeSeries,
    activeSeriesMeta,
    dataset.records,
    dataset.entities,
    selectedEntities,
    isSingleEntitySwitcher,
    selectedEntity,
    binding.defaultEntities,
  ]);

  // Categorical / latest-year comparison data preparation
  const categoricalData = useMemo(() => {
    if (isTimeSeries) return [];

    const latestByEntity = new Map<string, (typeof dataset.records)[number]>();
    for (const rec of dataset.records) {
      if (!selectedEntities.includes(rec.entity)) continue;
      const existing = latestByEntity.get(rec.entity);
      if (!existing || rec.year > existing.year) {
        latestByEntity.set(rec.entity, rec);
      }
    }

    return selectedEntities
      .map((entity) => {
        const rec = latestByEntity.get(entity);
        if (!rec) return null;
        const row: Record<string, number | string | null> = {
          entity:
            entity.length > 26 ? `${entity.slice(0, 24).trimEnd()}…` : entity,
          fullEntity: entity,
          year: rec.year,
        };
        for (const s of activeSeriesMeta) {
          row[s.key] = rec.values[s.key] ?? null;
        }
        return row;
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [isTimeSeries, dataset.records, selectedEntities, activeSeriesMeta]);

  const activeUnit = hasHeterogeneousUnits
    ? (seriesMetaByKey.get(selectedMetricKey)?.unit ?? "")
    : (activeSeriesMeta[0]?.unit ?? "");

  const showEntityFilter =
    !isSingleEntitySwitcher &&
    dataset.entities.length > 1 &&
    (binding.defaultEntities.length > 1 || activeSeriesMeta.length === 1);

  const selectableEntities = useMemo(() => {
    const merged = new Set([...binding.defaultEntities, ...dataset.entities.slice(0, 12)]);
    return [...merged].slice(0, 12);
  }, [binding.defaultEntities, dataset.entities]);

  const tooltipFormatter = (value: unknown, name: unknown) => {
    const numeric = typeof value === "number" ? value : Number(value);
    const key = String(name ?? "");
    const meta = seriesMetaByKey.get(key);
    const label = meta?.label ?? key;
    const unit = meta?.unit ?? activeUnit;
    return [formatValueWithUnit(Number.isFinite(numeric) ? numeric : null, unit), label];
  };

  return (
    <div className="overflow-hidden rounded-xl border border-surface-border bg-white shadow-xs">
      <div className="space-y-2 border-b border-surface-border px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-xl font-semibold tracking-tight text-surface-ink">
            {binding.title}
          </h3>
          <span className="rounded-full border border-surface-border bg-surface-bg px-2.5 py-0.5 font-mono text-[11px] text-surface-muted">
            {dataset.yearRange.min === dataset.yearRange.max
              ? dataset.yearRange.min
              : `${dataset.yearRange.min}–${dataset.yearRange.max}`}
            {activeUnit ? ` · ${activeUnit}` : ""}
          </span>
        </div>
        <p className="text-sm text-surface-muted">{binding.subtitle}</p>

        {hasHeterogeneousUnits && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {activeSeriesMeta.map((series) => (
              <button
                key={series.key}
                type="button"
                onClick={() => setSelectedMetricKey(series.key)}
                className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  selectedMetricKey === series.key
                    ? "border-surface-ink bg-surface-ink text-surface-bg"
                    : "border-surface-border bg-surface-bg text-surface-muted hover:text-surface-ink"
                }`}
              >
                {series.label} ({series.unit})
              </button>
            ))}
          </div>
        )}

        {isSingleEntitySwitcher && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-surface-muted">
              Region:
            </span>
            {binding.defaultEntities.map((entity) => (
              <button
                key={entity}
                type="button"
                onClick={() => setSelectedEntity(entity)}
                className={`cursor-pointer rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                  selectedEntity === entity
                    ? "border-surface-ink bg-surface-ink text-surface-bg"
                    : "border-surface-border bg-surface-bg text-surface-muted hover:text-surface-ink"
                }`}
              >
                {entity}
              </button>
            ))}
          </div>
        )}

        {showEntityFilter && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-surface-muted">
              Compare:
            </span>
            {selectableEntities.map((entity) => {
              const active = selectedEntities.includes(entity);
              return (
                <button
                  key={entity}
                  type="button"
                  onClick={() => toggleEntity(entity)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-surface-ink bg-surface-ink text-surface-bg"
                      : "border-surface-border bg-surface-bg text-surface-muted hover:text-surface-ink"
                  }`}
                >
                  {entity}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="h-80 w-full px-3 py-5 sm:px-5">
        <ResponsiveContainer width="100%" height="100%">
          {binding.recommendedChart === "area" ? (
            <AreaChart data={timeSeriesData} margin={{ top: 8, right: 16, left: 4, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e2d9" />
              <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#5c5a54" }} />
              <YAxis
                tickFormatter={formatCompactNumber}
                tick={{ fontSize: 12, fill: "#5c5a54" }}
                width={62}
              />
              <Tooltip
                formatter={tooltipFormatter}
                contentStyle={{
                  backgroundColor: "#111113",
                  border: "1px solid #2a2a31",
                  borderRadius: "8px",
                  color: "#f5f4f0",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              {activeSeriesMeta.length === 1
                ? selectedEntities.map((entity, idx) => (
                    <Area
                      key={entity}
                      type="monotone"
                      dataKey={entity}
                      name={entity}
                      stroke={CHART_PALETTE[idx % CHART_PALETTE.length]}
                      fill={CHART_PALETTE[idx % CHART_PALETTE.length]}
                      fillOpacity={0.22}
                      strokeWidth={2}
                    />
                  ))
                : activeSeriesMeta.map((series, idx) => (
                    <Area
                      key={series.key}
                      type="monotone"
                      dataKey={series.key}
                      name={series.label}
                      stackId="1"
                      stroke={CHART_PALETTE[idx % CHART_PALETTE.length]}
                      fill={CHART_PALETTE[idx % CHART_PALETTE.length]}
                      fillOpacity={0.65}
                    />
                  ))}
            </AreaChart>
          ) : binding.recommendedChart === "line" ? (
            <LineChart data={timeSeriesData} margin={{ top: 8, right: 16, left: 4, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e2d9" />
              <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#5c5a54" }} />
              <YAxis
                tickFormatter={formatCompactNumber}
                tick={{ fontSize: 12, fill: "#5c5a54" }}
                width={62}
              />
              <Tooltip
                formatter={tooltipFormatter}
                contentStyle={{
                  backgroundColor: "#111113",
                  border: "1px solid #2a2a31",
                  borderRadius: "8px",
                  color: "#f5f4f0",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              {activeSeriesMeta.length === 1
                ? selectedEntities.map((entity, idx) => (
                    <Line
                      key={entity}
                      type="monotone"
                      dataKey={entity}
                      name={entity}
                      stroke={CHART_PALETTE[idx % CHART_PALETTE.length]}
                      strokeWidth={2.25}
                      dot={false}
                      connectNulls
                    />
                  ))
                : activeSeriesMeta.map((series, idx) => (
                    <Line
                      key={series.key}
                      type="monotone"
                      dataKey={series.key}
                      name={series.label}
                      stroke={CHART_PALETTE[idx % CHART_PALETTE.length]}
                      strokeWidth={2.25}
                      dot={false}
                      connectNulls
                    />
                  ))}
            </LineChart>
          ) : (
            <BarChart
              data={categoricalData}
              margin={{ top: 8, right: 16, left: 4, bottom: 24 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e2d9" />
              <XAxis
                dataKey="entity"
                tick={{ fontSize: 11, fill: "#5c5a54" }}
                interval={0}
                angle={categoricalData.length > 5 ? -18 : 0}
                textAnchor={categoricalData.length > 5 ? "end" : "middle"}
                height={categoricalData.length > 5 ? 52 : 30}
              />
              <YAxis
                tickFormatter={formatCompactNumber}
                tick={{ fontSize: 12, fill: "#5c5a54" }}
                width={62}
              />
              <Tooltip
                formatter={tooltipFormatter}
                labelFormatter={(_label, payload) => {
                  const first = payload?.[0]?.payload as
                    | { fullEntity?: string; year?: number }
                    | undefined;
                  return first?.fullEntity
                    ? `${first.fullEntity} (${first.year})`
                    : String(_label ?? "");
                }}
                contentStyle={{
                  backgroundColor: "#111113",
                  border: "1px solid #2a2a31",
                  borderRadius: "8px",
                  color: "#f5f4f0",
                  fontSize: "12px",
                }}
              />
              {!hasHeterogeneousUnits && (
                <Legend wrapperStyle={{ fontSize: "12px" }} />
              )}
              {hasHeterogeneousUnits ? (
                <Bar
                  dataKey={selectedMetricKey}
                  name={
                    seriesMetaByKey.get(selectedMetricKey)?.label ??
                    selectedMetricKey
                  }
                  fill="#e04f3e"
                  radius={[4, 4, 0, 0]}
                />
              ) : (
                activeSeriesMeta.map((series, idx) => (
                  <Bar
                    key={series.key}
                    dataKey={series.key}
                    name={series.label}
                    stackId={
                      binding.recommendedChart === "stacked-bar"
                        ? "stack"
                        : undefined
                    }
                    fill={CHART_PALETTE[idx % CHART_PALETTE.length]}
                    radius={
                      binding.recommendedChart === "stacked-bar"
                        ? undefined
                        : [4, 4, 0, 0]
                    }
                  />
                ))
              )}
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-surface-border bg-surface-bg/70 px-5 py-3 text-xs text-surface-muted sm:px-6">
        <div className="space-y-0.5">
          {binding.note && <p className="text-surface-ink/80">{binding.note}</p>}
          <p>
            Source: {dataset.provenance.attribution} &middot; License:{" "}
            <span className="font-mono">{dataset.provenance.license}</span>
          </p>
        </div>
        <a
          href={dataset.provenance.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-surface-ink hover:text-reality-accent"
        >
          Inspect primary dataset
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
