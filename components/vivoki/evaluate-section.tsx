'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Award, BadgeCheck, MessageSquareQuote, Mic, PhoneOff, Sparkles, Video } from 'lucide-react'
import { AppWindow, Bar, Reveal, ScoreRing, SectionHeading } from './primitives'

const transcript = [
  { who: 'AI Interviewer', text: 'Tell me about a time an AI tool gave you a wrong answer. How did you catch it?' },
  { who: 'Sarah', text: 'Our forecast summary showed 14% growth — I cross-checked the source sheet and it was actually 4%…' },
]

const competencies = [
  { k: 'Problem solving', v: 86 },
  { k: 'Judgment under pressure', v: 81 },
  { k: 'Communication', v: 88 },
  { k: 'Responsible AI use', v: 74 },
]

export function EvaluateSection() {
  return (
    <section id="evaluate" className="scroll-mt-24 bg-tint/50 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2">
          <SectionHeading
            eyebrow="04 · Intelligent evaluation"
            title="Interview, evaluate and report — automatically."
            description="A structured AI interviewer probes reasoning, then Vivoki fuses every signal into one evidence-backed candidate report."
          />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Reveal>
            <AppWindow title="interview.vivoki.ai/session/ops-analyst" bodyClassName="flex flex-col gap-4 p-4 md:p-5">
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="/images/candidate.png"
                  alt="Candidate Sarah answering questions in an AI-led video interview"
                  width={720}
                  height={540}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-ink-foreground backdrop-blur">
                    <span className="size-1.5 animate-pulse rounded-full bg-cyan" /> Live · 12:08
                  </span>
                  <span className="rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-ink-foreground backdrop-blur">Q4 of 8</span>
                </div>
                <div className="absolute bottom-3 right-3 hidden w-40 items-center gap-2 rounded-xl bg-ink/85 p-2.5 text-ink-foreground backdrop-blur sm:flex">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary">
                    <Sparkles className="size-4" />
                  </span>
                  <div className="flex h-5 flex-1 items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: 14 }).map((_, i) => (
                      <motion.span
                        key={i}
                        className="w-1 rounded-full bg-cyan"
                        animate={{ height: [3, 4 + ((i * 5) % 14), 3] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.06 }}
                      />
                    ))}
                  </div>
                </div>
                <div className="absolute bottom-3 left-3 flex gap-2">
                  {[Mic, Video, PhoneOff].map((I, i) => (
                    <span key={i} className="grid size-8 place-items-center rounded-full bg-ink/80 text-ink-foreground backdrop-blur">
                      <I className="size-3.5" />
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2.5">
                {transcript.map((t, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.3 }}
                    className="flex gap-3"
                  >
                    <MessageSquareQuote className={i === 0 ? 'mt-0.5 size-4 shrink-0 text-primary' : 'mt-0.5 size-4 shrink-0 text-muted-foreground'} />
                    <p className="text-sm leading-relaxed text-ink">
                      <span className="font-semibold">{t.who}: </span>
                      <span className="text-muted-foreground">{t.text}</span>
                    </p>
                  </motion.div>
                ))}
              </div>
            </AppWindow>
          </Reveal>

          <Reveal delay={0.12}>
            <AppWindow title="app.vivoki.ai/candidates/sarah-khan/report" className="h-full" bodyClassName="flex flex-col gap-4 p-4 md:p-5">
              <div className="flex items-center gap-4">
                <ScoreRing value={84} size={96} stroke={9} label="overall" />
                <div className="min-w-0">
                  <p className="font-heading text-lg font-bold text-ink">Sarah Khan</p>
                  <p className="text-xs text-muted-foreground">Operations Analyst · Assessment + Sandbox + Interview</p>
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold text-primary-foreground">
                    <BadgeCheck className="size-3.5" /> Recommended · Role-ready
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-border p-4">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Competency profile</p>
                <div className="flex flex-col gap-3">
                  {competencies.map((c, i) => (
                    <div key={c.k} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1">
                      <p className="text-xs font-semibold text-ink">{c.k}</p>
                      <span className="font-heading text-xs font-bold text-ink">{c.v}</span>
                      <Bar value={c.v} delay={i * 0.1} className="col-span-2" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-muted p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-primary">Strength</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink">Verifies AI output against source data before acting.</p>
                </div>
                <div className="rounded-xl bg-muted p-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-primary">Develop</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink">Data-sharing rules — 2-week learning path auto-assigned.</p>
                </div>
              </div>

              <div className="mt-auto flex items-center gap-3 rounded-xl bg-ink p-3 text-ink-foreground">
                <Award className="size-5 text-cyan" />
                <p className="text-xs">
                  <span className="font-semibold">Verified certificate issued</span>
                  <span className="text-ink-foreground/60"> · shareable link</span>
                </p>
                <span className="ml-auto font-mono text-[10px] text-ink-foreground/50">VVK-2026-CERT-9041</span>
              </div>
            </AppWindow>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
