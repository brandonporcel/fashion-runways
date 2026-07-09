'use client'

import { Sparkles } from 'lucide-react'

export function LoadingState() {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-center gap-3 text-muted-foreground">
        <Sparkles className="size-4 animate-pulse" />
        <p className="text-sm tracking-editorial uppercase">AI is exploring the archive...</p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="animate-pulse">
            <div className="aspect-video w-full rounded-2xl border border-border bg-muted" />
            <div className="mt-4 h-5 w-2/3 rounded-md bg-muted" />
            <div className="mt-2 h-4 w-1/2 rounded-md bg-muted" />
          </div>
        ))}
      </div>
    </div>
  )
}
