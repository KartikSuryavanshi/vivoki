'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Award, Mic, TrendingUp, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

function Float({
  children,
  className,
  delay,
  highlight,
}: {
  children: React.ReactNode
  className: string
  delay: number
  highlight: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
      transition={{
        opacity: { delay, duration: 0.6 },
        scale: { delay, duration: 0.6 },
        y: { delay: delay + 0.6, duration: 6, repeat: Infinity, ease: 'easeInOut' },
      }}
      className={cn(
        'absolute z-10 hidden w-56 rounded-2xl border bg-card p-3.5 text-left shadow-[0_20px_60px_-20px_rgba(17,0,69,0.35)] transition-all duration-500 lg:block',
        highlight ? 'border-primary ring-4 ring-primary/10' : 'border-border',
        className,
      )}
    >
      {children}
    </motion.div>
  )
}

export function HeroSatellites({ active }: { active: number }) {
  return (
    <div aria-hidden="true">
      <Float className="left-0 top-10 xl:-left-4" delay={1.1} highlight={active === 0}>
        <div className="relative overflow-hidden rounded-xl">
          <Image src="/images/candidate.png" alt="" width={224} height={128} className="h-24 w-full object-cover" />
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2 py-0.5 text-[10px] font-semibold text-ink-foreground backdrop-blur">
            <span className="size-1.5 animate-pulse rounded-full bg-cyan" /> AI Interview · Live
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-lg bg-tint text-primary">
            <Mic className="size-3.5" />
          </span>
          <div className="flex h-6 flex-1 items-center gap-0.5">
            {Array.from({ length: 22 }).map((_, i) => (
              <motion.span
                key={i}
                className="w-1 rounded-full bg-primary/70"
                animate={{ height: [4, 6 + ((i * 7) % 16), 4] }}
                transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.05 }}
              />
            ))}
          </div>
        </div>
      </Float>

      <Float className="right-0 top-4 xl:-right-4" delay={1.25} highlight={active === 2}>
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Skill growth</p>
          <TrendingUp className="size-4 text-primary" />
        </div>
        <p className="mt-1 font-heading text-2xl font-bold text-ink">
          +18 <span className="text-sm font-semibold text-muted-foreground">pts in 3 wks</span>
        </p>
        <div className="mt-2 flex h-12 items-end gap-1.5">
          {[30, 38, 34, 46, 52, 61, 70, 78].map((h, i) => (
            <motion.span
              key={i}
              className={cn('flex-1 rounded-t-sm', i === 7 ? 'bg-primary' : 'bg-tint')}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 1.4 + i * 0.06, duration: 0.6 }}
            />
          ))}
        </div>
      </Float>

      <Float className="bottom-16 left-4 xl:left-0" delay={1.4} highlight={active === 1}>
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-lg bg-ink text-cyan">
            <Zap className="size-3.5" />
          </span>
          <p className="text-xs font-bold text-ink">Competency signal</p>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Escalated the complaint <span className="font-semibold text-ink">before</span> approving leave — strong prioritization.
        </p>
      </Float>

      <Float className="-bottom-4 right-6 xl:right-2" delay={1.55} highlight={false}>
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Award className="size-5" />
          </span>
          <div>
            <p className="text-xs font-bold text-ink">Readiness report</p>
            <p className="text-[11px] text-muted-foreground">Verified · Proficient · 78/100</p>
          </div>
        </div>
      </Float>
    </div>
  )
}
