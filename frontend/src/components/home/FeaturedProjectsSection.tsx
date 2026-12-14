import { MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/motion'
import {
  ArchitecturalCard,
  ArchitecturalFrame,
  Badge,
  Container,
  LinkButton,
  Section,
  SectionHeading,
} from '@/components/ui'
import { FEATURED_PROJECTS } from '@/data'
import { usePrefersReducedMotion } from '@/hooks'

/** Section 3: Featured Projects grid showing authentic project metadata only. */
export function FeaturedProjectsSection() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <Section id="featured-projects" surface="navy" spacing="spacious" ambient gridOverlay>
      <Container>
        <div className="si-section-header-row">
          <SectionHeading
            eyebrow="Curated Portfolio"
            title="Featured Developments"
            subtitle="Signature residential and commercial landmarks curated for architectural integrity, spatial comfort, and enduring value."
          />
          <LinkButton to="/projects" variant="outline" showArrow>
            View All Projects
          </LinkButton>
        </div>

        <ScrollReveal staggerSelector=".si-project-card-item">
          <div className="si-grid si-grid--3" style={{ marginTop: 'clamp(2.25rem, 4vw, 3.25rem)' }}>
            {FEATURED_PROJECTS.map((project) => (
              <motion.div
                key={project.id}
                className="si-project-card-item"
                whileHover={reducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ArchitecturalCard flush interactive={false} className="si-project-card">
                  <ArchitecturalFrame
                    src={project.image}
                    alt={project.imageAlt ?? project.name}
                    ratio="4-3"
                    placeholderLabel={project.placeholderLabel}
                    placeholderTitle={project.placeholderTitle}
                  />

                  <div className="si-card__body si-project-card__body">
                    <div className="si-project-card__meta">
                      <Badge tone="gold">{project.category}</Badge>
                      {project.verifiedStatus && (
                        <Badge tone="navy">{project.verifiedStatus}</Badge>
                      )}
                    </div>

                    <h3 className="font-display si-project-card__title">{project.name}</h3>

                    <p className="si-project-card__location">
                      <MapPin size={14} color="var(--color-champagne-gold)" aria-hidden="true" />
                      <span>{project.location}</span>
                    </p>

                    <div className="si-project-card__footer">
                      <LinkButton to={`/projects/${project.slug}`} variant="ghost" size="sm" showArrow>
                        Explore Project
                      </LinkButton>
                    </div>
                  </div>
                </ArchitecturalCard>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  )
}
