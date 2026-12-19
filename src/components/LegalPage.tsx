import type { ReactNode } from 'react'

type LegalPageProps = {
  eyebrow: string
  title: string
  intro: ReactNode
  updated?: string
  children: ReactNode
}

// Shared shell for the Zen Mind Cabin app pages (home, privacy, terms).
export default function LegalPage({ eyebrow, title, intro, updated, children }: LegalPageProps) {
  return (
    <div className="pb-20">
      <section className="relative overflow-hidden pt-10">
        <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(circle_at_top,rgba(75,63,227,0.14),transparent_62%)]" />
        <div className="layout-grid gap-6 py-14 lg:py-16">
          <div className="space-y-5">
            <span className="eyebrow">{eyebrow}</span>
            <h1 className="max-w-4xl text-balance text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              {title}
            </h1>
            <div className="max-w-3xl text-lg leading-8 text-slate-600">{intro}</div>
            {updated ? <p className="text-sm text-slate-500">Last updated: {updated}</p> : null}
          </div>
        </div>
      </section>
      <section className="layout-grid">
        <article className="panel-surface max-w-4xl space-y-8 text-base leading-7 text-slate-700">{children}</article>
      </section>
    </div>
  )
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold tracking-tight text-slate-950">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

export const legalLink = 'font-medium text-[var(--brand)] underline underline-offset-2 hover:text-slate-950'
