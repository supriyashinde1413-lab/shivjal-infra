import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import travertineCraftImg from '@/assets/visuals/optimized/travertine-craft-study-full.jpg'
import { PageHero, PageShell } from '@/components/layout'
import { ScrollReveal } from '@/components/motion'
import {
  PropertyCard,
  PropertyEnquiryModal,
  PropertyFilterBar,
} from '@/components/properties'
import {
  Badge,
  Button,
  Container,
  LinkButton,
  Section,
  SectionHeading,
} from '@/components/ui'
import {
  ALL_DISPLAY_PROPERTIES,
  DEFAULT_PROPERTY_FILTERS,
  VERIFIED_PROPERTIES,
  filterProperties,
  getSupportedPropertyFilters,
  type PropertyFilterCriteria,
  type PropertyListing,
} from '@/data'
import { usePrefersReducedMotion } from '@/hooks'

/** Premium property discovery experience with data-driven filters, image zoom cards, and instant enquiry. */
export function PropertiesPage() {
  const [criteria, setCriteria] = useState<PropertyFilterCriteria>(DEFAULT_PROPERTY_FILTERS)
  const [enquiringProperty, setEnquiringProperty] = useState<PropertyListing | null>(null)
  const reducedMotion = usePrefersReducedMotion()

  const hasVerifiedProperties = VERIFIED_PROPERTIES.length > 0

  const supportedFilters = useMemo(
    () => getSupportedPropertyFilters(ALL_DISPLAY_PROPERTIES),
    [],
  )

  const filteredProperties = useMemo(
    () => filterProperties(ALL_DISPLAY_PROPERTIES, criteria),
    [criteria],
  )

  const handleReset = () => {
    setCriteria(DEFAULT_PROPERTY_FILTERS)
  }

  return (
    <PageShell overlayHero>
      {/* 1. Cinematic Properties Hero */}
      <PageHero
        eyebrow="Properties"
        title="Curated Property Discovery"
        subtitle="Explore residential sanctuaries, commercial suites, and plotted land developments designed with Shivjal Infra architectural discipline."
        backgroundImage={travertineCraftImg}
        backgroundAlt="Warm travertine staircase and champagne-gold architectural study"
        imageCaption="Architectural Material Study"
        actions={
          <>
            <a href="#property-directory" className="si-btn si-btn--primary si-btn--lg">
              Browse Listings
            </a>
            <LinkButton to="/projects" variant="outline" size="lg">
              View Our Projects
            </LinkButton>
          </>
        }
      />

      {/* 2. Property Discovery Grid & Data-Driven Filters */}
      <Section id="property-directory" surface="ivory" spacing="spacious" ambient>
        <Container>
          <SectionHeading
            eyebrow="Property Discovery"
            title={hasVerifiedProperties ? 'Available Properties' : 'Sample Property Discovery'}
            subtitle="Filter listings by category and inspect full specifications, gallery views, location maps, and enquiry options."
          />

          {!hasVerifiedProperties && (
            <div className="si-verified-notice" style={{ marginTop: '1.75rem' }}>
              <Badge tone="navy">Sample Placeholders Active</Badge>
              <span>
                No fabricated prices, availability, locations, or specifications are published.
                These clearly marked sample placeholders demonstrate the live property discovery,
                filtering, and detail experience until official SHIVJAL INFRA inventory is released.
              </span>
            </div>
          )}

          <div style={{ marginTop: '2rem' }}>
            <PropertyFilterBar
              supportedFilters={supportedFilters}
              criteria={criteria}
              totalCount={ALL_DISPLAY_PROPERTIES.length}
              filteredCount={filteredProperties.length}
              onChange={setCriteria}
              onReset={handleReset}
            />
          </div>

          {filteredProperties.length > 0 ? (
            <motion.div
              layout={!reducedMotion}
              className="si-grid si-grid--3"
              style={{ marginTop: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
            >
              <AnimatePresence mode="popLayout">
                {filteredProperties.map((property) => (
                  <motion.div
                    key={property.id}
                    layout={!reducedMotion}
                    initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: reducedMotion ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                    style={{ display: 'flex' }}
                  >
                    <PropertyCard property={property} onEnquire={setEnquiringProperty} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="si-property-empty" role="status">
              <h3 className="font-display si-property-empty__title">
                No properties match the selected filters
              </h3>
              <p className="si-property-empty__text">
                Adjust your category or filter selections, or reset all filters to view every
                available listing.
              </p>
              <Button variant="navy" size="sm" onClick={handleReset}>
                Reset All Filters
              </Button>
            </div>
          )}
        </Container>
      </Section>

      {/* 3. Private Advisory Desk CTA */}
      <Section id="properties-advisory" surface="navy" spacing="spacious" ambient gridOverlay>
        <Container narrow>
          <ScrollReveal>
            <div className="si-final-cta">
              <SectionHeading
                align="center"
                eyebrow="Private Property Desk"
                title="LOOKING FOR VERIFIED INVENTORY & PRICING?"
                subtitle="Connect directly with our advisory team for official price sheets, upcoming property releases, and guided site inspections."
              />
              <div className="si-final-cta__actions">
                <LinkButton to="/contact" variant="primary" size="lg" showArrow>
                  Request Official Inventory
                </LinkButton>
                <LinkButton to="/services" variant="outline" size="lg">
                  Explore Our Services
                </LinkButton>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </Section>

      {/* Quick Enquiry Modal from Property Cards */}
      <PropertyEnquiryModal
        property={enquiringProperty}
        onClose={() => setEnquiringProperty(null)}
      />
    </PageShell>
  )
}
