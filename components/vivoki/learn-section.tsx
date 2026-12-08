'use client'

import { motion } from 'motion/react'
import { BookOpen, Mic, Quote, Sparkles } from 'lucide-react'
import { AppWindow, Reveal, SectionHeading } from './primitives'
import { cn } from '@/lib/utils'

const modules = [
  { title: 'AI is a writer, not a calculator', state: 'done' },
  { title: 'When to trust AI (and when not to)', state: 'active' },
  { title: 'Handling customer PII safely', state: 'locked' },
  { title: 'The 3-question source check', state: 'locked' },
  { title: 'Security & Risk re-check', state: 'locked' },
]

const chat = [
  { who: 'tutor', text: 'Hi Alex! If your team wants to summarize customer feedback using AI, what is the first thing you should do to protect privacy?' },
  { who: 'me', text: 'Remove names, emails and phone numbers before the data goes anywhere near the tool.' },
  { who: 'tutor', text: 'Exactly — Maya learned that the hard way. Now try it yourself in the data-audit sandbox.' },
]

export function LearnSection() {
  return (
    <section id="learn" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <SectionHeading
          align="center"
          eyebrow="03 · Learn & improve"
          title="Every gap becomes a personal learning path."
          description="Story lessons follow Maya and Alex through real office problems — then an AI tutor coaches you by voice until the skill actually sticks."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <AppWindow title="app.vivoki.ai/learn/when-to-trust-ai" bodyClassName="p-4 md:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-primary">Personalized path · Story lesson</p>
                  <p className="font-heading text-xl font-bold text-ink">When to Trust AI (and When Not To)</p>
                </div>
                <div className="text-right">
                  <p className="font-heading text-2xl font-bold text-ink">
                    3<span className="text-sm text-muted-foreground">/5</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground">modules · 10-min read</p>
                </div>
              </div>
              <div className="mt-4 flex gap-1">
                {modules.map((m) => (
                  <span
                    key={m.title}
                    className={cn('h-1.5 flex-1 rounded-full', m.state === 'done' ? 'bg-primary' : m.state === 'active' ? 'bg-cyan' : 'bg-tint')}
                  />
                ))}
              </div>
              <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-muted-foreground">
                <Sparkles className="mt-0.5 size-3.5 shrink-0 text-primary" />
                <span>
                  Auto-assigned after your assessment to close the <span className="font-semibold text-ink">Security &amp; Risk</span> gap.
                </span>
              </p>

              <div className="mt-5 rounded-2xl border border-border p-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink font-heading text-sm font-bold text-cyan">M</span>
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-bold text-ink">Maya&apos;s Office Challenge</p>
                    <p className="text-[11px] text-muted-foreground">Finance &amp; Reporting Lead</p>
                  </div>
                  <Quote className="ml-auto size-4 shrink-0 text-border" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Maya&apos;s manager asks her to use an AI assistant to explain why quarterly profits dropped. AI is great at
                  drafting and summarizing — but it can make subtle numerical errors. Here is how she double-checks the data
                  before the report reaches executives.
                </p>
              </div>

              <div className="mt-4 rounded-2xl bg-tint p-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 text-primary" />
                  <p className="text-[11px] font-bold uppercase tracking-wider text-primary">Quick rule of thumb</p>
                </div>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-ink">
                  AI is a writer, not a calculator — always double-check math, dates and budget totals yourself.
                </p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <p className="rounded-lg bg-card p-2.5 text-[11px] leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-ink">Good for:</span> summarizing notes, drafting emails.
                  </p>
                  <p className="rounded-lg bg-card p-2.5 text-[11px] leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-ink">Bad for:</span> adding up accounts without human review.
                  </p>
                </div>
              </div>
            </AppWindow>
          </Reveal>

          <Reveal delay={0.12}>
            <AppWindow title="AI Tutor" dark className="h-full" bodyClassName="flex flex-1 flex-col gap-3 p-4 md:p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Sparkles className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-sm font-bold">Vivoki Tutor</p>
                  <p className="truncate text-[11px] text-ink-foreground/60">Lesson 3 · When to trust AI</p>
                </div>
                <span className="ml-auto shrink-0 rounded-full bg-cyan/15 px-2.5 py-1 text-[10px] font-bold text-cyan">7-day streak</span>
              </div>
              <div className="flex flex-1 flex-col gap-2.5 py-2">
                {chat.map((c, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.5 }}
                    className={cn(
                      'max-w-[85%] rounded-2xl p-3 text-sm leading-relaxed',
                      c.who === 'tutor' ? 'rounded-tl-sm bg-ink-foreground/10' : 'ml-auto rounded-tr-sm bg-primary text-primary-foreground',
                    )}
                  >
                    {c.text}
                  </motion.p>
                ))}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.9 }}
                  className="flex items-center gap-2 rounded-xl bg-ink-foreground/5 p-2.5 text-[11px] text-ink-foreground/70"
                >
                  <BookOpen className="size-3.5 shrink-0 text-cyan" /> Related: Grievance &amp; data policy, §3
                </motion.div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-ink-foreground/10 bg-ink-foreground/5 p-2.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cyan text-ink">
                  <Mic className="size-4" />
                </span>
                <div className="flex h-6 flex-1 items-center gap-0.5 overflow-hidden" aria-hidden="true">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <motion.span
                      key={i}
                      className="w-1 rounded-full bg-cyan/70"
                      animate={{ height: [3, 4 + ((i * 11) % 18), 3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.04 }}
                    />
                  ))}
                </div>
                <span className="font-mono text-[11px] text-ink-foreground/60">0:07</span>
              </div>
            </AppWindow>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
