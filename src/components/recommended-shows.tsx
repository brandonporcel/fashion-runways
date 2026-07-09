"use client";

import { RunwayCard } from "@/components/runway-card";
import type { Runway } from "../../lib/runway-data";

type RecommendedShowsProps = {
  shows: Runway[];
  onSelect: (runway: Runway) => void;
};

export function RecommendedShows({ shows, onSelect }: RecommendedShowsProps) {
  return (
    <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h2 className="font-serif text-2xl text-foreground sm:text-3xl">
        Recommended Shows
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shows.map((runway) => (
          <RunwayCard key={runway.id} runway={runway} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}
