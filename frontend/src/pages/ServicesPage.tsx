import {
  Building2,
  Check,
  Compass,
  Handshake,
  HardHat,
  Home,
  Landmark,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import pavilionTwilightImg from '@/assets/visuals/optimized/pavilion-twilight-study-full.jpg'
import { ServiceElevationVisual } from '@/components/home/ServiceElevationVisual'
import { PageHero, PageShell } from '@/components/layout'
import { InteractiveTiltCard, ScrollReveal } from '@/components/motion'
import {
  ArchitecturalCard,
  Badge,
  Container,
  Divider,
  LinkButton,
  Section,
  SectionHeading,
} from '@/components/ui'
import {
  SERVICE_ENGAGEMENT_STEPS,
  SERVICES_CATALOG,
  type CatalogServiceIconKey,
  type ServiceFilterCategory,
} from '@/data'
import { usePrefersReducedMotion } from '@/hooks'

const CATALOG_ICONS: Record<CatalogServiceIconKey, typeof Home> = {
  development: Landmark,
  residential: Home,
  commercial: Building2,
  'property-dev': HardHat,
  consultation: Compass,
  assistance: Handshake,
}

const FILTER_OPTIONS: readonly { key: ServiceFilterCategory; label: string }[] = [
  { key: 'all', label: 'All Services' },
  { key: 'development-construction', label: 'Development & Construction' },
  { key: 'advisory-assistance', label: 'Consultation & Assistance' },
]

/** Complete Our Services page with interactive 3D-tilt cards and category filtering. */
export function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState<ServiceFilterCategory>('all')
  const reducedMotion = usePrefersReducedMotion()

  const visibleServices =
    activeFilter === 'all'
      ? SERVICES_CATALOG
      : SERVICES_CATALOG.filter((service) => service.category === activeFilter)

  return (
    <PageShell overlayHero>
      {/* 1. Cinematic Page Hero */}
      <PageHero
        eyebrow="Our Services"
        title="Integrated Real Estate & Architectural Delivery"
        subtitle="Thoughtful planning, disciplined construction, and transparent property guidance—structured to serve homeowners, businesses, and landowners."
        backgroundImage={pavilionTwilightImg}
        backgroundAlt="Contemporary architectural pavilion twilight study"
        imageCaption="Architectural Concept Study"
        actions={
          <>
            <LinkButton to="/contact" variant="primary" size="lg" showArrow>
              Request Consultation
            </LinkButton>
            <LinkButton to="/projects" variant="outline" size="lg">
              View Projects
            </LinkButton>
          </>
        }
      />

      {/* 2. Interactive Services Catalog */}
      <Section id="services-catalog" surface="ivory" spacing="spacious" ambient>
        <Container>
          <div className="si-section-header-row">
            <SectionHeading
              eyebrow="Capabilities Matrix"
              title="Core Real Estate & Property Services"
              subtitle="Filter our core disciplines below or hover each card to inspect architectural deliverables."
            />

            <div className="si-filter-pills" role="tablist" aria-label="Filter Services">
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option.key
                return (
                  <button
                    key={option.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={['si-filter-pill', isSelected ? 'si-filter-pill--active' : '']
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => setActiveFilter(option.key)}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="si-verified-notice" style={{ marginTop: '1.75rem' }}>
            <Badge tone="navy">Service Scope Note</Badge>
            <span>
              Core real estate and construction disciplines listed below reflect standard capabilities;
              final active service lines can be customized directly with SHIVJAL INFRA.
            </span>
          </div>

          <motion.div
            layout={!reducedMotion}
            className="si-grid si-grid--3"
            style={{ marginTop: 'clamp(2rem, 3.5vw, 2.75rem)' }}
          >
            <AnimatePresence mode="popLayout">
              {visibleServices.map((service) => {
                const Icon = CATALOG_ICONS[service.icon]
                return (
                  <motion.div
                    key={service.id}
                    layout={!reducedMotion}
                    initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: reducedMotion ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'flex' }}
                  >
                    <InteractiveTiltCard className="si-tilt-card-wrap">
                      <ArchitecturalCard interactive={false} className="si-catalog-card">
                        <ServiceElevationVisual
                          variant={service.visualVariant}
                          label={service.title}
                        />

                        <div className="si-service-card__top">
                          <span className="si-service-card__icon" aria-hidden="true">
                            <Icon size={20} />
                          </span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span
                              className="tabular-nums"
                              style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '1.1rem',
                                color: '#8A6C3A',
                                fontWeight: 600,
                              }}
                            >
                              {service.number}
                            </span>
                            <Badge tone="ivory">{service.categoryLabel}</Badge>
                          </div>
                        </div>

                        <div>
                          <h2 className="font-display si-catalog-card__title">{service.title}</h2>
                          <p className="si-catalog-card__tagline">{service.tagline}</p>
                        </div>

                        <p className="si-catalog-card__desc">{service.description}</p>

                        <ul className="si-catalog-card__list">
                          {service.focusPoints.map((point) => (
                            <li key={point} className="si-catalog-card__point">
                              <Check size={14} color="#8A6C3A" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="si-catalog-card__footer">
                          <LinkButton to="/contact" variant="ghost" size="sm" showArrow>
                            Enquire About This Service
                          </LinkButton>
                        </div>
                      </ArchitecturalCard>
                    </InteractiveTiltCard>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </motion.div>
        </Container>
      </Section>

      {/* 3. How We Engage */}
      <Section id="service-engagement" surface="deep-navy" spacing="spacious" ambient>
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow="Client Engagement"
              title="Structured Guidance at Every Step"
              subtitle="A clear, transparent engagement sequence ensuring expectations, specifications, and timelines stay aligned."
            />
          </ScrollReveal>

          <ScrollReveal staggerSelector=".si-engagement-card">
            <div
              className="si-grid si-grid--3"
              style={{ marginTop: 'clamp(2.25rem, 4vw, 3rem)' }}
            >
              {SERVICE_ENGAGEMENT_STEPS.map((item) => (
                <div key={item.step} className="si-engagement-card">
                  <ArchitecturalCard className="si-pillar-card">
                    <span className="si-pillar-card__num tabular-nums">{item.step}</span>
                    <h3 className="font-display" style={{ fontSize: '1.5rem' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ivory-muted)', flex: 1 }}>
                      {item.detail}
                    </p>
                    <Divider tone="gold" />
                    <span className="si-pillar-card__tag">Shivjal Client Desk</span>
                  </ArchitecturalCard>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </Container>
      </Section>

      {/* 4. Final Services CTA */}
      <Section id="services-cta" surface="navy" spacing="spacious" ambient gridOverlay>
        <Container narrow>
          <ScrollReveal>
            <div className="si-final-cta">
              <SectionHeading
                align="center"
                eyebrow="Private Advisory"
                title="LET'S DISCUSS YOUR PROPERTY GOALS."
                subtitle="Reach out to our advisory desk to explore residential, commercial, or consultation support with Shivjal Infra."
              />
              <div className="si-final-cta__actions">
                <LinkButton to="/contact" variant="primary" size="lg" showArrow>
                  Enquire Now
                </LinkButton>
                <LinkButton to="/about" variant="outline" size="lg">
                  About Shivjal Infra
                </LinkButton>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </Section>
    </PageShell>
  )
}
