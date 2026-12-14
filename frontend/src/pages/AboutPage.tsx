import { Compass, Eye, ShieldCheck, Target } from 'lucide-react'
import { useState } from 'react'
import facadeStudyImg from '@/assets/visuals/optimized/facade-twilight-study-full.jpg'
import pavilionTwilightImg from '@/assets/visuals/optimized/pavilion-twilight-study-full.jpg'
import travertineCraftImg from '@/assets/visuals/optimized/travertine-craft-study-full.jpg'
import { PageHero, PageShell } from '@/components/layout'
import { ParallaxImageFrame, ScrollReveal } from '@/components/motion'
import {
  ArchitecturalCard,
  Badge,
  Container,
  Divider,
  LinkButton,
  Section,
  SectionHeading,
} from '@/components/ui'
import { ABOUT_PAGE_DATA, COMPANY_INFO } from '@/data'

/** Complete About Us editorial page built strictly around verified company information. */
export function AboutPage() {
  const [activeProcessIndex, setActiveProcessIndex] = useState(0)

  return (
    <PageShell overlayHero>
      {/* 1. Cinematic Page Hero */}
      <PageHero
        eyebrow={ABOUT_PAGE_DATA.heroEyebrow}
        title={ABOUT_PAGE_DATA.heroTitle}
        subtitle={ABOUT_PAGE_DATA.heroSubtitle}
        backgroundImage={facadeStudyImg}
        backgroundAlt="Twilight architectural facade concept study in limestone, champagne gold, and navy glass"
        imageCaption="Architectural Concept Study"
        actions={
          <>
            <LinkButton to="/projects" variant="primary" size="lg" showArrow>
              Explore Projects
            </LinkButton>
            <LinkButton to="/contact" variant="outline" size="lg">
              Contact Us
            </LinkButton>
          </>
        }
      />

      {/* 2. Company Overview */}
      <Section id="company-overview" surface="ivory" spacing="spacious" ambient>
        <Container>
          <div className="si-home-split">
            <ScrollReveal>
              <div className="si-home-split__copy">
                <SectionHeading
                  eyebrow="Company Overview"
                  title={COMPANY_INFO.introHeading}
                  subtitle={COMPANY_INFO.introVerifiedOverview ?? ABOUT_PAGE_DATA.overviewLead}
                />

                {!COMPANY_INFO.introVerifiedOverview && (
                  <div className="si-verified-notice">
                    <Badge tone="navy">Verified Overview Slot</Badge>
                    <span>
                      Official company narrative, founding year, and registration details will be
                      published here upon confirmation from SHIVJAL INFRA.
                    </span>
                  </div>
                )}

                <Divider />

                <div className="si-home-actions">
                  <LinkButton to="/services" variant="navy" showArrow>
                    Our Services
                  </LinkButton>
                  <LinkButton to="/contact" variant="ghost" showArrow>
                    Schedule a Conversation
                  </LinkButton>
                </div>
              </div>
            </ScrollReveal>

            <ParallaxImageFrame
              src={facadeStudyImg}
              alt="Limestone and champagne gold architectural facade study"
              ratio="4-3"
              captionLeft="Architectural Ethos"
              captionRight="Proportion · Craft · Light"
              parallaxAmount={11}
            />
          </div>
        </Container>
      </Section>

      {/* 3. Company Background */}
      <Section id="company-background" surface="beige" spacing="default">
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow="Company Background"
              title="Grounded in Real Estate & Engineering Discipline"
              subtitle={
                ABOUT_PAGE_DATA.verifiedBackground ??
                'Built around principled land development, structural dependability, and direct accountability—without fabricated claims or inflated metrics.'
              }
            />
          </ScrollReveal>

          <ScrollReveal staggerSelector=".si-about-bg-card">
            <div
              className="si-grid si-grid--3"
              style={{ marginTop: 'clamp(2rem, 3.5vw, 2.75rem)' }}
            >
              {ABOUT_PAGE_DATA.backgroundPillars.map((pillar, idx) => (
                <div key={pillar.title} className="si-about-bg-card">
                  <ArchitecturalCard className="si-pillar-card" interactive={false}>
                    <span
                      className="si-pillar-card__num tabular-nums"
                      style={{ color: 'var(--color-midnight-navy)' }}
                    >
                      0{idx + 1}
                    </span>
                    <h3
                      className="font-display"
                      style={{ fontSize: '1.45rem', color: 'var(--color-midnight-navy)' }}
                    >
                      {pillar.title}
                    </h3>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-muted)' }}>
                      {pillar.detail}
                    </p>
                  </ArchitecturalCard>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </Container>
      </Section>

      {/* 4. Vision & Mission */}
      <Section id="vision-mission" surface="deep-navy" spacing="spacious" ambient>
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow="Direction & Purpose"
              title="Vision & Mission"
              subtitle="Guided by timeless design sensibilities and transparent client stewardship."
            />
          </ScrollReveal>

          <ScrollReveal staggerSelector=".si-vm-card">
            <div
              className="si-grid si-grid--2"
              style={{ marginTop: 'clamp(2.25rem, 4vw, 3rem)' }}
            >
              <div className="si-vm-card">
                <ArchitecturalCard className="si-vm-card__inner">
                  <div className="si-vm-card__icon" aria-hidden="true">
                    <Eye size={20} color="var(--color-champagne-gold)" />
                  </div>
                  <Badge tone="gold">Our Vision</Badge>
                  <h3 className="font-display si-vm-card__heading">
                    Enduring Landmarks. Lasting Trust.
                  </h3>
                  <p className="si-vm-card__copy">{ABOUT_PAGE_DATA.vision}</p>
                </ArchitecturalCard>
              </div>

              <div className="si-vm-card">
                <ArchitecturalCard className="si-vm-card__inner">
                  <div className="si-vm-card__icon" aria-hidden="true">
                    <Target size={20} color="var(--color-champagne-gold)" />
                  </div>
                  <Badge tone="gold">Our Mission</Badge>
                  <h3 className="font-display si-vm-card__heading">
                    Clarity &amp; Craft in Every Milestone.
                  </h3>
                  <p className="si-vm-card__copy">{ABOUT_PAGE_DATA.mission}</p>
                </ArchitecturalCard>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </Section>

      {/* 5. Core Values */}
      <Section id="core-values" surface="ivory" spacing="spacious" ambient>
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow="Core Values"
              title="Principles That Guide Every Decision"
              subtitle="Every blueprint review, material specification, and client conversation is anchored by four non-negotiable standards."
            />
          </ScrollReveal>

          <ScrollReveal staggerSelector=".si-value-card-item">
            <div
              className="si-grid si-grid--4"
              style={{ marginTop: 'clamp(2.25rem, 4vw, 3rem)' }}
            >
              {ABOUT_PAGE_DATA.coreValues.map((value) => (
                <div key={value.id} className="si-value-card-item">
                  <ArchitecturalCard className="si-pillar-card">
                    <span
                      className="si-pillar-card__num tabular-nums"
                      style={{ color: 'var(--color-champagne-gold)' }}
                    >
                      {value.number}
                    </span>
                    <h3
                      className="font-display"
                      style={{ fontSize: '1.42rem', color: 'var(--color-midnight-navy)' }}
                    >
                      {value.title}
                    </h3>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-muted)', flex: 1 }}>
                      {value.description}
                    </p>
                    <Divider />
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        fontSize: 'var(--text-xs)',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: 'var(--color-midnight-navy)',
                      }}
                    >
                      <ShieldCheck size={14} color="var(--color-champagne-gold)" aria-hidden="true" />
                      <span>Shivjal Standard</span>
                    </div>
                  </ArchitecturalCard>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </Container>
      </Section>

      {/* 6. Company Approach & Working Process */}
      <Section id="working-process" surface="navy" spacing="spacious" ambient gridOverlay>
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow="Working Process"
              title="From Site Study to Guided Handover"
              subtitle="Select any stage below to inspect how Shivjal Infra coordinates design, engineering, and client transparency."
            />
          </ScrollReveal>

          <div className="si-process-grid" style={{ marginTop: 'clamp(2.25rem, 4vw, 3.25rem)' }}>
            <div className="si-process-tabs" role="tablist" aria-label="Working Process Stages">
              {ABOUT_PAGE_DATA.workingProcess.map((stage, index) => {
                const isActive = activeProcessIndex === index
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={['si-process-tab', isActive ? 'si-process-tab--active' : '']
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => setActiveProcessIndex(index)}
                  >
                    <span className="si-process-tab__num tabular-nums">{stage.step}</span>
                    <span className="si-process-tab__title">{stage.title}</span>
                  </button>
                )
              })}
            </div>

            <ArchitecturalCard interactive={false} className="si-process-detail">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                <Badge tone="gold">
                  Stage {ABOUT_PAGE_DATA.workingProcess[activeProcessIndex].step}
                </Badge>
                <Compass size={18} color="var(--color-champagne-gold)" aria-hidden="true" />
              </div>

              <h3 className="font-display" style={{ fontSize: 'var(--text-h2)', marginTop: '1.1rem' }}>
                {ABOUT_PAGE_DATA.workingProcess[activeProcessIndex].title}
              </h3>

              <p style={{ color: 'var(--ivory-muted)', marginTop: '0.85rem', maxWidth: '52ch' }}>
                {ABOUT_PAGE_DATA.workingProcess[activeProcessIndex].summary}
              </p>

              <Divider tone="gold" className="si-process-detail__rule" />

              <div className="si-process-detail__deliverable">
                <span>Primary Focus</span>
                <strong>{ABOUT_PAGE_DATA.workingProcess[activeProcessIndex].deliverable}</strong>
              </div>
            </ArchitecturalCard>
          </div>
        </Container>
      </Section>

      {/* 7. Architectural Photography */}
      <Section id="architectural-photography" surface="deep-navy" spacing="spacious">
        <Container>
          <ScrollReveal>
            <div className="si-section-header-row" style={{ marginBottom: 'clamp(2rem, 3.5vw, 2.75rem)' }}>
              <SectionHeading
                eyebrow="Architectural Visual Language"
                title="Form, Materiality & Natural Light"
                subtitle="Architectural concept studies illustrating the tactile palette of warm stone, champagne-gold detailing, and twilight calm."
              />
              <LinkButton to="/gallery" variant="outline" showArrow>
                View Full Gallery
              </LinkButton>
            </div>
          </ScrollReveal>

          <div className="si-photo-pair">
            <ParallaxImageFrame
              src={pavilionTwilightImg}
              alt="Twilight pavilion reflecting pool architectural concept study"
              ratio="16-10"
              captionLeft="Concept Study · Exterior Pavilion"
              captionRight="Water & Horizon"
              parallaxAmount={12}
            />
            <ParallaxImageFrame
              src={travertineCraftImg}
              alt="Honed travertine stair and brushed champagne gold trim architectural study"
              ratio="4-3"
              captionLeft="Concept Study · Interior Craft"
              captionRight="Travertine & Gold"
              parallaxAmount={9}
            />
          </div>
        </Container>
      </Section>

      {/* 8. Contact CTA */}
      <Section id="about-cta" surface="navy" spacing="spacious" ambient gridOverlay>
        <Container narrow>
          <ScrollReveal>
            <div className="si-final-cta">
              <SectionHeading
                align="center"
                eyebrow="Connect With Us"
                title="LET'S BUILD YOUR NEXT DREAM."
                subtitle="Speak directly with the Shivjal Infra desk for project briefings, architectural consultations, or scheduled site visits."
              />
              <div className="si-final-cta__actions">
                <LinkButton to="/contact" variant="primary" size="lg" showArrow>
                  Enquire Now
                </LinkButton>
                <LinkButton to="/projects" variant="outline" size="lg">
                  Explore Projects
                </LinkButton>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </Section>
    </PageShell>
  )
}
