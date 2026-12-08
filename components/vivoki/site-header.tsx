'use client'

import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { Logo } from './logo'
import { cn } from '@/lib/utils'

const links = [
  { href: '#need', label: 'Why Vivoki' },
  { href: '#assess', label: 'Assess' },
  { href: '#practice', label: 'Practice' },
  { href: '#learn', label: 'Learn' },
  { href: '#evaluate', label: 'Evaluate' },
  { href: '#teams', label: 'Teams' },
  { href: '#pricing', label: 'Pricing' },
]

export function SiteHeader() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 12))

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300',
          scrolled || open ? 'border border-border bg-card/85 shadow-lg shadow-ink/5 backdrop-blur-xl' : 'border border-transparent',
        )}
      >
        <a href="#top" aria-label="Vivoki home">
          <Logo />
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-tint hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <a href="#cta" className="hidden rounded-lg px-3.5 py-2 text-sm font-semibold text-ink hover:bg-tint xl:inline-flex">
            Sign in
          </a>
          <a
            href="#cta"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/30 transition-transform hover:-translate-y-0.5"
          >
            Book a demo
          </a>
        </div>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg text-ink lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </motion.div>
      {open && (
        <nav
          aria-label="Mobile"
          className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-2xl border border-border bg-card p-3 shadow-lg lg:hidden"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 font-medium text-ink hover:bg-tint">
              {l.label}
            </a>
          ))}
          <a href="#cta" onClick={() => setOpen(false)} className="mt-1 rounded-lg bg-primary px-3 py-2.5 text-center font-semibold text-primary-foreground">
            Book a demo
          </a>
        </nav>
      )}
    </header>
  )
}
