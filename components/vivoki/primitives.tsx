'use client'

import { motion, useInView, animate } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function AppWindow({
  title,
  children,
  className,
  bodyClassName,
  dark = false,
}: {
  title: string
  children: ReactNode
  className?: string
  bodyClassName?: string
  dark?: boolean
}) {
  return (
    <div
      className={cn(
        'flex flex-col overflow-hidden rounded-2xl border shadow-[0_30px_80px_-30px_rgba(17,0,69,0.35)]',
        dark ? 'border-ink-foreground/10 bg-ink text-ink-foreground' : 'border-border bg-card',
        className,
      )}
    >
      <div
        className={cn(
          'flex items-center gap-3 border-b px-4 py-2.5',
          dark ? 'border-ink-foreground/10 bg-ink-foreground/5' : 'border-border bg-muted/60',
        )}
      >
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
        </div>
        <span
          className={cn(
            'min-w-0 truncate rounded-md px-2.5 py-0.5 font-mono text-[11px]',
            dark ? 'bg-ink-foreground/10 text-ink-foreground/70' : 'bg-card text-muted-foreground',
          )}
        >
          {title}
        </span>
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  )
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-tint px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-primary',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  inverted = false,
}: {
  eyebrow: string
  title: ReactNode
  description: string
  align?: 'left' | 'center'
  inverted?: boolean
}) {
  return (
    <Reveal className={cn('flex max-w-2xl flex-col gap-4', align === 'center' && 'mx-auto items-center text-center')}>
      <Eyebrow className={inverted ? 'border-ink-foreground/15 bg-ink-foreground/10 text-cyan' : undefined}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          'text-balance text-3xl font-bold tracking-tight md:text-5xl',
          inverted ? 'text-ink-foreground' : 'text-ink',
        )}
      >
        {title}
      </h2>
      <p className={cn('text-pretty text-base leading-relaxed md:text-lg', inverted ? 'text-ink-foreground/70' : 'text-muted-foreground')}>
        {description}
      </p>
    </Reveal>
  )
}

export function CountUp({ to, duration = 1.6, className }: { to: number; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration, ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to, duration])
  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  )
}

export function ScoreRing({
  value,
  size = 120,
  stroke = 10,
  label,
  inverted = false,
}: {
  value: number
  size?: number
  stroke?: number
  label?: string
  inverted?: boolean
}) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} fill="none" className={inverted ? 'stroke-ink-foreground/10' : 'stroke-tint'} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          className="stroke-primary"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          whileInView={{ strokeDashoffset: c * (1 - value / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute flex flex-col items-center leading-none">
        <span className={cn('font-heading font-bold', inverted ? 'text-ink-foreground' : 'text-ink')} style={{ fontSize: size * 0.28 }}>
          <CountUp to={value} />
        </span>
        {label && <span className={cn('mt-1 text-[10px] font-semibold uppercase tracking-wider', inverted ? 'text-ink-foreground/60' : 'text-muted-foreground')}>{label}</span>}
      </div>
    </div>
  )
}

export function Bar({ value, className, delay = 0 }: { value: number; className?: string; delay?: number }) {
  return (
    <div className={cn('h-2 w-full overflow-hidden rounded-full bg-tint', className)}>
      <motion.div
        className="h-full rounded-full bg-primary"
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}
