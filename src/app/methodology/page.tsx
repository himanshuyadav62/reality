import { CheckCircle2, ExternalLink, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import { getAllDatasets, getDatasetManifest } from "@/lib/load-data";
import { CATEGORY_STYLES } from "@/lib/format";

export const metadata: Metadata = {
  title: "Data & Methodology",
  description:
    "Editorial standards, content-warning safeguards, and the complete catalog of verified open datasets powering REALITY.",
};

export default async function MethodologyPage() {
  const [datasets, manifest] = await Promise.all([
    getAllDatasets(),
    getDatasetManifest(),
  ]);

  const datasetById = new Map(datasets.map((d) => [d.id, d]));

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-surface-muted">
          Radical Transparency
        </p>
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-surface-ink sm:text-5xl">
          Data, Sources &amp; Editorial Standards
        </h1>
        <p className="text-base leading-relaxed text-surface-muted">
          Raising awareness only works when the evidence holds up under
          scrutiny. Every topic in this archive is validated against strict Zod
          schemas, linked to primary institutional datasets, and built to be
          checked independently.
        </p>
      </header>

      <section className="grid gap-5 md:grid-cols-3">
        <div className="space-y-2 rounded-xl border border-surface-border bg-white p-6">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          <h2 className="font-serif text-xl font-semibold text-surface-ink">
            Primary Open Datasets Only
          </h2>
          <p className="text-sm leading-relaxed text-surface-muted">
            All charts are generated from normalized snapshots of open-licensed
            institutional data (UN FAO, ILO &amp; UNICEF, OECD, IEA, UNEP,
            Ember, Energy Institute, Welfare Footprint Institute, and
            peer-reviewed studies via Our World in Data).
          </p>
        </div>

        <div className="space-y-2 rounded-xl border border-surface-border bg-white p-6">
          <ShieldAlert className="h-5 w-5 text-amber-600" />
          <h2 className="font-serif text-xl font-semibold text-surface-ink">
            Consent-First Content Warnings
          </h2>
          <p className="text-sm leading-relaxed text-surface-muted">
            Topics covering intensive animal confinement, slaughter, or chronic
            suffering require explicit opt-in acknowledgment before revealing
            distressing details or graphic investigative imagery.
          </p>
        </div>

        <div className="space-y-2 rounded-xl border border-surface-border bg-white p-6">
          <CheckCircle2 className="h-5 w-5 text-sky-600" />
          <h2 className="font-serif text-xl font-semibold text-surface-ink">
            Systemic Evidence Over Rumor
          </h2>
          <p className="text-sm leading-relaxed text-surface-muted">
            Investigations document industry-wide systems and published reports
            rather than unverified claims against individual private businesses,
            pairing every claim with a dated citation and constructive
            alternatives.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-surface-ink sm:text-3xl">
              Synced Open Dataset Catalog ({manifest.datasets.length})
            </h2>
            <p className="mt-1 text-sm text-surface-muted">
              Every snapshot below is verified at build time via SHA-256
              checksums in <code className="font-mono text-xs">data/datasets/manifest.json</code>.
            </p>
          </div>
          <span className="font-mono text-xs text-surface-muted">
            Last synced: {manifest.generatedAt.slice(0, 10)}
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-surface-border bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-surface-border bg-surface-bg font-mono text-[11px] uppercase tracking-wider text-surface-muted">
                <th className="px-4 py-3">Dataset</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Coverage</th>
                <th className="px-4 py-3">Rows</th>
                <th className="px-4 py-3">License</th>
                <th className="px-4 py-3 text-right">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {manifest.datasets.map((entry) => {
                const ds = datasetById.get(entry.id);
                const style = CATEGORY_STYLES[entry.category];
                return (
                  <tr key={entry.id} className="hover:bg-surface-bg/60">
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-surface-ink">
                        {entry.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-surface-muted">
                        {entry.id} &middot; sha256:{entry.sha256.slice(0, 10)}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 font-mono text-[11px] ${style.surfaceBadge}`}
                      >
                        {style.shortLabel}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-surface-muted">
                      {entry.yearRange.min === entry.yearRange.max
                        ? entry.yearRange.min
                        : `${entry.yearRange.min}–${entry.yearRange.max}`}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-surface-muted">
                      {entry.recordCount.toLocaleString("en-US")}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-surface-muted">
                      {entry.license}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      {ds && (
                        <a
                          href={ds.provenance.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-surface-ink hover:text-reality-accent"
                        >
                          Open
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
