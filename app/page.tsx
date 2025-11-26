import { HeroSection } from "@/components/hero-section"
import { ReassuranceSection } from "@/components/reassurance-section"
import { ClientStoriesSection } from "@/components/client-stories-section"
import { StressReliefSection } from "@/components/stress-relief-section"
import { TwoPathsSection } from "@/components/two-paths-section"
import { TransparentPricingSection } from "@/components/transparent-pricing-section"
import { TimelineSection } from "@/components/timeline-section"
import { BeforeAfterSection } from "@/components/before-after-section"
import { GallerySection } from "@/components/gallery-section"
import { FinalQuoteSection } from "@/components/final-quote-section"
import { StickyBottomCTA } from "@/components/sticky-bottom-cta"
import { AmbientParticles } from "@/components/ambient-particles"
import { Navbar } from "@/components/navbar"

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <AmbientParticles />
      <HeroSection />
      <ReassuranceSection />
      <ClientStoriesSection />
      <StressReliefSection />
      <TwoPathsSection />
      <TransparentPricingSection />
      <TimelineSection />
      <BeforeAfterSection />
      <GallerySection />
      <FinalQuoteSection />
      <StickyBottomCTA />
    </main>
  )
}
