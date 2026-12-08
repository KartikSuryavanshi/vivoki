import { Brain, Scale, ShieldCheck, Workflow } from 'lucide-react'
import { Reveal, SectionHeading } from './primitives'

const pillars = [
  {
    icon: Brain,
    tag: 'Verified · Grounded',
    title: 'Foundational AI',
    body: 'Master core AI concepts, how models work, and when AI is making a smart guess versus quoting exact facts.',
    value: 82,
  },
  {
    icon: Workflow,
    tag: 'Automated Synthesis',
    title: 'Functional AI',
    body: 'Use AI for everyday work — write clear prompts, summarize long documents, and run multi-step office workflows.',
    value: 76,
  },
  {
    icon: Scale,
    tag: 'Fair use · Parity',
    title: 'Compliance & Ethics',
    body: 'Navigate copyright and fair-use boundaries, and avoid demographic or linguistic bias when using AI at work.',
    value: 74,
  },
  {
    icon: ShieldCheck,
    tag: 'Perimeter active',
    title: 'Security & Risk',
    body: 'Protect confidential company data, prevent leaks, and spot unsafe or harmful prompts before they cause damage.',
    value: 80,
  },
]

export function PillarsSection() {
  return (
    <section id="pillars" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <SectionHeading
          align="center"
          eyebrow="Strategic capability pillars"
          title="Build real AI capability across your team."
          description="Vivoki's diagnostic framework evaluates and builds practical skills across the four essential domains of everyday AI readiness."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-ink text-cyan">
                  <p.icon className="size-5" />
                </span>
                <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-primary">{p.tag}</p>
                <h3 className="mt-2 font-heading text-base font-bold text-ink">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                <div className="mt-4">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className="text-muted-foreground">Cohort readiness</span>
                    <span className="font-heading text-ink">{p.value}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-tint">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${p.value}%` }} />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
