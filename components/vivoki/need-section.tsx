import { Brain, GraduationCap, LineChart } from 'lucide-react'
import { Reveal, SectionHeading } from './primitives'

const needs = [
  {
    no: '01',
    icon: Brain,
    title: 'Knowledge ≠ Capability',
    body: 'Knowing AI concepts or terminology does not mean someone can apply them in real-world situations.',
    kicker: 'Understanding is the first step. Application is what matters.',
  },
  {
    no: '02',
    icon: GraduationCap,
    title: 'Training ≠ Competency',
    body: 'Completing a course shows exposure, but it does not demonstrate real capability or judgment.',
    kicker: 'Completion shows effort. Assessment shows capability.',
  },
  {
    no: '03',
    icon: LineChart,
    title: 'Score ≠ Insight',
    body: 'A single score does not explain what someone can do, where they are strong, or what to improve.',
    kicker: 'A number tells you where you are. Insight shows where to go.',
  },
]

export function NeedSection() {
  return (
    <section id="need" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <SectionHeading
          eyebrow="The need"
          title={
            <>
              AI is everywhere.
              <br className="hidden sm:block" /> Real capability is still unclear.
            </>
          }
          description="People use AI tools more than ever — but usage alone doesn't show whether they truly understand them, can apply them effectively, and use them responsibly."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {needs.map((n, i) => (
            <Reveal key={n.title} delay={i * 0.08}>
              <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-tint text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <n.icon className="size-5" />
                  </span>
                  <span className="font-heading text-sm font-bold text-border">{n.no}</span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-ink">{n.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{n.body}</p>
                <p className="mt-4 border-t border-border pt-4 text-xs font-semibold leading-relaxed text-ink/80">{n.kicker}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
