import { ArrowRight } from 'lucide-react'
import { Logo } from './logo'
import { Reveal } from './primitives'

const loop = ['Assess', 'Practice', 'Learn', 'Evaluate']

export function FinalCta() {
  return (
    <section id="cta" className="scroll-mt-24 px-3 py-20 md:py-28">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-ink px-6 py-16 text-center text-ink-foreground md:px-12 md:py-24">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden="true" />
          <div className="relative flex flex-col items-center gap-6">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.14em]">
              {loop.map((l, i) => (
                <span key={l} className="flex items-center gap-2">
                  <span className="rounded-full border border-ink-foreground/15 px-3 py-1 text-ink-foreground/80">{l}</span>
                  {i < loop.length - 1 && <ArrowRight className="size-3.5 text-cyan" aria-hidden="true" />}
                </span>
              ))}
            </div>
            <h2 className="max-w-3xl text-balance text-4xl font-bold tracking-tight md:text-6xl">
              Stop guessing who&apos;s ready. <span className="text-cyan">See it.</span>
            </h2>
            <p className="max-w-xl text-pretty leading-relaxed text-ink-foreground/70 md:text-lg">
              Run a free pilot cohort with assessments, sandboxes and the AI tutor — and get your first readiness report in days.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:hello@vivoki.ai?subject=Vivoki%20demo"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
              >
                Book a live demo
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="https://vivoki.ai"
                className="inline-flex items-center justify-center rounded-xl border border-ink-foreground/20 px-6 py-3.5 font-semibold text-ink-foreground transition-colors hover:bg-ink-foreground/10"
              >
                Try the free assessment
              </a>
            </div>
            <p className="text-xs text-ink-foreground/50">No credit card · NDA compliant · LMS & SSO ready</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted-foreground md:flex-row">
        <Logo />
        <p>© 2026 Vivoki by IWIL Ignite. Assess · Practice · Learn.</p>
      </div>
    </footer>
  )
}
