import { Reveal, SectionHeading } from './primitives'

const stats = [
  {
    value: '72%',
    chip: 'of leaders',
    title: 'Leaders call AI literacy essential',
    body: 'Nearly 3 in 4 business leaders now rank AI literacy as an essential competency for all employees, alongside core data skills.',
    source: 'Microsoft & LinkedIn Work Trend Index',
  },
  {
    value: '3 in 5',
    chip: 'feel unprepared',
    title: 'Most people aren’t ready',
    body: 'Employees have tried generative AI once or twice but struggle with structured prompts, catching false claims, or protecting confidential data.',
    source: 'Salesforce Global Workforce Survey',
  },
  {
    value: '35%',
    chip: 'get real training',
    title: 'Companies rarely teach it',
    body: 'Only 1 in 3 companies provide real AI training. Most workers are left to guess and figure it out on their own, with no guidance.',
    source: 'IBM Institute for Business Value',
  },
  {
    value: '2x',
    chip: 'trained teams get results',
    title: 'Verified training pays off',
    body: 'Teams with verified AI training get double the results from their tools, working faster with far fewer mistakes.',
    source: 'Harvard Business School / BCG AI Study',
  },
]

export function RealitySection() {
  return (
    <section id="reality" className="relative scroll-mt-24 overflow-hidden bg-ink py-20 text-ink-foreground md:py-28">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <SectionHeading
          inverted
          eyebrow="The workplace reality"
          title="The workplace AI gap."
          description="Almost every company wants to use AI today, but very few workers have been taught how to use it safely and effectively. Here is what is happening right now."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-ink-foreground/10 bg-ink-foreground/5 p-6">
                <p className="font-heading text-4xl font-bold leading-none text-cyan md:text-5xl">{s.value}</p>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-ink-foreground/60">{s.chip}</p>
                <p className="mt-4 font-heading text-sm font-bold">{s.title}</p>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-foreground/70">{s.body}</p>
                <p className="mt-4 text-[10px] leading-relaxed text-ink-foreground/40">Source: {s.source}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
