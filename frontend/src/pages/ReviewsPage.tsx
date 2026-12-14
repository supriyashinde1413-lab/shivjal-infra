import { ShieldCheck } from 'lucide-react'
import pavilionFullImg from '@/assets/visuals/optimized/pavilion-twilight-study-full.jpg'
import { PageHero, PageShell } from '@/components/layout'
import { ScrollReveal } from '@/components/motion'
import { TestimonialCard, TestimonialCarousel } from '@/components/reviews'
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
  REVIEW_SHOWCASE_PLACEHOLDERS,
  TRUST_TRANSPARENCY_PILLARS,
  VERIFIED_REVIEWS,
} from '@/data'

/** Premium Customer Reviews page built around verified client trust, permission-first attribution, and zero fake ratings. */
export function ReviewsPage() {
  const hasVerifiedReviews = VERIFIED_REVIEWS.length > 0

  return (
    <PageShell overlayHero>
      {/* 1. Cinematic Reviews Hero */}
      <PageHero
        eyebrow="Customer Reviews"
        title="Built on Trust & Lasting Confidence"
        subtitle="Authentic homeowner and partner perspectives, published strictly with verified project association and explicit client permission."
        backgroundImage={pavilionFullImg}
        backgroundAlt="Contemporary architectural pavilion twilight study"
        imageCaption="Architectural Concept Visual"
        actions={
          <>
            <a href="#reviews-spotlight" className="si-btn si-btn--primary si-btn--lg">
              Explore Testimonials
            </a>
            <LinkButton to="/contact" variant="outline" size="lg">
              Get In Touch
            </LinkButton>
          </>
        }
      />

      {/* 2. Featured Spotlight Carousel */}
      <Section id="reviews-spotlight" surface="deep-navy" spacing="spacious" ambient>
        <Container>
          <div className="si-section-header-row">
            <SectionHeading
              eyebrow="Testimonial Spotlight"
              title={hasVerifiedReviews ? 'Voices From Our Clients' : 'Verified Reviews Spotlight'}
              subtitle={
                hasVerifiedReviews
                  ? 'Navigate verified homeowner and partner reflections paired with their associated Shivjal Infra developments.'
                  : 'Genuine client testimonials will appear in this interactive spotlight as verified submissions and publishing permissions are received.'
              }
            />
            <Badge tone="gold">
              <ShieldCheck size={13} aria-hidden="true" />
              <span>Zero Fabricated Ratings</span>
            </Badge>
          </div>

          {!hasVerifiedReviews && (
            <div className="si-reviews-dark-notice">
              <Badge tone="gold">Authentic Reviews Standard</Badge>
              <span>
                No synthetic testimonials, invented names, or fabricated star ratings are published
                here. Slots below preview the permission-first carousel awaiting verified SHIVJAL
                INFRA client feedback.
              </span>
            </div>
          )}

          <div style={{ marginTop: 'clamp(1.75rem, 3vw, 2.5rem)' }}>
            <TestimonialCarousel
              reviews={VERIFIED_REVIEWS}
              placeholders={REVIEW_SHOWCASE_PLACEHOLDERS}
            />
          </div>
        </Container>
      </Section>

      {/* 3. Staggered Testimonial Cards Grid */}
      <Section id="reviews-grid" surface="ivory" spacing="spacious" ambient>
        <Container>
          <SectionHeading
            eyebrow="Client Directory"
            title={
              hasVerifiedReviews
                ? 'Verified Homeowner & Partner Feedback'
                : 'Future Client Review Slots'
            }
            subtitle={
              hasVerifiedReviews
                ? 'Customer names and photographs are displayed exclusively where explicit permission has been granted.'
                : 'Each card below is clearly marked as a placeholder for future verified client feedback, project association, and permission-granted attribution.'
            }
          />

          <div
            className="si-grid si-grid--3"
            style={{ marginTop: 'clamp(2rem, 3.5vw, 2.75rem)' }}
          >
            {hasVerifiedReviews
              ? VERIFIED_REVIEWS.map((review, index) => (
                  <TestimonialCard key={review.id} review={review} index={index} />
                ))
              : REVIEW_SHOWCASE_PLACEHOLDERS.map((slot, index) => (
                  <TestimonialCard key={slot.id} placeholder={slot} index={index} />
                ))}
          </div>
        </Container>
      </Section>

      {/* 4. Trust & Transparency Standards */}
      <Section id="trust-standards" surface="beige" spacing="default">
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow="Verification Standard"
              title="How We Publish Client Feedback"
              subtitle="Every review published by Shivjal Infra follows three straightforward commitments to buyer clarity and client privacy."
            />
          </ScrollReveal>

          <ScrollReveal staggerSelector=".si-trust-pillar-item">
            <div
              className="si-grid si-grid--3"
              style={{ marginTop: 'clamp(2rem, 3.5vw, 2.75rem)' }}
            >
              {TRUST_TRANSPARENCY_PILLARS.map((pillar) => (
                <div key={pillar.number} className="si-trust-pillar-item" style={{ display: 'flex' }}>
                  <ArchitecturalCard className="si-trust-pillar-card">
                    <span className="si-trust-pillar-card__num tabular-nums">{pillar.number}</span>
                    <h3 className="font-display si-trust-pillar-card__title">{pillar.title}</h3>
                    <Divider />
                    <p className="si-trust-pillar-card__detail">{pillar.detail}</p>
                  </ArchitecturalCard>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </Container>
      </Section>

      {/* 5. Required Contact CTA */}
      <Section id="reviews-cta" surface="navy" spacing="spacious" ambient gridOverlay>
        <Container narrow>
          <ScrollReveal>
            <div className="si-final-cta">
              <SectionHeading
                align="center"
                eyebrow="Client Advisory"
                title="YOUR TRUST BUILDS OUR FUTURE."
                subtitle="Have a question about our developments or wish to share verified project feedback with our team? Connect directly with Shivjal Infra."
              />
              <div className="si-final-cta__actions">
                <LinkButton to="/contact" variant="primary" size="lg" showArrow>
                  GET IN TOUCH
                </LinkButton>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </Section>
    </PageShell>
  )
}
