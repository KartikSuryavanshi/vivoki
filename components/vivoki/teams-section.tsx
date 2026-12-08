import { GraduationCap, Plug, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { Reveal, SectionHeading } from './primitives'

const features = [
  {
    icon: Users,
    title: 'Cohort capability',
    body: 'Benchmark whole teams with 4-domain scoring. Spot cross-functional strengths and high-risk blind spots at a glance.',
  },
  {
    icon: Sparkles,
    title: 'Precision learning',
    body: 'Role-tailored micro-simulations target identified gaps directly — real adoption without generic training fatigue.',
  },
  {
    icon: ShieldCheck,
    title: 'Governance & guardrails',
    body: 'Train teams to catch confidential data exposure, hallucinated metrics, and compliance pitfalls before output ships.',
  },
  {
    icon: Plug,
    title: 'LMS & SSO deployment',
    body: 'Seamless LTI 1.3 and gradebook passback across Canvas, Moodle, Google Classroom and enterprise identity providers.',
  },
]

const departments = [
  { name: 'Engineering', value: 71 },
  { name: 'Finance', value: 68 },
  { name: 'People Ops', value: 74 },
  { name: 'Sales', value: 62 },
]

export function TeamsSection() {
  return (
    <section id="teams" className="relative scroll-mt-24 overflow-hidden bg-ink py-20 text-ink-foreground md:py-28">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_bottom,black,transparent_75%)]" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-5">
        <SectionHeading
          inverted
          eyebrow="For teams & organizations"
          title="Assess and build AI-ready teams."
          description="Turn uncertain AI adoption into verified workforce capability. Benchmark practical judgment across calibrated scenarios, reveal departmental gaps, and deliver targeted upskilling."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-ink-foreground/10 bg-ink-foreground/5 p-5">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary/15 text-cyan">
                    <f.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-sm font-bold">{f.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-foreground/70">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <div className="flex h-full flex-col rounded-2xl border border-ink-foreground/10 bg-ink-foreground/5 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-cyan">Cohort capability</p>
                  <p className="font-heading text-sm font-bold">Q4 · 240 learners</p>
                </div>
                <span className="rounded-full bg-ink-foreground/10 px-2.5 py-1 text-[10px] font-semibold text-ink-foreground/70">Live</span>
              </div>

              <div className="my-5 flex items-baseline gap-1">
                <span className="font-heading text-5xl font-bold text-ink-foreground">71</span>
                <span className="text-sm text-ink-foreground/50">/ 100 avg readiness</span>
              </div>

              <div className="flex flex-col gap-3.5">
                {departments.map((d) => (
                  <div key={d.name}>
                    <div className="mb-1 flex items-center justify-between text-[11px]">
                      <span className="text-ink-foreground/70">{d.name}</span>
                      <span className="font-heading font-bold text-ink-foreground">{d.value}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-ink-foreground/10">
                      <div className="h-full rounded-full bg-cyan" style={{ width: `${d.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-5">
                <div className="flex items-center gap-2 rounded-xl bg-primary/15 p-3 text-[11px] leading-relaxed text-ink-foreground/80">
                  <Sparkles className="size-4 shrink-0 text-cyan" />
                  Finance flagged as the priority cohort — 2-week remediation auto-assigned.
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-ink-foreground/10 bg-ink-foreground/5 p-5 md:flex-row">
            <div className="flex flex-wrap items-center gap-2 text-xs text-ink-foreground/60">
              <GraduationCap className="size-4 text-cyan" />
              <span className="font-semibold text-ink-foreground">Supported platforms:</span>
              {['Moodle', 'Google Classroom', 'Canvas'].map((p) => (
                <span key={p} className="rounded-full border border-ink-foreground/15 px-2.5 py-1 font-semibold text-ink-foreground/80">
                  {p}
                </span>
              ))}
            </div>
            <a
              href="#cta"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:-translate-y-0.5"
            >
              Request a team demo
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
