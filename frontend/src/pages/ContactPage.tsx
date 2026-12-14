import {
  Building2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import facadeFullImg from '@/assets/visuals/optimized/facade-twilight-study-full.jpg'
import { SiteVisitBookingForm, SmartEnquiryForm } from '@/components/contact'
import { PageHero, PageShell } from '@/components/layout'
import { ArchitecturalCard, Badge, Container, Divider, Section, SectionHeading } from '@/components/ui'
import { buildTelHref, buildWhatsAppUrl, companyInfo, OFFICIAL_CONTACT_INFO } from '@/data'

/** Premium Contact Us page with confirmed company details, Smart Enquiry Form, Site Visit Booking & Google Maps. */
export function ContactPage() {
  const [searchParams] = useSearchParams()
  const initialProject = searchParams.get('project') ?? ''

  const {
    legalName,
    cin,
    phone,
    email,
    address,
    workingHours,
    whatsappNumber,
    googleMapsEmbedUrl,
    googleMapsLinkUrl,
  } = OFFICIAL_CONTACT_INFO

  const resolvedMapEmbedUrl =
    googleMapsEmbedUrl ??
    `https://www.google.com/maps?q=${encodeURIComponent(companyInfo.mapQuery)}&output=embed`

  const resolvedDirectionsUrl =
    googleMapsLinkUrl ??
    `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(companyInfo.mapQuery)}`

  return (
    <PageShell overlayHero>
      {/* 1. Cinematic Contact Hero */}
      <PageHero
        eyebrow="Contact Us"
        title="Private Advisory & Client Desk"
        subtitle="Connect with the Shivjal Infra team for property enquiries, architectural consultations, and scheduled site visits."
        backgroundImage={facadeFullImg}
        backgroundAlt="Limestone and champagne-gold architectural study"
        imageCaption="Shivjal Infra Advisory Desk"
        actions={
          <>
            <a href="#contact-enquiry" className="si-btn si-btn--primary si-btn--lg">
              Smart Enquiry Form
            </a>
            <a href="#site-visit" className="si-btn si-btn--outline si-btn--lg">
              Book a Site Visit
            </a>
          </>
        }
      />

      {/* 2. Official Contact Details + Smart Enquiry Form */}
      <Section id="contact-enquiry" surface="ivory" spacing="spacious" ambient>
        <Container>
          <div className="si-contact-split">
            {/* Left: Official Contact Information */}
            <div className="si-contact-info-col">
              <SectionHeading
                eyebrow="Direct Channels"
                title="Official Contact Information"
                subtitle="Reach our office desk directly through our verified phone, email, WhatsApp, and Phaltan office address."
              />

              <ArchitecturalCard interactive={false} className="si-contact-info-card">
                <ul className="si-contact-info-list">
                  <li className="si-contact-info-item">
                    <span className="si-contact-info-item__icon" aria-hidden="true">
                      <Building2 size={18} />
                    </span>
                    <div>
                      <span className="si-contact-info-item__label">Corporate Identity</span>
                      <p className="si-contact-info-item__value">{legalName}</p>
                      <p className="si-contact-info-item__pending">{cin}</p>
                    </div>
                  </li>

                  <li className="si-contact-info-item">
                    <span className="si-contact-info-item__icon" aria-hidden="true">
                      <Phone size={18} />
                    </span>
                    <div>
                      <span className="si-contact-info-item__label">Official Phone Number</span>
                      {phone ? (
                        <a href={buildTelHref(phone)} className="si-contact-info-item__link">
                          {phone}
                        </a>
                      ) : (
                        <p className="si-contact-info-item__pending">
                          Pending Verified Phone Number
                        </p>
                      )}
                    </div>
                  </li>

                  <li className="si-contact-info-item">
                    <span className="si-contact-info-item__icon" aria-hidden="true">
                      <Mail size={18} />
                    </span>
                    <div>
                      <span className="si-contact-info-item__label">Official Business Email</span>
                      {email ? (
                        <a href={`mailto:${email}`} className="si-contact-info-item__link">
                          {email}
                        </a>
                      ) : (
                        <p className="si-contact-info-item__pending">
                          Pending Verified Business Email
                        </p>
                      )}
                    </div>
                  </li>

                  <li className="si-contact-info-item">
                    <span className="si-contact-info-item__icon" aria-hidden="true">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <span className="si-contact-info-item__label">Office Address</span>
                      <p className="si-contact-info-item__value">
                        {address ?? companyInfo.address}
                      </p>
                    </div>
                  </li>

                  <li className="si-contact-info-item">
                    <span className="si-contact-info-item__icon" aria-hidden="true">
                      <MessageCircle size={18} />
                    </span>
                    <div>
                      <span className="si-contact-info-item__label">WhatsApp Desk</span>
                      {whatsappNumber ? (
                        <a
                          href={buildWhatsAppUrl(whatsappNumber)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="si-contact-info-item__link"
                        >
                          Chat on WhatsApp ({whatsappNumber})
                        </a>
                      ) : (
                        <p className="si-contact-info-item__pending">
                          Pending Official WhatsApp Number
                        </p>
                      )}
                    </div>
                  </li>

                  <li className="si-contact-info-item">
                    <span className="si-contact-info-item__icon" aria-hidden="true">
                      <Clock size={18} />
                    </span>
                    <div>
                      <span className="si-contact-info-item__label">Business Working Hours</span>
                      {workingHours ? (
                        <p className="si-contact-info-item__value">{workingHours}</p>
                      ) : (
                        <p className="si-contact-info-item__pending">
                          Working Hours Pending Confirmation
                        </p>
                      )}
                    </div>
                  </li>
                </ul>

                <Divider className="si-detail-divider" />

                <div className="si-contact-info-note">
                  <ShieldCheck size={15} color="#8A6C3A" aria-hidden="true" />
                  <span>
                    Forms connect strictly to configured live endpoints—no fake confirmations are
                    shown without an actual submission response.
                  </span>
                </div>
              </ArchitecturalCard>
            </div>

            {/* Right: Smart Enquiry Form */}
            <ArchitecturalCard interactive={false} className="si-contact-form-panel">
              <div className="si-contact-form-panel__head">
                <Badge tone="gold">Smart Enquiry</Badge>
                <h2 className="font-display si-contact-form-panel__title">Send an Enquiry</h2>
                <p className="si-contact-form-panel__subtitle">
                  Share your interest and preferred project for a tailored response from our
                  advisory team.
                </p>
              </div>

              <SmartEnquiryForm initialProject={initialProject} />
            </ArchitecturalCard>
          </div>
        </Container>
      </Section>

      {/* 3. Site Visit Booking & Google Maps Location */}
      <Section id="site-visit" surface="beige" spacing="spacious">
        <Container>
          <div className="si-contact-split si-contact-split--visit">
            {/* Left: Site Visit Request */}
            <ArchitecturalCard interactive={false} className="si-contact-form-panel">
              <div className="si-contact-form-panel__head">
                <Badge tone="gold">Site Visit Request</Badge>
                <h2 className="font-display si-contact-form-panel__title">
                  Schedule a Site Visit
                </h2>
                <p className="si-contact-form-panel__subtitle">
                  Select your preferred development and visit date to request a guided walkthrough.
                </p>
              </div>

              <SiteVisitBookingForm />
            </ArchitecturalCard>

            {/* Right: Google Maps Experience */}
            <div className="si-contact-map-col">
              <SectionHeading
                eyebrow="Location Map"
                title="Office Location — Phaltan, Satara"
                subtitle={address ?? companyInfo.address}
              />

              <ArchitecturalCard interactive={false} className="si-contact-map-card">
                <div className="si-contact-map-embed">
                  <iframe
                    src={resolvedMapEmbedUrl}
                    title="SHIVJAL INFRA Office Location — Shree Sai Plaza, Kolki, Phaltan"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-muted)' }}>
                    {companyInfo.mapQuery}
                  </span>
                  <a
                    href={resolvedDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="si-btn si-btn--navy si-btn--sm"
                  >
                    <span>Get Directions</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </ArchitecturalCard>
            </div>
          </div>
        </Container>
      </Section>
    </PageShell>
  )
}
