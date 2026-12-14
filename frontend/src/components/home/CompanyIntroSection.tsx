import facadeStudyImg from '@/assets/visuals/optimized/facade-twilight-study-full.jpg'
import { ParallaxImageFrame, ScrollReveal } from '@/components/motion'
import { Badge, Container, Divider, LinkButton, Section, SectionHeading } from '@/components/ui'
import { COMPANY_INFO } from '@/data'

/** Section 2: Company Introduction with verified ethos copy and parallax architectural study. */
export function CompanyIntroSection() {
  const description = COMPANY_INFO.introVerifiedOverview ?? COMPANY_INFO.introEditorialNote

  return (
    <Section id="company-introduction" surface="ivory" spacing="spacious" ambient>
      <Container>
        <div className="si-home-split">
          <ScrollReveal>
            <div className="si-home-split__copy">
              <SectionHeading
                eyebrow="About Shivjal Infra"
                title={COMPANY_INFO.introHeading}
                subtitle={description}
              />

              {!COMPANY_INFO.introVerifiedOverview && (
                <div className="si-verified-notice">
                  <Badge tone="navy">Verified Profile Slot</Badge>
                  <span>
                    Official company heritage, registration, and leadership profile will appear here
                    once verified details are supplied.
                  </span>
                </div>
              )}

              <Divider />

              <div className="si-home-actions">
                <LinkButton to="/about" variant="navy" size="lg" showArrow>
                  Discover Our Vision
                </LinkButton>
                <LinkButton to="/services" variant="ghost" size="lg" showArrow>
                  View Capabilities
                </LinkButton>
              </div>
            </div>
          </ScrollReveal>

          <ParallaxImageFrame
            src={facadeStudyImg}
            alt="Architectural limestone and champagne-gold fin facade study at twilight"
            ratio="4-3"
            captionLeft="Material & Elevation Study"
            captionRight="Limestone · Gold · Navy Glass"
            parallaxAmount={12}
          />
        </div>
      </Container>
    </Section>
  )
}
