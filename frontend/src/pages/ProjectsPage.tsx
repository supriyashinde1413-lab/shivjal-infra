import { MapPin } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import facadeStudyImg from '@/assets/visuals/optimized/facade-twilight-study-full.jpg'
import { PageHero, PageShell } from '@/components/layout'
import { InteractiveTiltCard, ScrollReveal } from '@/components/motion'
import { MasterplanViewer } from '@/components/projects/MasterplanViewer'
import {
  ArchitecturalCard,
  ArchitecturalFrame,
  Badge,
  Container,
  LinkButton,
  Section,
  SectionHeading,
} from '@/components/ui'
import {
  ALL_DISPLAY_PROJECTS,
  PROJECT_FILTER_CATEGORIES,
  VERIFIED_PROJECTS,
  type ProjectFilterCategory,
} from '@/data'
import { usePrefersReducedMotion } from '@/hooks'

/** Interactive Our Projects portfolio page with filters, 3D tilt cards, and 3D masterplan viewer. */
export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilterCategory>('All')
  const reducedMotion = usePrefersReducedMotion()

  const filteredProjects =
    selectedCategory === 'All'
      ? ALL_DISPLAY_PROJECTS
      : ALL_DISPLAY_PROJECTS.filter((project) => project.category === selectedCategory)

  const hasVerifiedProjects = VERIFIED_PROJECTS.length > 0

  return (
    <PageShell overlayHero>
      {/* 1. Cinematic Projects Hero */}
      <PageHero
        eyebrow="Our Projects"
        title="Architectural Portfolio & Masterplans"
        subtitle="Explore Shivjal Infra developments through curated imagery, verified specifications, and interactive 3D masterplan studies."
        backgroundImage={facadeStudyImg}
        backgroundAlt="Twilight architectural facade concept study"
        imageCaption="Architectural Concept Study"
        actions={
          <>
            <LinkButton to="/properties" variant="primary" size="lg" showArrow>
              Explore Properties
            </LinkButton>
            <LinkButton to="/contact" variant="outline" size="lg">
              Enquire Now
            </LinkButton>
          </>
        }
      />

      {/* 2. Interactive Filter & Project Grid */}
      <Section id="project-portfolio" surface="ivory" spacing="spacious" ambient>
        <Container>
          <div className="si-section-header-row">
            <SectionHeading
              eyebrow="Project Directory"
              title={hasVerifiedProjects ? 'Curated Developments' : 'Portfolio Showcase Directory'}
              subtitle="Filter developments by category and open any showcase card for gallery views, specifications, and interactive 3D exploration."
            />

            <div className="si-filter-pills" role="tablist" aria-label="Filter Projects by Category">
              {PROJECT_FILTER_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={['si-filter-pill', isSelected ? 'si-filter-pill--active' : '']
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          {!hasVerifiedProjects && (
            <div className="si-verified-notice" style={{ marginTop: '1.75rem' }}>
              <Badge tone="navy">Authentic Portfolio Standard</Badge>
              <span>
                No unverified project names, locations, amenities, approvals, or construction
                statuses are invented. Cards below demonstrate the live portfolio &amp; detail
                architecture awaiting verified SHIVJAL INFRA project records.
              </span>
            </div>
          )}

          <motion.div
            layout={!reducedMotion}
            className="si-grid si-grid--3"
            style={{ marginTop: 'clamp(2rem, 3.5vw, 2.75rem)' }}
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                  style={{ display: 'flex' }}
                >
                  <InteractiveTiltCard className="si-tilt-card-wrap">
                    <ArchitecturalCard flush interactive={false} className="si-portfolio-card">
                      <ArchitecturalFrame
                        src={project.image}
                        alt={project.imageAlt ?? project.name}
                        ratio="4-3"
                        zoomOnHover
                        captionLeft={project.isVerified ? project.name : 'Concept Visual Study'}
                        captionRight={project.category}
                        placeholderLabel={project.placeholderLabel}
                        placeholderTitle={project.placeholderTitle}
                      />

                      <div className="si-card__body si-portfolio-card__body">
                        <div className="si-project-card__meta">
                          <Badge tone="navy">{project.category}</Badge>
                          <Badge tone="ivory">{project.verifiedStatus ?? project.statusDisplay}</Badge>
                        </div>

                        <h2 className="font-display si-portfolio-card__title">{project.name}</h2>

                        <p className="si-portfolio-card__location">
                          <MapPin size={14} color="#8A6C3A" aria-hidden="true" />
                          <span>{project.location}</span>
                        </p>

                        <p className="si-portfolio-card__desc">{project.description}</p>

                        <div className="si-portfolio-card__footer">
                          <LinkButton
                            to={`/projects/${project.slug}`}
                            variant="navy"
                            size="sm"
                            showArrow
                          >
                            View Project
                          </LinkButton>
                        </div>
                      </div>
                    </ArchitecturalCard>
                  </InteractiveTiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </Container>
      </Section>

      {/* 3. Interactive 3D Masterplan & Architectural Aerial Study */}
      <Section id="masterplan-3d" surface="deep-navy" spacing="spacious" ambient>
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow="Interactive 3D Visualization"
              title="3D Architectural Massing & Aerial Masterplan"
              subtitle="Orbit the architectural scale model, switch between 3D massing and aerial viewpoints, toggle Dusk or Daylight lighting, and inspect key spatial zones."
            />
          </ScrollReveal>

          <div style={{ marginTop: 'clamp(2rem, 3.5vw, 2.75rem)' }}>
            <MasterplanViewer isVerifiedProject={hasVerifiedProjects} />
          </div>
        </Container>
      </Section>

      {/* 4. Private Desk CTA */}
      <Section id="projects-cta" surface="navy" spacing="spacious" ambient gridOverlay>
        <Container narrow>
          <ScrollReveal>
            <div className="si-final-cta">
              <SectionHeading
                align="center"
                eyebrow="Project Advisory"
                title="SCHEDULE A PRIVATE PROJECT BRIEFING."
                subtitle="Speak directly with the Shivjal Infra desk for verified project availability, site coordinates, and guided walkthroughs."
              />
              <div className="si-final-cta__actions">
                <LinkButton to="/contact" variant="primary" size="lg" showArrow>
                  Enquire Now
                </LinkButton>
                <LinkButton to="/properties" variant="outline" size="lg">
                  Browse Properties
                </LinkButton>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </Section>
    </PageShell>
  )
}
