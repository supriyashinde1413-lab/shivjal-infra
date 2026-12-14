import pavilionTwilightImg from '@/assets/visuals/optimized/pavilion-twilight-study-full.jpg'
import { ParallaxImageFrame, ScrollReveal } from '@/components/motion'
import { Container, LinkButton, Section, SectionHeading } from '@/components/ui'

/** Section 6: Full-width cinematic architectural visual showcase with GSAP scroll parallax. */
export function ArchitecturalExperienceSection() {
  return (
    <Section id="architectural-experience" surface="navy" spacing="spacious" ambient>
      <Container>
        <ScrollReveal>
          <div className="si-section-header-row" style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)' }}>
            <SectionHeading
              eyebrow="Architectural Visual Experience"
              title="Light, Water & Quiet Proportion"
              subtitle="Designed around serene spatial transitions—where twilight reflections, warm stone textures, and clean structural lines define everyday living."
            />
            <LinkButton to="/gallery" variant="outline" showArrow>
              Explore Gallery
            </LinkButton>
          </div>
        </ScrollReveal>

        <ParallaxImageFrame
          src={pavilionTwilightImg}
          alt="Contemporary architectural pavilion with warm travertine walls and twilight reflecting pool"
          ratio="21-9"
          captionLeft="Architectural Concept Study · Dusk Elevation"
          captionRight="Shivjal Infra Visual Language"
          parallaxAmount={14}
        />
      </Container>
    </Section>
  )
}
