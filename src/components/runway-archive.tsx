"use client";

import { useCallback, useRef, useState } from "react";
import { HeroSearch } from "@/components/hero-search";
import { CuratorBlock } from "@/components/curator-block";
import { RecommendedShows } from "@/components/recommended-shows";
import { ArchiveGrid } from "@/components/archive-grid";
import { LoadingState } from "@/components/loading-state";
import { EmptyState } from "@/components/empty-state";
import { RunwayModal } from "@/components/runway-modal";
import type { Runway } from "../../lib/types";
import { keywordSearch } from "@/app/actions";

type Status = "idle" | "loading" | "results" | "empty";

type RunwayArchiveProps = {
  initialRunways: Runway[];
  discoverQueries: string[];
  placeholderQueries: string[];
};

export function RunwayArchive({
  initialRunways,
  discoverQueries,
  placeholderQueries,
}: RunwayArchiveProps) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [results, setResults] = useState<Runway[]>([]);
  const [note, setNote] = useState("");
  const [selected, setSelected] = useState<Runway | null>(null);

  const resultsRef = useRef<HTMLDivElement>(null);

  const runSearch = useCallback(
    async (raw: string) => {
      const q = raw.trim();
      if (!q) return;

      setStatus("loading");
      requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });

      window.setTimeout(async () => {
        const { results: matches, note: curatorNote } =
          await keywordSearch(q);
        if (matches.length === 0) {
          setResults([]);
          setStatus("empty");
        } else {
          setResults(matches);
          setNote(curatorNote);
          setStatus("results");
        }
      }, 1500);
    },
    []
  );

  const discover = useCallback(() => {
    const pick =
      discoverQueries[Math.floor(Math.random() * discoverQueries.length)];
    setQuery(pick);
    runSearch(pick);
  }, [runSearch, discoverQueries]);

  return (
    <main id="top">
      <section className="mx-auto max-w-[1400px] px-5 pt-20 pb-4 sm:px-8 sm:pt-28">
        <HeroSearch
          query={query}
          onQueryChange={setQuery}
          onSearch={runSearch}
          onDiscover={discover}
          placeholders={placeholderQueries}
        />
      </section>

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

      <ArchiveGrid runways={initialRunways} onSelect={setSelected} />

      <RunwayModal runway={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
