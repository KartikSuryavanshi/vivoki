import { Check } from 'lucide-react'
import { Reveal, SectionHeading } from './primitives'
import { cn } from '@/lib/utils'

const plans = [
  {
    name: 'Free',
    tagline: 'Try the diagnostic assessment and see your baseline score.',
    price: '$0',
    unit: '/ month',
    features: [
      'Diagnostic workplace assessment',
      'Overall AI readiness score',
      'Feedback for each prior assessment question',
      'Role scenarios & interactive sandboxes',
      'Direct curriculum certificate downloads',
    ],
    cta: 'Start free baseline',
    href: '#cta',
    highlight: false,
  },
  {
    name: 'Individual Track',
    tagline: 'Complete access for your chosen track (SDE, Finance, HR, Sales, Marketing, Cybersecurity).',
    price: '$9',
    unit: '/ candidate',
    note: 'Students & universities: $3',
    features: [
      'Question-by-question feedback from your prior assessment',
      'Full access to workplace scenarios & sandboxes for your track',
      'Direct certificate downloads for your curriculum',
      'AI voice tutor with daily practice streaks',
      'Verified certificate with a shareable verify link',
    ],
    cta: 'Unlock your track',
    href: '#cta',
    highlight: true,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <SectionHeading
          align="center"
          eyebrow="Pricing"
          title="Simple, transparent pricing."
          description="Start free with your diagnostic readiness score, unlock your full role track for $9 per candidate, or deploy corporate packs at $7 per candidate."
        />

        <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  'relative flex h-full flex-col rounded-2xl border p-6',
                  p.highlight ? 'border-primary bg-card shadow-xl shadow-primary/10 ring-1 ring-primary/20' : 'border-border bg-card',
                )}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                    Most popular
                  </span>
                )}
                <p className="font-heading text-lg font-bold text-ink">{p.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.tagline}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-heading text-4xl font-bold text-ink">{p.price}</span>
                  <span className="text-sm text-muted-foreground">{p.unit}</span>
                </div>
                {p.note && <p className="mt-1 text-[11px] font-semibold text-primary">{p.note}</p>}
                <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span className="leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={p.href}
                  className={cn(
                    'mt-6 inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5',
                    p.highlight
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                      : 'border border-border bg-background text-ink hover:border-primary/40',
                  )}
                >
                  {p.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto -mt-4 max-w-2xl text-center text-xs text-muted-foreground">
          Organizations: benchmark cohorts and deploy role packs at <span className="font-semibold text-ink">$7 per candidate</span>. No
          credit card required · NDA compliant · LMS &amp; SSO ready.
        </p>
      </div>
    </section>
  )
}
