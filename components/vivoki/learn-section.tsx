'use client'

import { motion } from 'motion/react'
import { BookOpen, Check, Lock, Mic, PlayCircle, Sparkles } from 'lucide-react'
import { AppWindow, Reveal, SectionHeading } from './primitives'
import { cn } from '@/lib/utils'

const modules = [
  { title: 'Prompting with constraints', type: 'Story lesson', mins: 10, state: 'done' },
  { title: 'Spotting hallucinated numbers', type: 'Micro-simulation', mins: 15, state: 'done' },
  { title: 'Handling customer PII safely', type: 'Story lesson', mins: 12, state: 'active', progress: 60 },
  { title: 'Data audit sandbox', type: 'Sandbox', mins: 20, state: 'locked' },
  { title: 'Security & Risk re-check', type: 'Assessment', mins: 15, state: 'locked' },
]

const chat = [
  { who: 'tutor', text: 'Maya pasted a client spreadsheet into a public chatbot. What went wrong?' },
  { who: 'me', text: 'She shared personal data with a tool that may retain it.' },
  { who: 'tutor', text: 'Right. What should she have done first? Try answering out loud.' },
]

export function LearnSection() {
  return (
    <section id="learn" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <SectionHeading
          align="center"
          eyebrow="03 · Learn & improve"
          title="Every gap becomes a personal learning path."
          description="An AI tutor coaches by voice or text, while adaptive curriculum targets exactly what the assessment uncovered."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <AppWindow title="app.vivoki.ai/learn/security-and-risk" bodyClassName="p-4 md:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-primary">Learning path · Assigned from gap</p>
                  <p className="font-heading text-xl font-bold text-ink">Security & Risk → Advanced</p>
                </div>
                <div className="text-right">
                  <p className="font-heading text-2xl font-bold text-ink">
                    2<span className="text-sm text-muted-foreground">/5</span>
                  </p>
                  <p className="text-[11px] text-muted-foreground">modules complete</p>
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
              <ul className="mt-5 flex flex-col gap-2">
                {modules.map((m, i) => (
                  <motion.li
                    key={m.title}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className={cn(
                      'flex items-center gap-3 rounded-xl border p-3',
                      m.state === 'active' ? 'border-primary bg-tint/60' : 'border-border',
                    )}
                  >
                    <span
                      className={cn(
                        'grid size-9 shrink-0 place-items-center rounded-lg',
                        m.state === 'done' && 'bg-primary text-primary-foreground',
                        m.state === 'active' && 'bg-ink text-cyan',
                        m.state === 'locked' && 'bg-muted text-muted-foreground',
                      )}
                    >
                      {m.state === 'done' ? <Check className="size-4" /> : m.state === 'active' ? <PlayCircle className="size-4" /> : <Lock className="size-4" />}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className={cn('truncate text-sm font-semibold', m.state === 'locked' ? 'text-muted-foreground' : 'text-ink')}>{m.title}</p>
                      <p className="text-[11px] text-muted-foreground">
                        {m.type} · {m.mins} min
                      </p>
                      {m.progress && (
                        <div className="mt-1.5 h-1 rounded-full bg-card">
                          <motion.div
                            className="h-full rounded-full bg-primary"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${m.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.4 }}
                          />
                        </div>
                      )}
                    </div>
                  </motion.li>
                ))}
              </ul>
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
                  <p className="truncate text-[11px] text-ink-foreground/60">Lesson 3 · Handling customer PII</p>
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
                  <BookOpen className="size-3.5 text-cyan" /> Related: Grievance & data policy, §3
                </motion.div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-ink-foreground/10 bg-ink-foreground/5 p-2.5">
                <span className="grid size-9 place-items-center rounded-full bg-cyan text-ink">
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
