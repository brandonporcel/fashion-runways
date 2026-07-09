"use client";

import { RunwayCard } from "@/components/runway-card";
import type { Runway } from "../../lib/runway-data";

type ArchiveGridProps = {
  runways: Runway[];
  onSelect: (runway: Runway) => void;
};

export function ArchiveGrid({ runways, onSelect }: ArchiveGridProps) {
  return (
    <section
      id="archive"
      className="mx-auto max-w-[1400px] scroll-mt-24 px-5 pt-28 sm:px-8"
    >
      <div className="max-w-xl">
        <h2 className="font-serif text-3xl text-foreground sm:text-4xl">
          Browse Archive
        </h2>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          Some of the runway shows available in the archive.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {runways.map((runway, i) => (
          <RunwayCard
            key={runway.id}
            runway={runway}
            onSelect={onSelect}
            priority={i < 4}
          />
        ))}
      </div>
    </section>
  );
}
