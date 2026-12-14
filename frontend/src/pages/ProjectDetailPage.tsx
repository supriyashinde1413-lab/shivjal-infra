import { ArrowLeft, CheckCircle2, Compass, MapPin, ShieldCheck } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { PageHero, PageShell } from '@/components/layout'
import { ScrollReveal } from '@/components/motion'
import { MasterplanViewer } from '@/components/projects/MasterplanViewer'
import {
  ArchitecturalCard,
  Badge,
  Container,
  Divider,
  LinkButton,
  Section,
  SectionHeading,
} from '@/components/ui'
import { getProjectBySlug } from '@/data'
import { usePrefersReducedMotion } from '@/hooks'

/** Detailed individual project experience with gallery, 3D viewer, specs, amenities & location slot. */
export function ProjectDetailPage() {
  const { slug = '' } = useParams()
  const project = getProjectBySlug(slug)
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const reducedMotion = usePrefersReducedMotion()

  if (!project) {
    return (
      <PageShell>
        <Section surface="navy" spacing="spacious" ambient gridOverlay>
          <Container narrow>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <Badge tone="gold">Project Not Found</Badge>
              <SectionHeading
                as="h1"
                eyebrow="SHIVJAL INFRA"
                title="Project Record Unavailable"
                subtitle="The requested project showcase could not be found. Return to Our Projects to browse available entries."
              />
              <div>
                <LinkButton to="/projects" variant="primary" showArrow>
                  Back to Our Projects
                </LinkButton>
              </div>
            </div>
          </Container>
        </Section>
      </PageShell>
    )
  }

  const activePhoto = project.gallery[activePhotoIndex] ?? project.gallery[0]

  return (
    <PageShell overlayHero>
      {/* 1. Project Hero */}
      <PageHero
        eyebrow={`${project.category} · ${project.verifiedStatus ?? project.statusDisplay}`}
        title={project.name}
        subtitle={project.description}
        backgroundImage={project.image}
        backgroundAlt={project.imageAlt ?? project.name}
        imageCaption={project.isVerified ? project.location : 'Concept Visual Study'}
        actions={
          <>
            <LinkButton
              to={`/contact?project=${encodeURIComponent(project.name)}`}
              variant="primary"
              size="lg"
              showArrow
            >
              Enquire About Project
            </LinkButton>
            <LinkButton to="/projects" variant="outline" size="lg" icon={<ArrowLeft size={15} />}>
              All Projects
            </LinkButton>
          </>
        }
      />

      {/* 2. Overview & Interactive Photo Gallery */}
      <Section id="project-overview" surface="ivory" spacing="spacious" ambient>
        <Container>
          {!project.isVerified && (
            <div className="si-verified-notice" style={{ marginBottom: '2.25rem' }}>
              <Badge tone="navy">Awaiting Verified Project Data</Badge>
              <span>
                This detail view is structured for authentic SHIVJAL INFRA project records. No
                locations, approvals, amenities, or construction statuses have been fabricated.
              </span>
            </div>
          )}

          <div className="si-home-split" style={{ alignItems: 'start' }}>
            <ScrollReveal>
              <div className="si-home-split__copy">
                <SectionHeading
                  eyebrow="Project Overview"
                  title={project.name}
                  subtitle={project.overview}
                />

                <div className="si-project-meta-strip">
                  <div>
                    <span>Location</span>
                    <strong>{project.location}</strong>
                  </div>
                  <div>
                    <span>Category</span>
                    <strong>{project.category}</strong>
                  </div>
                  <div>
                    <span>Status</span>
                    <strong>{project.verifiedStatus ?? project.statusDisplay}</strong>
                  </div>
                </div>

                <Divider />

                <LinkButton
                  to={`/contact?project=${encodeURIComponent(project.name)}`}
                  variant="navy"
                  size="lg"
                  showArrow
                >
                  Request Official Brochure &amp; Briefing
                </LinkButton>
              </div>
            </ScrollReveal>

            {/* Interactive Photo Gallery */}
            <div className="si-detail-gallery">
              <div className="si-frame si-frame--4-3">
                <AnimatePresence mode="wait">
                  {activePhoto && (
                    <motion.img
                      key={activePhoto.id}
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      className="si-frame__img"
                      initial={reducedMotion ? false : { opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
                      transition={{ duration: reducedMotion ? 0.01 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </AnimatePresence>

                {activePhoto && (
                  <div className="si-frame__overlay">
                    <div className="si-frame__caption">
                      <span>{activePhoto.caption}</span>
                      <span className="tabular-nums">
                        0{activePhotoIndex + 1} / 0{project.gallery.length}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {project.gallery.length > 1 && (
                <div className="si-detail-gallery__thumbs" role="group" aria-label="Gallery Photos">
                  {project.gallery.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      className={[
                        'si-detail-gallery__thumb',
                        idx === activePhotoIndex ? 'si-detail-gallery__thumb--active' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      onClick={() => setActivePhotoIndex(idx)}
                    >
                      <img src={photo.src} alt={photo.alt} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Specifications, Approvals & Facilities */}
      <Section id="project-specs" surface="beige" spacing="default">
        <Container>
          <div className="si-grid si-grid--2" style={{ alignItems: 'start' }}>
            <ArchitecturalCard interactive={false}>
              <Badge tone="navy">Specifications</Badge>
              <h2
                className="font-display"
                style={{ fontSize: '1.75rem', marginTop: '0.9rem', color: 'var(--color-midnight-navy)' }}
              >
                Technical &amp; Regulatory Sheet
              </h2>

              <dl className="si-spec-list">
                {project.specifications.map((spec) => (
                  <div key={spec.label} className="si-spec-list__row">
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  marginTop: '1.25rem',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--charcoal-muted)',
                }}
              >
                <ShieldCheck size={15} color="#8A6C3A" aria-hidden="true" />
                <span>{project.approvalsNote}</span>
              </div>
            </ArchitecturalCard>

            <ArchitecturalCard interactive={false}>
              <Badge tone="navy">Available Facilities &amp; Location</Badge>
              <h2
                className="font-display"
                style={{ fontSize: '1.75rem', marginTop: '0.9rem', color: 'var(--color-midnight-navy)' }}
              >
                Amenities &amp; Site Map
              </h2>

              {project.amenities.length > 0 ? (
                <ul className="si-catalog-card__list" style={{ marginTop: '1.1rem', borderTop: 0 }}>
                  {project.amenities.map((amenity) => (
                    <li key={amenity} className="si-catalog-card__point">
                      <CheckCircle2 size={15} color="#8A6C3A" aria-hidden="true" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-muted)', marginTop: '1rem' }}>
                  Verified amenities and lifestyle facilities will be listed here once confirmed for
                  this development.
                </p>
              )}

              <Divider className="si-detail-divider" />

              {project.mapEmbedUrl ? (
                <iframe
                  src={project.mapEmbedUrl}
                  title={`${project.name} Location Map`}
                  style={{ width: '100%', height: '220px', border: 0, borderRadius: '4px' }}
                  loading="lazy"
                />
              ) : (
                <div className="si-location-slot">
                  <MapPin size={18} color="var(--color-champagne-gold)" aria-hidden="true" />
                  <div>
                    <strong>{project.location}</strong>
                    <span>{project.coordinatesLabel}</span>
                  </div>
                </div>
              )}
            </ArchitecturalCard>
          </div>
        </Container>
      </Section>

      {/* 4. Interactive 3D Building & Masterplan Preview */}
      <Section id="project-3d-view" surface="deep-navy" spacing="spacious" ambient>
        <Container>
          <SectionHeading
            eyebrow="Interactive 3D Preview"
            title="3D Building Massing & Masterplan View"
            subtitle="Explore architectural proportions from perspective, aerial, and courtyard viewpoints."
          />

          <div style={{ marginTop: 'clamp(2rem, 3.5vw, 2.75rem)' }}>
            <MasterplanViewer
              categoryFocus={project.category}
              isVerifiedProject={project.isVerified}
            />
          </div>
        </Container>
      </Section>

      {/* 5. Project Enquiry CTA */}
      <Section id="project-detail-cta" surface="navy" spacing="spacious" ambient gridOverlay>
        <Container narrow>
          <div className="si-final-cta">
            <Compass size={26} color="var(--color-champagne-gold)" aria-hidden="true" />
            <SectionHeading
              align="center"
              eyebrow="Private Consultation"
              title="INTERESTED IN THIS DEVELOPMENT?"
              subtitle="Connect with our advisory team for verified availability, site visits, and documentation support."
            />
            <div className="si-final-cta__actions">
              <LinkButton
                to={`/contact?project=${encodeURIComponent(project.name)}`}
                variant="primary"
                size="lg"
                showArrow
              >
                Enquire Now
              </LinkButton>
              <LinkButton to="/projects" variant="outline" size="lg">
                Explore Other Projects
              </LinkButton>
            </div>
          </div>
        </Container>
      </Section>
    </PageShell>
  )
}
