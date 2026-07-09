'use client'

import { Sparkles } from 'lucide-react'

type CuratorBlockProps = {
  note: string
  count: number
}

export function CuratorBlock({ note, count }: CuratorBlockProps) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-3 duration-700 rounded-3xl border border-border bg-card/50 p-6 sm:p-9">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground">
          <Sparkles className="size-4" />
        </span>
        <p className="text-sm font-medium tracking-editorial text-foreground uppercase">
          Archive Curator
        </p>
      </div>

      <p className="mt-6 max-w-2xl text-pretty font-serif text-xl leading-relaxed text-foreground/90 sm:text-2xl">
        {note}
      </p>

      <p className="mt-6 text-sm text-muted-foreground">
        Found {count} matching runway {count === 1 ? 'show' : 'shows'}
      </p>
    </div>
  )
}
