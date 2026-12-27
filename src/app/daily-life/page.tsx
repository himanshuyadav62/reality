import type { Metadata } from "next";
import { DailyLifeExplorer } from "@/components/DailyLifeExplorer";
import { getAllTopics } from "@/lib/load-data";

export const metadata: Metadata = {
  title: "A Day in Your Life",
  description:
    "Check off ordinary moments in your daily routine to uncover the documented animal, human, and environmental supply chains connected to them.",
};

export default async function DailyLifePage() {
  const topics = await getAllTopics();

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-2xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-reality-accent">
          Interactive Routine Builder
        </p>
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-surface-ink sm:text-5xl">
          What sits behind an ordinary day?
        </h1>
        <p className="text-base leading-relaxed text-surface-muted">
          Most hidden costs do not come from rare luxuries—they come from quiet,
          repeated habits. Check off the items you encounter in a typical day to
          map the verified realities connected to your routine.
        </p>
      </header>

      <DailyLifeExplorer topics={topics} />
    </div>
  );
}
