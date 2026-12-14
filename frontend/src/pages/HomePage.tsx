import { CinematicHero } from '@/components/hero'
import {
  ArchitecturalExperienceSection,
  CompanyIntroSection,
  FeaturedProjectsSection,
  FinalCtaSection,
  ServicesPreviewSection,
  TestimonialsPreviewSection,
  WhyChooseSection,
} from '@/components/home'
import { PageShell } from '@/components/layout'

/** Complete SHIVJAL INFRA Homepage preserving the 3D Hero and all seven editorial sections. */
export function HomePage() {
  return (
    <PageShell overlayHero>
      <CinematicHero scrollTargetId="company-introduction" />
      <CompanyIntroSection />
      <FeaturedProjectsSection />
      <ServicesPreviewSection />
      <WhyChooseSection />
      <ArchitecturalExperienceSection />
      <TestimonialsPreviewSection />
      <FinalCtaSection />
    </PageShell>
  )
}
