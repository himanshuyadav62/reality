"use client";

import { ExternalLink, Eye, EyeOff, ShieldAlert } from "lucide-react";
import { useState } from "react";
import type { License, MediaAsset } from "@/schema";

interface DocumentaryMediaProps {
  media: MediaAsset;
  theme: "surface" | "reality";
  variant?: "full" | "spotlight" | "card";
  blurByDefault?: boolean;
  warningLabel?: string;
}

const LICENSE_LABELS: Record<License, string> = {
  "CC-BY-4.0": "CC BY 4.0",
  "CC-BY-3.0": "CC BY 3.0",
  "CC-BY-2.5": "CC BY 2.5",
  "CC-BY-2.0": "CC BY 2.0",
  "CC-BY-SA-4.0": "CC BY-SA 4.0",
  "CC-BY-SA-3.0": "CC BY-SA 3.0",
  "CC-BY-SA-2.0": "CC BY-SA 2.0",
  "CC0-1.0": "CC0",
  "ODbL-1.0": "ODbL 1.0",
  "PUBLIC-DOMAIN": "Public Domain",
  "NON-COMMERCIAL-EDITORIAL": "Editorial",
  OTHER: "Open License",
};

export function DocumentaryMedia({
  media,
  theme,
  variant = "full",
  blurByDefault = media.isGraphic,
  warningLabel,
}: DocumentaryMediaProps) {
  const [revealedUrl, setRevealedUrl] = useState<string | null>(null);

  const shouldBlur = blurByDefault && revealedUrl !== media.url;
  const canToggleBlur = blurByDefault && revealedUrl === media.url;
  const licenseLabel = LICENSE_LABELS[media.license] ?? media.license;

  const frameAspect =
    variant === "card"
      ? "h-44 w-full"
      : variant === "spotlight"
        ? "aspect-[16/9] w-full"
        : "aspect-[16/10] w-full";

  const isReality = theme === "reality";

  return (
    <figure
      className={
        variant === "card"
          ? "relative overflow-hidden"
          : `overflow-hidden rounded-xl border ${
              isReality
                ? "border-reality-border bg-reality-card"
                : "border-surface-border bg-surface-bg"
            }`
      }
    >
      <div
        className={`relative overflow-hidden ${frameAspect} ${
          isReality ? "bg-black/40" : "bg-surface-border/30"
        }`}
      >
        <img
          src={media.url}
          alt={media.alt}
          loading={variant === "spotlight" ? "eager" : "lazy"}
          decoding="async"
          className={`h-full w-full object-cover transition-all duration-500 ${
            shouldBlur ? "scale-110 blur-xl brightness-50 saturate-75" : "scale-100 blur-0"
          }`}
        />

        {shouldBlur && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 p-4 text-center backdrop-blur-[2px]">
            <div
              className={`flex flex-col items-center ${
                variant === "card" ? "gap-2" : "max-w-sm gap-2.5"
              }`}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-black/70 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-amber-300">
                <ShieldAlert className="h-3 w-3" />
                Sensitive documentary photo
              </span>

              {variant !== "card" && warningLabel && (
                <p className="text-xs leading-relaxed text-white/90">
                  {warningLabel}
                </p>
              )}

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setRevealedUrl(media.url);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-reality-accent px-3.5 py-1.5 text-xs font-semibold text-white shadow-md transition-opacity hover:opacity-90"
              >
                <Eye className="h-3.5 w-3.5" />
                Reveal photo
              </button>
            </div>
          </div>
        )}

        {canToggleBlur && (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setRevealedUrl(null);
            }}
            className="absolute top-2.5 right-2.5 inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-black/70 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-black/90"
          >
            <EyeOff className="h-3 w-3" />
            Blur
          </button>
        )}

        {variant === "card" && !shouldBlur && (
          <span
            className={`pointer-events-none absolute bottom-2 left-2 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium backdrop-blur-sm ${
              isReality
                ? "bg-black/70 text-white/90"
                : "bg-white/85 text-surface-ink"
            }`}
          >
            {isReality ? "Documented reality" : "What we see"}
          </span>
        )}
      </div>

      {variant !== "card" && (
        <figcaption
          className={`space-y-2 px-4 py-3 text-xs ${
            isReality
              ? "border-t border-reality-border text-reality-muted"
              : "border-t border-surface-border text-surface-muted"
          }`}
        >
          {media.caption && (
            <p
              className={`leading-relaxed ${
                isReality ? "text-reality-ink/90" : "text-surface-ink/90"
              }`}
            >
              {media.caption}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span>Photo: {media.credit}</span>
            <div className="flex items-center gap-2">
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] ${
                  isReality
                    ? "bg-white/10 text-reality-ink/80"
                    : "bg-surface-card text-surface-muted border border-surface-border"
                }`}
              >
                {licenseLabel}
              </span>
              {media.sourceUrl && (
                <a
                  href={media.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1 hover:underline ${
                    isReality ? "text-reality-amber" : "text-surface-ink"
                  }`}
                >
                  Source
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </figcaption>
      )}
    </figure>
  );
}
