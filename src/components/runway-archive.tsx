"use client";

import { useCallback, useRef, useState } from "react";
import { HeroSearch } from "@/components/hero-search";
import { CuratorBlock } from "@/components/curator-block";
import { RecommendedShows } from "@/components/recommended-shows";
import { ArchiveGrid } from "@/components/archive-grid";
import { LoadingState } from "@/components/loading-state";
import { EmptyState } from "@/components/empty-state";
import { RunwayModal } from "@/components/runway-modal";
import {
  RUNWAYS,
  SURPRISE_QUERIES,
  searchRunways,
  curatorNote,
  type Runway,
} from "../../lib/runway-data";
type Status = "idle" | "loading" | "results" | "empty";

export function RunwayArchive() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [results, setResults] = useState<Runway[]>([]);
  const [note, setNote] = useState("");
  const [selected, setSelected] = useState<Runway | null>(null);

  const resultsRef = useRef<HTMLDivElement>(null);

  const runSearch = useCallback((raw: string) => {
    const q = raw.trim();
    if (!q) return;

    setStatus("loading");
    // Smoothly reveal the results area as the "AI" begins.
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });

    window.setTimeout(() => {
      const matches = searchRunways(q);
      if (matches.length === 0) {
        setResults([]);
        setStatus("empty");
      } else {
        setResults(matches);
        setNote(curatorNote(q));
        setStatus("results");
      }
    }, 1500);
  }, []);

  const surprise = useCallback(() => {
    const pick =
      SURPRISE_QUERIES[Math.floor(Math.random() * SURPRISE_QUERIES.length)];
    setQuery(pick);
    runSearch(pick);
  }, [runSearch]);

  return (
    <main id="top">
      {/* Hero + search */}
      <section className="mx-auto max-w-[1400px] px-5 pt-20 pb-4 sm:px-8 sm:pt-28">
        <HeroSearch
          query={query}
          onQueryChange={setQuery}
          onSearch={runSearch}
          onSurprise={surprise}
        />
      </section>

      {/* AI experience / results */}
      <div
        ref={resultsRef}
        className="mx-auto max-w-[1400px] scroll-mt-24 px-5 sm:px-8"
      >
        {status !== "idle" && (
          <div className="pt-16">
            {status === "loading" && <LoadingState />}
            {status === "empty" && <EmptyState />}
            {status === "results" && (
              <div className="space-y-12">
                <CuratorBlock note={note} count={results.length} />
                <RecommendedShows shows={results} onSelect={setSelected} />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Archive */}
      <ArchiveGrid runways={RUNWAYS.slice(0, 12)} onSelect={setSelected} />

      {/* Modal */}
      <RunwayModal runway={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
