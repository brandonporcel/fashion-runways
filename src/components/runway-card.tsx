"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Runway } from "../../lib/runway-data";

type RunwayCardProps = {
  runway: Runway;
  onSelect: (runway: Runway) => void;
  priority?: boolean;
};

export function RunwayCard({ runway, onSelect, priority }: RunwayCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(runway)}
      className="group/card block w-full text-left"
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-muted transition-all duration-500 group-hover/card:border-foreground/25">
        <Image
          src={runway.thumbnail || "/placeholder.svg"}
          alt={`${runway.title} runway look`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-[900ms] ease-out group-hover/card:scale-105"
        />
        <div className="absolute inset-0 bg-background/0 transition-colors duration-500 group-hover/card:bg-background/10" />
        <div className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-background/70 text-foreground opacity-0 backdrop-blur-md transition-all duration-300 group-hover/card:opacity-100">
          <ArrowUpRight className="size-4" />
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-serif text-xl leading-tight text-foreground">
            {runway.title}
          </h3>
          <p className="mt-1 truncate text-sm text-muted-foreground">
            {runway.designer} • {runway.year}
          </p>
        </div>
      </div>
    </button>
  );
}
