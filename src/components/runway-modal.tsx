"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, MapPin } from "lucide-react";
import { YoutubeIcon } from "@/components/brand-icons";
import type { Runway } from "../../lib/runway-data";

type RunwayModalProps = {
  runway: Runway | null;
  onClose: () => void;
};

export function RunwayModal({ runway, onClose }: RunwayModalProps) {
  // Lock background scroll while the modal is open.
  useEffect(() => {
    if (!runway) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [runway, onClose]);

  if (!runway) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${runway.title} details`}
      className="fixed inset-0 z-50 flex items-end justify-center overflow-hidden bg-background/80 backdrop-blur-md sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-in fade-in slide-in-from-bottom-6 duration-500 relative flex max-h-[94dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-border bg-card sm:max-h-[90dvh] sm:rounded-3xl"
      >
        {/* Sticky close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-20 inline-flex size-9 items-center justify-center rounded-full bg-background/70 text-foreground backdrop-blur-md transition-colors hover:bg-background"
        >
          <X className="size-4" />
        </button>

        {/* Scrollable content — vertical only */}
        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain">
          {/* Hero */}
          <div className="relative aspect-video w-full bg-muted">
            <Image
              src={runway.thumbnail || "/placeholder.svg"}
              alt={`${runway.title} runway look`}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              priority
              className="object-cover"
            />
          </div>

          <div className="px-5 py-7 sm:px-8">
            <p className="text-xs tracking-editorial text-muted-foreground uppercase">
              {runway.brand}
            </p>
            <h2 className="mt-3 text-balance font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              {runway.title}
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span>{runway.designer}</span>
              <span className="text-border">/</span>
              <span>
                {runway.season} {runway.year}
              </span>
              <span className="text-border">/</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5" />
                {runway.city}
              </span>
            </div>

            <p className="mt-6 max-w-prose text-pretty text-[15px] leading-relaxed text-foreground/80">
              {runway.description}
            </p>

            {/* Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {runway.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Gallery — the only horizontal scroll allowed */}
            <div className="mt-9">
              <p className="text-xs tracking-editorial text-muted-foreground uppercase">
                Selected Looks
              </p>
              <div className="no-scrollbar -mx-5 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8">
                {runway.galleryImages.map((src, i) => (
                  <div
                    key={`${src}-${i}`}
                    className="relative aspect-[3/4] w-40 shrink-0 snap-start overflow-hidden rounded-xl border border-border bg-muted sm:w-48"
                  >
                    <Image
                      src={src || "/placeholder.svg"}
                      alt={`${runway.title} look ${i + 1}`}
                      fill
                      sizes="200px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky action bar */}
        <div className="border-t border-border bg-card/95 px-5 py-4 backdrop-blur sm:px-8">
          <a
            href={runway.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
          >
            <YoutubeIcon className="size-4" />
            Watch on YouTube
          </a>
        </div>
      </div>
    </div>
  );
}
