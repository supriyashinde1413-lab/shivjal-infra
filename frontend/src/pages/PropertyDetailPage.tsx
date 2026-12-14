import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  ShieldCheck,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { PageHero, PageShell } from '@/components/layout'
import { ScrollReveal } from '@/components/motion'
import { PropertyEnquiryForm } from '@/components/properties'
import {
  ArchitecturalCard,
  Badge,
  Container,
  Divider,
  LinkButton,
  Section,
  SectionHeading,
} from '@/components/ui'
import { getPropertyBySlug } from '@/data'
import { usePrefersReducedMotion } from '@/hooks'

/** Elegant individual property detail page with large image gallery, specs, map, price, availability & enquiry form. */
export function PropertyDetailPage() {
  const { slug = '' } = useParams()
  const property = getPropertyBySlug(slug)
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const reducedMotion = usePrefersReducedMotion()

  if (!property) {
    return (
      <PageShell>
        <Section surface="navy" spacing="spacious" ambient gridOverlay>
          <Container narrow>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <Badge tone="gold">Listing Unavailable</Badge>
              </div>
              <SectionHeading
                as="h1"
                eyebrow="SHIVJAL INFRA"
                title="Property Record Not Found"
                subtitle="The requested property listing could not be located. Return to Properties to explore all available entries."
              />
              <div>
                <LinkButton to="/properties" variant="primary" showArrow>
                  Back to Properties
                </LinkButton>
              </div>
            </div>
          </Container>
        </Section>
      </PageShell>
    )
  }

  const galleryCount = property.gallery.length
  const safeIndex = galleryCount > 0 ? activePhotoIndex % galleryCount : 0
  const activePhoto = property.gallery[safeIndex]

  const handlePrevPhoto = () => {
    if (galleryCount <= 1) return
    setActivePhotoIndex((prev) => (prev - 1 + galleryCount) % galleryCount)
  }

  const handleNextPhoto = () => {
    if (galleryCount <= 1) return
    setActivePhotoIndex((prev) => (prev + 1) % galleryCount)
  }

  return (
    <PageShell overlayHero>
      {/* 1. Property Hero */}
      <PageHero
        eyebrow={`${property.category} · ${property.availabilityDisplay}`}
        title={property.name}
        subtitle={property.shortDescription}
        backgroundImage={property.image}
        backgroundAlt={property.imageAlt}
        imageCaption={property.isVerified ? property.locationDisplay : 'Sample Placeholder · Concept Visual'}
        actions={
          <>
            <a href="#property-enquiry" className="si-btn si-btn--primary si-btn--lg">
              Enquire Now
            </a>
            <LinkButton to="/properties" variant="outline" size="lg" icon={<ArrowLeft size={15} />}>
              All Properties
            </LinkButton>
          </>
        }
      />

      {/* 2. Large Image Gallery & Key Commercial Facts */}
      <Section id="property-gallery" surface="ivory" spacing="spacious" ambient>
        <Container>
          {!property.isVerified && (
            <div className="si-verified-notice" style={{ marginBottom: '2rem' }}>
              <Badge tone="navy">Sample Placeholder Listing</Badge>
              <span>
                This property detail view demonstrates the live gallery, specification, map, and
                enquiry experience. No prices, availability, or specifications have been fabricated.
              </span>
            </div>
          )}

          {/* Large Architectural Gallery */}
          <div className="si-property-gallery">
            <div className="si-property-gallery__stage">
              <AnimatePresence mode="wait">
                {activePhoto && (
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    className="si-property-gallery__img"
                    initial={reducedMotion ? false : { opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0.01 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                  />
                )}
              </AnimatePresence>

              <div className="si-frame__overlay" aria-hidden="true" />

              {galleryCount > 1 && (
                <div className="si-property-gallery__nav">
                  <button
                    type="button"
                    className="si-property-gallery__arrow"
                    aria-label="Previous gallery image"
                    onClick={handlePrevPhoto}
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="si-property-gallery__arrow"
                    aria-label="Next gallery image"
                    onClick={handleNextPhoto}
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}

              {activePhoto && (
                <div className="si-property-gallery__caption">
                  <span>{activePhoto.caption}</span>
                  <span className="tabular-nums">
                    {String(safeIndex + 1).padStart(2, '0')} / {String(galleryCount).padStart(2, '0')}
                  </span>
                </div>
              )}
            </div>

            {galleryCount > 1 && (
              <div className="si-property-gallery__thumbs" role="group" aria-label="Property Gallery Thumbnails">
                {property.gallery.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    aria-label={`View image ${idx + 1}: ${photo.caption}`}
                    aria-pressed={idx === safeIndex}
                    className={[
                      'si-property-gallery__thumb',
                      idx === safeIndex ? 'si-property-gallery__thumb--active' : '',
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

          {/* Key Price, Availability, Location & Category Strip */}
          <div className="si-property-summary-strip">
            <div className="si-property-summary-strip__item">
              <span>Price</span>
              <strong>{property.priceDisplay}</strong>
            </div>
            <div className="si-property-summary-strip__item">
              <span>Availability</span>
              <strong>{property.availabilityDisplay}</strong>
            </div>
            <div className="si-property-summary-strip__item">
              <span>Location</span>
              <strong>{property.locationDisplay}</strong>
            </div>
            <div className="si-property-summary-strip__item">
              <span>Size &amp; Category</span>
              <strong>
                {property.category} · {property.sizeAndSpecsSummary}
              </strong>
            </div>
          </div>

          {/* Property Overview & Highlights */}
          <div className="si-property-overview-grid">
            <ScrollReveal>
              <div className="si-home-split__copy">
                <SectionHeading
                  eyebrow="Property Overview"
                  title={property.name}
                  subtitle={property.overview}
                />
                <div className="si-home-actions">
                  <a href="#property-enquiry" className="si-btn si-btn--navy si-btn--lg">
                    Request Pricing &amp; Visit
                  </a>
                  <LinkButton to="/contact" variant="outline" size="lg">
                    Contact Advisory Desk
                  </LinkButton>
                </div>
              </div>
            </ScrollReveal>

            <ArchitecturalCard interactive={false}>
              <Badge tone="navy">Discovery Highlights</Badge>
              <h2
                className="font-display"
                style={{ fontSize: '1.6rem', marginTop: '0.9rem', color: 'var(--color-midnight-navy)' }}
              >
                Prepared Listing Highlights
              </h2>
              <ul className="si-catalog-card__list" style={{ marginTop: '1rem', borderTop: 0 }}>
                {property.highlights.map((highlight) => (
                  <li key={highlight} className="si-catalog-card__point">
                    <CheckCircle2 size={15} color="#8A6C3A" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </ArchitecturalCard>
          </div>
        </Container>
      </Section>

      {/* 3. Specifications & Location Map */}
      <Section id="property-specs-map" surface="beige" spacing="default">
        <Container>
          <div className="si-grid si-grid--2" style={{ alignItems: 'start' }}>
            <ArchitecturalCard interactive={false}>
              <Badge tone="navy">Specifications</Badge>
              <h2
                className="font-display"
                style={{ fontSize: '1.75rem', marginTop: '0.9rem', color: 'var(--color-midnight-navy)' }}
              >
                Property Specifications
              </h2>

              <dl className="si-spec-list">
                {property.specifications.map((spec) => (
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
                <span>{property.approvalsNote}</span>
              </div>
            </ArchitecturalCard>

            <ArchitecturalCard interactive={false}>
              <Badge tone="navy">Site Connectivity</Badge>
              <h2
                className="font-display"
                style={{ fontSize: '1.75rem', marginTop: '0.9rem', color: 'var(--color-midnight-navy)' }}
              >
                Location Map
              </h2>

              <p
                style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--charcoal-muted)',
                  marginTop: '0.65rem',
                }}
              >
                {property.locationDisplay}
              </p>

              <Divider className="si-detail-divider" />

              {property.mapEmbedUrl ? (
                <div className="si-property-map-frame">
                  <iframe
                    src={property.mapEmbedUrl}
                    title={`${property.name} Location Map`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ) : (
                <div className="si-property-map-placeholder" role="region" aria-label="Location Map Slot">
                  <div className="si-property-map-placeholder__pin" aria-hidden="true">
                    <MapPin size={22} color="var(--color-champagne-gold)" />
                  </div>
                  <strong className="font-display">{property.locationDisplay}</strong>
                  <span>{property.mapCoordinatesLabel}</span>
                  <small>
                    Interactive map coordinates will activate automatically once verified site
                    location details are published.
                  </small>
                </div>
              )}

              {property.mapExternalUrl && (
                <div style={{ marginTop: '1rem' }}>
                  <a
                    href={property.mapExternalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="si-btn si-btn--outline si-btn--sm"
                  >
                    Open in Maps
                  </a>
                </div>
              )}
            </ArchitecturalCard>
          </div>
        </Container>
      </Section>

      {/* 4. Dedicated Property Enquiry Form */}
      <Section id="property-enquiry" surface="deep-navy" spacing="spacious" ambient gridOverlay>
        <Container>
          <div className="si-property-enquiry-split">
            <div className="si-home-split__copy">
              <Compass size={26} color="var(--color-champagne-gold)" aria-hidden="true" />
              <SectionHeading
                eyebrow="Direct Advisory Enquiry"
                title="REQUEST OFFICIAL DETAILS & SITE VISIT"
                subtitle={`Submit an enquiry specifically for ${property.name} to receive verified pricing, availability updates, and a private consultation.`}
              />

              <div className="si-property-enquiry-meta">
                <div>
                  <span>Price</span>
                  <strong>{property.priceDisplay}</strong>
                </div>
                <div>
                  <span>Availability</span>
                  <strong>{property.availabilityDisplay}</strong>
                </div>
              </div>
            </div>

            <ArchitecturalCard interactive={false} className="si-property-enquiry-card">
              <PropertyEnquiryForm property={property} />
            </ArchitecturalCard>
          </div>
        </Container>
      </Section>
    </PageShell>
  )
}
