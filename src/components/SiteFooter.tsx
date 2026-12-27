import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-reality-border bg-reality-bg text-reality-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
        <div className="max-w-xl space-y-2.5">
          <p className="font-serif text-lg font-semibold tracking-tight text-reality-ink">
            REALITY — What You See vs. What It Costs
          </p>
          <p className="text-sm leading-relaxed text-reality-muted">
            An open-data educational project documenting the verifiable human,
            animal, and environmental realities behind everyday consumer goods.
            Every statistic links directly to primary institutional datasets
            (UN FAO, ILO/UNICEF, OECD, IEA, UNEP, Ember, Energy Institute, and
            peer-reviewed research via Our World in Data under CC BY licenses).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm">
          <Link
            href="/#explore"
            className="transition-colors hover:text-reality-ink"
          >
            All Topics
          </Link>
          <Link
            href="/daily-life"
            className="transition-colors hover:text-reality-ink"
          >
            A Day in Your Life
          </Link>
          <Link
            href="/methodology"
            className="transition-colors hover:text-reality-ink"
          >
            Methodology &amp; Open Data
          </Link>
        </div>
      </div>
    </footer>
  );
}
