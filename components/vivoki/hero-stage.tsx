'use client'

import { AnimatePresence, motion } from 'motion/react'
import {
  BarChart3,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  FileText,
  LayoutGrid,
  Mail,
  Mic,
  Paperclip,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { LogoMark } from './logo'

export const stages = [
  { verb: 'Assess', tab: 'Assess', url: 'app.vivoki.ai/assessments/ops-analyst' },
  { verb: 'Practice', tab: 'Practice', url: 'app.vivoki.ai/sandbox/hr-workspace' },
  { verb: 'Learn', tab: 'Learn', url: 'app.vivoki.ai/learn/path' },
] as const

const nav = [
  { icon: LayoutGrid, label: 'Overview' },
  { icon: ClipboardCheck, label: 'Assessments', stage: 0 },
  { icon: Briefcase, label: 'Sandboxes', stage: 1 },
  { icon: BookOpen, label: 'Learning', stage: 2 },
  { icon: Mic, label: 'AI Interview' },
  { icon: BarChart3, label: 'Reports' },
]

export function HeroStage({ index }: { index: number }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_40px_120px_-40px_rgba(17,0,69,0.45)]">
      <div className="flex items-center gap-3 border-b border-border bg-muted/60 px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </div>
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="min-w-0 truncate rounded-md bg-card px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
          >
            {stages[index].url}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="flex min-h-[420px] md:min-h-[460px]">
        <aside className="hidden w-48 shrink-0 flex-col gap-1 border-r border-border bg-muted/40 p-3 md:flex">
          <div className="mb-3 flex items-center gap-2 px-2">
            <LogoMark className="size-6" />
            <span className="text-sm font-black text-ink">Vivoki</span>
          </div>
          {nav.map((n) => {
            const on = n.stage === index
            return (
              <div
                key={n.label}
                className={cn(
                  'relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors',
                  on ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                {on && <motion.span layoutId="side-active" className="absolute inset-0 rounded-lg bg-tint" />}
                <n.icon className="relative size-4" />
                <span className="relative">{n.label}</span>
              </div>
            )
          })}
          <div className="mt-auto rounded-xl bg-ink p-3 text-ink-foreground">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-foreground/60">Readiness</p>
            <p className="font-heading text-2xl font-bold">
              78<span className="text-xs text-ink-foreground/60">/100</span>
            </p>
            <div className="mt-1.5 h-1.5 rounded-full bg-ink-foreground/10">
              <div className="h-full w-[78%] rounded-full bg-cyan" />
            </div>
          </div>
        </aside>
        <div className="relative flex-1 overflow-hidden p-4 text-left md:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {index === 0 && <AssessView />}
              {index === 1 && <PracticeView />}
              {index === 2 && <LearnView />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function AssessView() {
  const options = [
    'Paste the data and ask the AI not to store it.',
    'Strip personal identifiers or use an approved zero-retention model.',
    'Use the tool off-peak and delete the history after.',
  ]
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">Operations Analyst · Role assessment</p>
          <p className="font-heading text-lg font-bold text-ink">Question 14 of 40</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-tint px-2.5 py-1 text-[11px] font-semibold text-primary">
          <ShieldCheck className="size-3.5" /> Proctoring active
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-tint">
        <motion.div className="h-full rounded-full bg-primary" initial={{ width: '25%' }} animate={{ width: '35%' }} transition={{ duration: 1.2 }} />
      </div>
      <p className="text-pretty text-sm font-semibold leading-relaxed text-ink md:text-base">
        A manager wants to analyze a spreadsheet of customer contacts with a public AI tool. What&apos;s the most appropriate action?
      </p>
      <div className="flex flex-col gap-2">
        {options.map((o, i) => (
          <motion.div
            key={o}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.1 }}
            className={cn(
              'flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs md:text-sm',
              i === 1 ? 'border-primary bg-tint font-semibold text-ink' : 'border-border text-muted-foreground',
            )}
          >
            {i === 1 ? <CheckCircle2 className="size-4 shrink-0 text-primary" /> : <Circle className="size-4 shrink-0 text-border" />}
            {o}
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          ['Foundations', 82],
          ['Functional', 76],
          ['Ethics', 74],
          ['Security', 80],
        ].map(([k, v], i) => (
          <div key={k} className="rounded-xl border border-border p-2.5">
            <p className="text-[10px] font-semibold text-muted-foreground">{k}</p>
            <p className="font-heading text-base font-bold text-ink">{v}%</p>
            <div className="mt-1 h-1 rounded-full bg-tint">
              <motion.div className="h-full rounded-full bg-primary" initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ delay: 0.3 + i * 0.1, duration: 0.9 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PracticeView() {
  const tasks = [
    { t: 'Review 3 flagged leave requests', done: true },
    { t: 'Reply to escalated employee complaint', done: true },
    { t: 'Update policy doc in shared drive', done: false },
  ]
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_200px]">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">Sandbox · HR Workspace</p>
            <p className="font-heading text-lg font-bold text-ink">Inbox — People Ops</p>
          </div>
          <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-[11px] font-semibold text-ink-foreground">18:42 left</span>
        </div>
        <div className="flex flex-col divide-y divide-border rounded-xl border border-border">
          {[
            ['Priya N.', 'Re: Harassment complaint — urgent', true],
            ['Payroll Bot', '3 leave requests need approval', false],
            ['Marcus T.', 'Can I share salary bands with my team?', false],
          ].map(([from, subj, hot]) => (
            <div key={from as string} className={cn('flex items-center gap-3 px-3 py-2.5', hot && 'bg-tint')}>
              <Mail className={cn('size-4 shrink-0', hot ? 'text-primary' : 'text-muted-foreground')} />
              <div className="min-w-0">
                <p className="text-xs font-bold text-ink">{from}</p>
                <p className="truncate text-xs text-muted-foreground">{subj}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-primary/40 p-3">
          <p className="text-[11px] font-semibold text-muted-foreground">Your reply to Priya</p>
          <p className="mt-1 text-xs leading-relaxed text-ink">
            Thank you for raising this, Priya. I&apos;ve logged it confidentially and scheduled a private meeting for
            <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-primary align-middle" />
          </p>
          <div className="mt-2 flex items-center gap-2 text-muted-foreground">
            <Paperclip className="size-3.5" />
            <span className="text-[11px]">grievance-policy-v4.pdf</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 rounded-xl bg-muted p-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Live tasks</p>
        {tasks.map((t, i) => (
          <motion.div
            key={t.t}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.15 }}
            className="flex items-start gap-2 rounded-lg bg-card p-2 text-xs"
          >
            {t.done ? <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" /> : <Circle className="mt-0.5 size-3.5 shrink-0 text-border" />}
            <span className={t.done ? 'text-muted-foreground line-through' : 'font-semibold text-ink'}>{t.t}</span>
          </motion.div>
        ))}
        <div className="mt-auto rounded-lg border border-dashed border-primary/40 p-2 text-[11px] leading-relaxed text-muted-foreground">
          <Sparkles className="mb-1 size-3.5 text-primary" />
          Judgment, tone and policy compliance are being captured.
        </div>
      </div>
    </div>
  )
}

function LearnView() {
  const steps = [
    { t: 'Data privacy fundamentals', s: 'Completed', state: 'done' },
    { t: 'Handling PII with AI tools', s: 'In progress · 60%', state: 'now' },
    { t: 'Sandbox: Customer data audit', s: 'Unlocks next', state: 'next' },
    { t: 'Re-assessment: Security & Risk', s: 'Week 3', state: 'next' },
  ]
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="flex flex-col gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">Personalized path</p>
          <p className="font-heading text-lg font-bold text-ink">Close your Security & Risk gap</p>
        </div>
        <ol className="relative flex flex-col gap-3 border-l-2 border-tint pl-5">
          {steps.map((s, i) => (
            <motion.li key={s.t} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.1 }} className="relative">
              <span
                className={cn(
                  'absolute -left-[27px] top-1 size-3 rounded-full border-2',
                  s.state === 'done' && 'border-primary bg-primary',
                  s.state === 'now' && 'border-primary bg-card ring-4 ring-tint',
                  s.state === 'next' && 'border-border bg-card',
                )}
              />
              <p className={cn('text-sm font-semibold', s.state === 'next' ? 'text-muted-foreground' : 'text-ink')}>{s.t}</p>
              <p className="text-[11px] text-muted-foreground">{s.s}</p>
            </motion.li>
          ))}
        </ol>
      </div>
      <div className="flex flex-col gap-2.5 rounded-xl bg-muted p-3">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-lg bg-ink text-cyan">
            <Sparkles className="size-3.5" />
          </span>
          <p className="text-xs font-bold text-ink">AI Tutor</p>
          <span className="ml-auto rounded-full bg-card px-2 py-0.5 text-[10px] font-semibold text-primary">Voice on</span>
        </div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="max-w-[90%] rounded-xl rounded-tl-sm bg-card p-2.5 text-xs leading-relaxed text-ink">
          Before uploading a customer file to any AI tool, what&apos;s the first thing you remove?
        </motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-primary p-2.5 text-xs leading-relaxed text-primary-foreground">
          Names, emails and phone numbers — anything that identifies a person.
        </motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="max-w-[90%] rounded-xl rounded-tl-sm bg-card p-2.5 text-xs leading-relaxed text-ink">
          Exactly. Now try it in the sandbox — the audit file has 2 hidden identifiers.
        </motion.p>
        <div className="mt-auto flex items-center gap-2 rounded-lg bg-card px-2.5 py-2 text-[11px] text-muted-foreground">
          <FileText className="size-3.5" /> Lesson 2 of 6
          <Users className="ml-auto size-3.5" /> 1.2k learners
        </div>
      </div>
    </div>
  )
}
