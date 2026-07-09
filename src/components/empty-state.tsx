'use client'

import { SearchX } from 'lucide-react'

export function EmptyState() {
  return (
    <div className="animate-in fade-in duration-500 flex flex-col items-center rounded-3xl border border-border bg-card/40 px-6 py-20 text-center">
      <span className="inline-flex size-14 items-center justify-center rounded-full border border-border text-muted-foreground">
        <SearchX className="size-6" />
      </span>
      <h3 className="mt-6 font-serif text-2xl text-foreground">No runway collections found</h3>
      <p className="mt-3 max-w-sm text-pretty text-sm leading-relaxed text-muted-foreground">
        Try searching by designer, mood, decade or style.
      </p>
    </div>
  )
}
