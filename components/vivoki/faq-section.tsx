'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { SectionHeading } from './primitives'
import { cn } from '@/lib/utils'

const faqs = [
  {
    q: 'Is it free?',
    a: 'Yes. The 40-question assessment, your diagnostic domain score breakdown, and your verified digital certificate are free for individual learners. For institutions and enterprise teams needing cohort analytics, role benchmarking and LMS integration, dedicated team packages are available.',
  },
  {
    q: 'How long does it take?',
    a: 'The core diagnostic is 40 questions and takes about 45 minutes. You can speak or type your answers, and your progress is auto-saved so you can pick up where you left off.',
  },
  {
    q: 'How is it scored?',
    a: 'Multiple-choice answers are checked against an answer key reviewed by a professional. Spoken and written answers are scored by AI against an answer guide across 8 parameters. You receive a score out of 100 across four domains.',
  },
  {
    q: 'How is cheating prevented?',
    a: 'The test blocks copy and paste and flags unusual activity such as tab switches, helping keep scores fair and trustworthy without invasive monitoring.',
  },
  {
    q: 'What do I get after completing the assessment?',
    a: 'A readiness score, a four-domain capability breakdown, tailored learning recommendations, an AI voice tutor, and a verified certificate with a shareable verification link.',
  },
]

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-24 bg-tint/50 py-20 md:py-28">
      <div className="mx-auto flex max-w-3xl flex-col gap-10 px-5">
        <SectionHeading
          align="center"
          eyebrow="FAQ"
          title="Frequently asked questions."
          description="Everything you need to know about the test, evaluation standards, scoring integrity and credentials."
        />

        <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className={cn('text-sm font-semibold transition-colors', isOpen ? 'text-primary' : 'text-ink')}>{item.q}</span>
                  <ChevronDown className={cn('size-4 shrink-0 text-muted-foreground transition-transform', isOpen && 'rotate-180 text-primary')} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Have another question? <a href="#cta" className="font-semibold text-primary hover:underline">Get in touch</a> and our team will help.
        </p>
      </div>
    </section>
  )
}
