import { ScrollReveal } from '@/components/motion'
import { ArchitecturalCard, Container, Divider, Section, SectionHeading } from '@/components/ui'
import { WHY_CHOOSE_PILLARS } from '@/data'

/** Section 5: Service qualities and customer benefits without fabricated awards or metrics. */
export function WhyChooseSection() {
  return (
    <Section id="why-shivjal-infra" surface="deep-navy" spacing="spacious" ambient>
      <Container>
        <SectionHeading
          eyebrow="The Shivjal Standard"
          title="Why Discerning Buyers Choose Shivjal Infra"
          subtitle="Built around enduring construction standards, transparent documentation, and attentive stewardship—never shortcuts."
        />

        <ScrollReveal staggerSelector=".si-pillar-card-item">
          <div className="si-grid si-grid--4" style={{ marginTop: 'clamp(2.25rem, 4vw, 3.25rem)' }}>
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div key={pillar.id} className="si-pillar-card-item">
                <ArchitecturalCard className="si-pillar-card">
                  <span className="si-pillar-card__num tabular-nums">{pillar.number}</span>
                  <h3 className="font-display si-pillar-card__title">{pillar.title}</h3>
                  <p className="si-pillar-card__body">{pillar.benefit}</p>
                  <Divider tone="gold" />
                  <span className="si-pillar-card__tag">{pillar.qualityNote}</span>
                </ArchitecturalCard>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  )
}
