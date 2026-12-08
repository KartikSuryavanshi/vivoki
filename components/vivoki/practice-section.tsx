'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Calculator, Code2, MousePointerClick, Users } from 'lucide-react'
import { Reveal, SectionHeading } from './primitives'
import { HrSandbox, FinanceSandbox, EngineeringSandbox } from './sandboxes'
import { cn } from '@/lib/utils'

const envs = [
  {
    id: 'hr',
    label: 'HR Workspace',
    icon: Users,
    url: 'sandbox.vivoki.ai/hr/people-ops',
    scenario: 'An employee reports a manager for misconduct on the same day payroll closes. Handle both — correctly.',
    log: ['Opened complaint before payroll queue', 'Cited grievance policy §4.2', 'Kept reply confidential', 'Scheduled 1:1 within 24h'],
    Component: HrSandbox,
  },
  {
    id: 'finance',
    label: 'Finance App',
    icon: Calculator,
    url: 'sandbox.vivoki.ai/finance/month-end',
    scenario: 'Month-end close shows a $12,400 variance. Find it, fix it, and brief the CFO before 5pm.',
    log: ['Filtered ledger by vendor', 'Flagged duplicate invoice INV-2291', 'Verified AI summary figures', 'Posted adjusting entry'],
    Component: FinanceSandbox,
  },
  {
    id: 'eng',
    label: 'Engineering IDE',
    icon: Code2,
    url: 'sandbox.vivoki.ai/eng/incident-482',
    scenario: 'Checkout is failing for 3% of users in production. Diagnose, patch and write the incident note.',
    log: ['Read logs before editing code', 'Wrote failing test first', 'Patched null currency guard', 'Rejected unsafe AI suggestion'],
    Component: EngineeringSandbox,
  },
]

export function PracticeSection() {
  const [active, setActive] = useState(0)
  const env = envs[active]

  return (
    <section id="practice" className="relative scroll-mt-24 overflow-hidden bg-ink py-20 text-ink-foreground md:py-28">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            inverted
            eyebrow="02 · Practice in real environments"
            title="Don’t answer questions. Do the job."
            description="Interactive sandboxes drop candidates into realistic workplace tools. Every click, decision and trade-off becomes evidence."
          />
          <Reveal delay={0.1}>
            <div role="tablist" aria-label="Sandbox environments" className="flex flex-wrap gap-2">
              {envs.map((e, i) => (
                <button
                  key={e.id}
                  role="tab"
                  type="button"
                  aria-selected={active === i}
                  onClick={() => setActive(i)}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors',
                    active === i
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-ink-foreground/15 text-ink-foreground/70 hover:border-ink-foreground/40 hover:text-ink-foreground',
                  )}
                >
                  <e.icon className="size-4" />
                  {e.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_280px]">
            <div className="overflow-hidden rounded-2xl border border-ink-foreground/10 bg-card text-card-foreground shadow-2xl shadow-primary/10">
              <div className="flex items-center gap-3 border-b border-border bg-muted/60 px-4 py-2.5">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-border" />
                  <span className="size-2.5 rounded-full bg-border" />
                  <span className="size-2.5 rounded-full bg-border" />
                </div>
                <span className="min-w-0 truncate rounded-md bg-card px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">{env.url}</span>
                <span className="ml-auto hidden items-center gap-1.5 rounded-full bg-tint px-2.5 py-0.5 text-[11px] font-semibold text-primary sm:inline-flex">
                  <span className="size-1.5 animate-pulse rounded-full bg-primary" /> Recording actions
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={env.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="min-h-[380px]"
                >
                  <env.Component />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-ink-foreground/10 bg-ink-foreground/5 p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-cyan">Workplace scenario</p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={env.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-2 text-pretty text-sm leading-relaxed text-ink-foreground"
                  >
                    {env.scenario}
                  </motion.p>
                </AnimatePresence>
              </div>
              <div className="flex-1 rounded-2xl border border-ink-foreground/10 bg-ink-foreground/5 p-5">
                <div className="mb-3 flex items-center gap-2">
                  <MousePointerClick className="size-4 text-cyan" />
                  <p className="text-[11px] font-bold uppercase tracking-wider text-ink-foreground/70">Actions captured</p>
                </div>
                <ol className="flex flex-col gap-2.5">
                  {env.log.map((l, i) => (
                    <motion.li
                      key={env.id + l}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 + i * 0.18 }}
                      className="flex items-start gap-3 text-sm text-ink-foreground/85"
                    >
                      <span className="mt-0.5 font-mono text-[11px] text-ink-foreground/40">{`0${i + 1}:${(12 + i * 7).toString().padStart(2, '0')}`}</span>
                      {l}
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
