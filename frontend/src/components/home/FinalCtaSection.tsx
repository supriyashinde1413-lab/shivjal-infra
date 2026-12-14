import { ScrollReveal } from '@/components/motion'
import { Container, LinkButton, Section, SectionHeading } from '@/components/ui'
import { COMPANY_INFO } from '@/data'

/** Section 8: Final Homepage Call to Action band. */
export function FinalCtaSection() {
  return (
    <Section id="final-cta" surface="navy" spacing="spacious" ambient gridOverlay>
      <Container narrow>
        <ScrollReveal>
          <div className="si-final-cta">
            <SectionHeading
              align="center"
              eyebrow="Begin Your Journey"
              title={COMPANY_INFO.ctaHeading}
              subtitle={COMPANY_INFO.ctaSubtitle}
            />

            <div className="si-final-cta__actions">
              <LinkButton to="/projects" variant="primary" size="lg" showArrow>
                Explore Our Projects
              </LinkButton>
              <LinkButton to="/contact" variant="outline" size="lg">
                Enquire Now
              </LinkButton>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  )
}
