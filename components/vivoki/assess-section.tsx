import { CheckCircle2, Clock, ShieldCheck, Sparkles } from 'lucide-react'
import { AppWindow, Bar, Reveal, ScoreRing, SectionHeading } from './primitives'

const domains = [
  { name: 'AI Foundations', value: 82, note: 'How AI works & its limits' },
  { name: 'Functional AI', value: 76, note: 'Daily workplace tasks & prompts' },
  { name: 'Compliance & Ethics', value: 74, note: 'Copyright, bias & fair use rules' },
  { name: 'Security & Risk', value: 80, note: 'Protecting company data & privacy' },
]

const rubric = [
  { k: 'Practical steps', v: 9 },
  { k: 'Safety checks', v: 8 },
  { k: 'Accuracy', v: 9 },
  { k: 'Clarity', v: 7 },
]

export function AssessSection() {
  return (
    <section id="assess" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="01 · Assess"
            title="Know exactly where every person stands."
            description="Role-based, AI-scored assessments measure knowledge, applied skill and readiness — not just right answers."
          />
          <Reveal delay={0.1}>
            <ul className="flex flex-col gap-3">
              {[
                'Spoken and written answers scored on 8 parameters',
                'Answer keys reviewed by domain professionals',
                'Proctoring flags tab switches and paste attempts',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-ink">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <AppWindow title="app.vivoki.ai/reports/sarah-jenkins" bodyClassName="grid gap-4 p-4 md:grid-cols-[220px_1fr] md:p-6">
            <div className="flex flex-col items-center gap-3 rounded-2xl bg-ink p-5 text-center text-ink-foreground">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-foreground/60">Readiness index</p>
              <ScoreRing value={78} size={136} stroke={11} label="of 100" inverted />
              <span className="rounded-full bg-cyan/20 px-3 py-1 text-xs font-bold text-cyan">Proficient</span>
              <p className="text-xs text-ink-foreground/70">Top 22% of cohort</p>
              <div className="mt-1 flex w-full items-center justify-between border-t border-ink-foreground/10 pt-3 text-[11px] text-ink-foreground/60">
                <span className="flex items-center gap-1">
                  <Clock className="size-3" /> 41 min
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="size-3" /> 0 flags
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-border p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-heading text-sm font-bold text-ink">Competency breakdown</p>
                  <span className="text-[11px] font-semibold text-muted-foreground">4 domains</span>
                </div>
                <div className="flex flex-col gap-3">
                  {domains.map((d, i) => (
                    <div key={d.name}>
                      <div className="mb-1 flex items-baseline justify-between gap-2">
                        <p className="text-xs font-semibold text-ink">
                          {d.name} <span className="font-normal text-muted-foreground">· {d.note}</span>
                        </p>
                        <span className="font-heading text-sm font-bold text-ink">{d.value}%</span>
                      </div>
                      <Bar value={d.value} delay={0.1 * i} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-border p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Sparkles className="size-4 text-primary" />
                  <p className="font-heading text-sm font-bold text-ink">Evaluation preview · Q14</p>
                </div>
                <p className="rounded-lg bg-muted p-2.5 text-xs italic leading-relaxed text-muted-foreground">
                  &ldquo;I tell the AI to only use facts from the document, remove customer names and emails before uploading,
                  then verify every number myself.&rdquo;
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {rubric.map((r) => (
                    <div key={r.k} className="rounded-lg bg-tint px-2.5 py-2">
                      <p className="text-[10px] font-semibold text-muted-foreground">{r.k}</p>
                      <p className="font-heading text-sm font-bold text-ink">
                        {r.v}
                        <span className="text-[10px] text-muted-foreground">/10</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AppWindow>
        </Reveal>
      </div>
    </section>
  )
}
