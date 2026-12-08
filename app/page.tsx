import { SiteHeader } from '@/components/vivoki/site-header'
import { Hero } from '@/components/vivoki/hero'
import { NeedSection } from '@/components/vivoki/need-section'
import { RealitySection } from '@/components/vivoki/reality-section'
import { AssessSection } from '@/components/vivoki/assess-section'
import { PracticeSection } from '@/components/vivoki/practice-section'
import { LearnSection } from '@/components/vivoki/learn-section'
import { EvaluateSection } from '@/components/vivoki/evaluate-section'
import { PillarsSection } from '@/components/vivoki/pillars-section'
import { TeamsSection } from '@/components/vivoki/teams-section'
import { PricingSection } from '@/components/vivoki/pricing-section'
import { FaqSection } from '@/components/vivoki/faq-section'
import { FinalCta, SiteFooter } from '@/components/vivoki/final-cta'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <NeedSection />
        <RealitySection />
        <AssessSection />
        <PracticeSection />
        <LearnSection />
        <EvaluateSection />
        <PillarsSection />
        <TeamsSection />
        <PricingSection />
        <FaqSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
