'use client'

import { GithubIcon } from '@/components/brand-icons'

const NAV = [
  { label: 'Home', href: '#top' },
  { label: 'Archive', href: '#archive' },
  { label: 'About', href: '#about' },
]

export function SiteFooter() {
  return (
    <footer id="about" className="mt-32 border-t border-border/60">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="text-sm font-medium tracking-editorial text-foreground uppercase">
              Runway Archive
            </p>
            <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
              A personal archive of fashion runway shows that inspire me — collected, curated and
              revisited over the years.
            </p>
          </div>

          <div className="flex items-center gap-8">
            <nav className="flex items-center gap-6">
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
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border/60 pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Runway Archive. A personal, non-commercial project.</p>
          <p>Curated with intention.</p>
        </div>
      </div>
    </footer>
  )
}
