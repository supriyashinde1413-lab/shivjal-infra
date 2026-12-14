import { Quote, ShieldCheck } from 'lucide-react'
import { ScrollReveal } from '@/components/motion'
import {
  ArchitecturalCard,
  Badge,
  Container,
  Divider,
  LinkButton,
  Section,
  SectionHeading,
} from '@/components/ui'
import { VERIFIED_REVIEWS } from '@/data'

/** Section 7: Customer Testimonial Preview displaying authentic verified reviews only. */
export function TestimonialsPreviewSection() {
  const hasVerifiedReviews = VERIFIED_REVIEWS.length > 0

  return (
    <Section id="customer-testimonials" surface="ivory" spacing="spacious" ambient>
      <Container>
        <div className="si-section-header-row">
          <SectionHeading
            eyebrow="Client Perspectives"
            title="Voices Built on Trust"
            subtitle="We publish authentic homeowner and investor experiences verified directly by our client desk."
          />
          <LinkButton to="/reviews" variant="navy" showArrow>
            Client Reviews
          </LinkButton>
        </div>

        <ScrollReveal>
          {hasVerifiedReviews ? (
            <div className="si-grid si-grid--3" style={{ marginTop: 'clamp(2.25rem, 4vw, 3rem)' }}>
              {VERIFIED_REVIEWS.slice(0, 3).map((review) => (
                <ArchitecturalCard key={review.id} className="si-review-card">
                  <Quote size={22} color="var(--color-champagne-gold)" aria-hidden="true" />
                  <p className="si-review-card__quote">&ldquo;{review.quote}&rdquo;</p>
                  <Divider />
                  <div>
                    <p className="si-review-card__name">{review.clientName}</p>
                    <p className="si-review-card__role">{review.roleOrProject}</p>
                  </div>
                </ArchitecturalCard>
              ))}
            </div>
          ) : (
            <ArchitecturalCard className="si-review-empty" interactive={false}>
              <div className="si-review-empty__inner">
                <div className="si-review-empty__icon" aria-hidden="true">
                  <ShieldCheck size={24} color="var(--color-champagne-gold)" />
                </div>
                <Badge tone="navy">Authentic Reviews Only</Badge>
                <h3 className="font-display si-review-empty__title">
                  Verified Client Testimonials Pending Publication
                </h3>
                <p className="si-review-empty__text">
                  In keeping with our commitment to authenticity, Shivjal Infra displays only
                  verified homeowner and partner testimonials—never fabricated quotes. Verified
                  reviews will appear here as soon as client submissions are added.
                </p>
                <div style={{ paddingTop: '0.5rem' }}>
                  <LinkButton to="/contact" variant="outline" showArrow>
                    Speak With Our Client Desk
                  </LinkButton>
                </div>
              </div>
            </ArchitecturalCard>
          )}
        </ScrollReveal>
      </Container>
    </Section>
  )
}
