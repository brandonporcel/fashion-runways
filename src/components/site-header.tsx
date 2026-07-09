'use client'

import { GithubIcon } from '@/components/brand-icons'

const NAV = [
  { label: 'Home', href: '#top' },
  { label: 'Archive', href: '#archive' },
  { label: 'About', href: '#about' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="text-sm font-medium tracking-editorial text-foreground uppercase transition-opacity hover:opacity-70"
        >
          Runway Archive
        </a>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex">
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          aria-label="View on GitHub"
          className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
        >
          <GithubIcon className="size-4" />
        </a>
      </div>
    </header>
  )
}
