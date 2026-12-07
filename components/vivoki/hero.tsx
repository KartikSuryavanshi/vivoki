'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { ArrowRight, PlayCircle } from 'lucide-react'
import { HeroStage, stages } from './hero-stage'
import { HeroSatellites } from './hero-satellites'

export function Hero() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const stageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80])
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.94])

  useEffect(() => {
    if (paused || reduce) return
    const t = setInterval(() => setActive((a) => (a + 1) % stages.length), 4200)
    return () => clearInterval(t)
  }, [paused, reduce])

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pb-16 pt-32 md:pb-28 md:pt-40">
      <div
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-muted-foreground shadow-sm"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          The workforce capability platform
        </motion.span>

        <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl">
          <span className="sr-only">Assess skills, practice real work, and learn what&apos;s next — in one platform.</span>
          <span aria-hidden="true" className="flex flex-wrap justify-center gap-x-4">
            {stages.map((s, i) => (
              <motion.button
                key={s.verb}
                type="button"
                tabIndex={-1}
                onClick={() => {
                  setActive(i)
                  setPaused(true)
                }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative cursor-pointer"
              >
                <span className={active === i ? 'text-primary transition-colors duration-500' : 'text-ink transition-colors duration-500'}>
                  {s.verb}.
                </span>
                {active === i && (
                  <motion.span
                    layoutId="verb-underline"
                    className="absolute inset-x-0 -bottom-1 h-1.5 rounded-full bg-cyan md:h-2"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </span>
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-2 block text-3xl text-muted-foreground sm:text-5xl md:text-6xl"
          >
            One platform for real capability.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          Vivoki measures what people know, watches how they perform in realistic workplace sandboxes, and closes every gap
          with an AI tutor and personalized learning paths.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#cta"
            className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
          >
            Book a live demo
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#assess"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 font-semibold text-ink transition-colors hover:border-primary/40"
          >
            <PlayCircle className="size-4 text-primary" />
            Take the free assessment
          </a>
        </motion.div>

        <div className="mt-10 flex items-center gap-1 rounded-xl border border-border bg-card p-1 shadow-sm" role="tablist" aria-label="Platform preview">
          {stages.map((s, i) => (
            <button
              key={s.verb}
              type="button"
              role="tab"
              aria-selected={active === i}
              onClick={() => {
                setActive(i)
                setPaused(true)
              }}
              className="relative rounded-lg px-4 py-2 text-sm font-semibold"
            >
              {active === i && (
                <motion.span layoutId="stage-pill" className="absolute inset-0 rounded-lg bg-ink" transition={{ type: 'spring', stiffness: 350, damping: 32 }} />
              )}
              <span className={active === i ? 'relative z-10 text-ink-foreground' : 'relative z-10 text-muted-foreground'}>{s.tab}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.div
        style={{ y: stageY, scale: stageScale }}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto mt-8 max-w-6xl px-3 md:px-5"
      >
        <HeroSatellites active={active} />
        <div className="relative mx-auto max-w-4xl">
          <HeroStage index={active} />
        </div>
      </motion.div>
    </section>
  )
}
