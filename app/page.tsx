import { SiteHeader } from '@/components/vivoki/site-header'
import { Hero } from '@/components/vivoki/hero'
import { AssessSection } from '@/components/vivoki/assess-section'
import { PracticeSection } from '@/components/vivoki/practice-section'
import { LearnSection } from '@/components/vivoki/learn-section'
import { EvaluateSection } from '@/components/vivoki/evaluate-section'
import { FinalCta, SiteFooter } from '@/components/vivoki/final-cta'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <AssessSection />
        <PracticeSection />
        <LearnSection />
        <EvaluateSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
