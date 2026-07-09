"use client";

import type React from "react";
import { Search, Sparkles, Dices } from "lucide-react";
import { SEARCH_SUGGESTIONS } from "../../lib/runway-data";

type HeroSearchProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onSearch: (value: string) => void;
  onSurprise: () => void;
};

export function HeroSearch({
  query,
  onQueryChange,
  onSearch,
  onSurprise,
}: HeroSearchProps) {
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center text-center">
      <h1 className="text-balance font-serif text-4xl leading-[1.05] text-foreground sm:text-6xl">
        Find the runway that inspires you
      </h1>
      <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
        Search through a curated archive of fashion runway shows using natural
        language or AI.
      </p>

      {/* Search area */}
      <form onSubmit={submit} className="mt-10 w-full">
        <div className="flex items-center gap-2 rounded-full border border-border bg-card/60 p-2 pl-5 transition-colors focus-within:border-foreground/30">
          <Search className="size-5 shrink-0 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search the archive..."
            aria-label="Search the runway archive"
            className="min-w-0 flex-1 bg-transparent py-2.5 text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          />

          {/* AI Search */}
          <div className="group/tip relative shrink-0">
            <button
              type="submit"
              aria-label="AI Search"
              className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
            >
              <Sparkles className="size-4" />
            </button>
            <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-popover px-2.5 py-1 text-xs text-popover-foreground opacity-0 transition-opacity duration-200 group-hover/tip:opacity-100">
              AI Search
            </span>
          </div>

          {/* Surprise me */}
          <button
            type="button"
            onClick={onSurprise}
            aria-label="Surprise me"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:px-5"
          >
            <Dices className="size-4" />
            <span className="hidden sm:inline">Surprise me</span>
          </button>
        </div>
      </form>

      {/* Suggestions */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        {SEARCH_SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              onQueryChange(s);
              onSearch(s);
            }}
            className="rounded-full border border-border px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            {s}
          </button>
        ))}
      </div>
    </section>
  );
}
