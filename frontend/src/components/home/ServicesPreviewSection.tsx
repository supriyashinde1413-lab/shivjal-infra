import { Building2, Compass, HardHat, Home } from 'lucide-react'
import { motion } from 'framer-motion'
import travertineCraftImg from '@/assets/visuals/optimized/travertine-craft-study-full.jpg'
import { ParallaxImageFrame, ScrollReveal } from '@/components/motion'
import {
  ArchitecturalCard,
  Badge,
  Container,
  LinkButton,
  Section,
  SectionHeading,
} from '@/components/ui'
import { HOME_SERVICES_PREVIEW, type ServiceIconKey } from '@/data'
import { usePrefersReducedMotion } from '@/hooks'
import { ServiceElevationVisual } from './ServiceElevationVisual'

const SERVICE_ICONS: Record<ServiceIconKey, typeof Home> = {
  residential: Home,
  commercial: Building2,
  infrastructure: HardHat,
  advisory: Compass,
}

/** Section 4: Interactive service pillars paired with bespoke interior craftsmanship visual. */
export function ServicesPreviewSection() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <Section id="services-preview" surface="beige" spacing="spacious">
      <Container>
        <div className="si-services-layout">
          <div className="si-services-layout__lead">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Our Services"
                title="Integrated Real Estate & Architectural Execution"
                subtitle="From initial master planning and structural engineering to guided client handover, every discipline operates under one unified standard."
              />

              <div style={{ marginTop: '2rem' }}>
                <ParallaxImageFrame
                  src={travertineCraftImg}
                  alt="Warm ivory travertine staircase with brushed champagne-gold handrail detail"
                  ratio="4-3"
                  captionLeft="Craft & Finishes Study"
                  captionRight="Travertine · Gold · Shadow"
                  parallaxAmount={10}
                />
              </div>

              <div style={{ marginTop: '1.75rem' }}>
                <LinkButton to="/services" variant="navy" showArrow>
                  Explore Our Services
                </LinkButton>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal staggerSelector=".si-service-card-item">
            <div className="si-grid si-grid--2">
              {HOME_SERVICES_PREVIEW.map((service) => {
                const Icon = SERVICE_ICONS[service.icon]
                return (
                  <motion.div
                    key={service.id}
                    className="si-service-card-item"
                    whileHover={reducedMotion ? undefined : { y: -4 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ArchitecturalCard interactive={false} className="si-service-card">
                      <ServiceElevationVisual variant={service.icon} label={service.title} />
                      <div className="si-service-card__top">
                        <span className="si-service-card__icon" aria-hidden="true">
                          <Icon size={20} />
                        </span>
                        <Badge tone="ivory">{service.tag}</Badge>
                      </div>
                      <h3 className="font-display si-service-card__title">{service.title}</h3>
                      <p className="si-service-card__summary">{service.summary}</p>
                    </ArchitecturalCard>
                  </motion.div>
                )
              })}
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </Section>
  )
}
