"use client";

import type React from "react";
import { useEffect, useRef, useState, useCallback } from "react";
import { Search, Sparkles } from "lucide-react";

type HeroSearchProps = {
  query: string;
  onQueryChange: (value: string) => void;
  onSearch: (value: string) => void;
  onDiscover: () => void;
  placeholders: string[];
};

const CYCLE_MS = 4500;
const FADE_MS = 600;

export function HeroSearch({
  query,
  onQueryChange,
  onSearch,
  onDiscover,
  placeholders,
}: HeroSearchProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [displayPlaceholder, setDisplayPlaceholder] = useState(
    placeholders[0] ?? ""
  );

  const inputRef = useRef<HTMLInputElement>(null);
  const isUserActive = query.length > 0;

  // Rotate placeholder
  useEffect(() => {
    if (isUserActive || placeholders.length === 0) return;

    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
        setIsFading(false);
      }, FADE_MS);
    }, CYCLE_MS);

    return () => clearInterval(interval);
  }, [isUserActive, placeholders.length]);

  // Update displayed placeholder with fade sync
  useEffect(() => {
    setDisplayPlaceholder(placeholders[placeholderIndex] ?? "");
  }, [placeholderIndex, placeholders]);

  const submit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      onSearch(query);
    },
    [query, onSearch]
  );

  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center text-center">
      <h1 className="text-balance font-serif text-4xl leading-[1.05] text-foreground sm:text-6xl">
        Find the runway that inspires you
      </h1>
      <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
        Search through a curated archive of fashion runway shows.
      </p>

      <form onSubmit={submit} className="mt-10 w-full">
        <div className="flex items-center gap-2 rounded-full border border-border bg-card/60 p-2 pl-5 transition-colors focus-within:border-foreground/30">
          <Search className="size-5 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={displayPlaceholder}
            aria-label="Search the runway archive"
            className="min-w-0 flex-1 bg-transparent py-2.5 text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
          />

          <button
            type="submit"
            aria-label="Search"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
          >
            <Search className="size-4" />
          </button>
        </div>
      </form>

      <button
        type="button"
        onClick={onDiscover}
        className="group mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <Sparkles className="size-3.5 transition-transform duration-200 group-hover:scale-110" />
        <span className="relative">
          Discover
          <span className="absolute inset-x-0 -bottom-0.5 h-px scale-x-0 bg-foreground/30 transition-transform duration-300 group-hover:scale-x-100" />
        </span>
      </button>
    </section>
  );
}
