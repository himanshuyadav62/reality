import Link from "next/link";

export function SiteHeader({
  topicCount,
  datasetCount,
}: {
  topicCount: number;
  datasetCount: number;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-surface-border bg-surface-bg/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-7 w-7 overflow-hidden rounded-sm border border-surface-ink"
          >
            <span className="h-full w-1/2 bg-surface-bg transition-colors group-hover:bg-surface-border" />
            <span className="h-full w-1/2 bg-reality-bg" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-tight text-surface-ink">
              REALITY
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-surface-muted">
              Surface vs. Truth
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-5 text-sm font-medium text-surface-muted sm:gap-7"
        >
          <Link
            href="/#explore"
            className="transition-colors hover:text-surface-ink"
          >
            Explore
          </Link>
          <Link
            href="/daily-life"
            className="transition-colors hover:text-surface-ink"
          >
            A Day in Your Life
          </Link>
          <Link
            href="/methodology"
            className="transition-colors hover:text-surface-ink"
          >
            Data &amp; Sources
          </Link>
          <span className="hidden rounded-full border border-surface-border bg-white px-2.5 py-1 font-mono text-[11px] text-surface-muted md:inline-block">
            {topicCount} topics &middot; {datasetCount} datasets
          </span>
        </nav>
      </div>
    </header>
  );
}
