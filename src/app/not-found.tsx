import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-reality-accent">
        404 — Not Found
      </p>
      <h1 className="mt-2 font-serif text-3xl font-semibold text-surface-ink">
        This investigation could not be found
      </h1>
      <p className="mt-2 text-sm text-surface-muted">
        Return to the archive to explore all verified everyday topics.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-surface-ink px-5 py-2.5 text-sm font-semibold text-surface-bg hover:bg-reality-accent"
      >
        Back to REALITY Archive
      </Link>
    </div>
  );
}
