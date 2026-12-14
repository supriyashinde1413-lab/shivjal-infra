import { Link } from 'react-router-dom'
import shivjalLogo from '@/assets/shivjal-logo.png'
import { Container } from '@/components/ui'
import { buildTelHref, companyInfo, OFFICIAL_CONTACT_INFO } from '@/data'
import { SITE_ROUTES } from '@/types'

const CURRENT_YEAR = new Date().getFullYear()

/** Global architectural footer anchoring navigation and confirmed company details. */
export function Footer() {
  const companyLinks = SITE_ROUTES.slice(0, 4)
  const portfolioLinks = SITE_ROUTES.slice(4)

  const address = OFFICIAL_CONTACT_INFO.address ?? companyInfo.address
  const phone = OFFICIAL_CONTACT_INFO.phone ?? companyInfo.phone
  const email = OFFICIAL_CONTACT_INFO.email ?? companyInfo.email

  return (
    <footer className="si-footer">
      <Container>
        <div className="si-footer__grid">
          <div>
            <div className="si-brand" style={{ marginBottom: '1.1rem' }}>
              <img
                src={shivjalLogo}
                alt={`${companyInfo.brandName} Logo`}
                width={42}
                height={42}
                className="si-brand__crest si-brand__logo"
                loading="lazy"
                decoding="async"
              />
              <span className="si-brand__text">
                <span className="si-brand__name">{companyInfo.brandName}</span>
                <span className="si-brand__tag">{companyInfo.brandTagline}</span>
              </span>
            </div>
            <p
              style={{
                color: 'var(--ivory-muted)',
                fontSize: 'var(--text-sm)',
                maxWidth: '36ch',
              }}
            >
              {companyInfo.profileSummary}
            </p>
          </div>

          <div>
            <h3 className="si-footer__heading">Explore</h3>
            <ul className="si-footer__list">
              {companyLinks.map((route) => (
                <li key={route.key}>
                  <Link to={route.path} className="si-footer__link">
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="si-footer__heading">Portfolio</h3>
            <ul className="si-footer__list">
              {portfolioLinks.map((route) => (
                <li key={route.key}>
                  <Link to={route.path} className="si-footer__link">
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="si-footer__heading">Private Desk</h3>
            <ul
              className="si-footer__list"
              style={{ color: 'var(--ivory-muted)', fontSize: 'var(--text-sm)' }}
            >
              <li>{address}</li>
              <li>
                <a href={buildTelHref(phone)} className="si-footer__link">
                  {phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className="si-footer__link">
                  {email}
                </a>
              </li>
              <li>{companyInfo.cin}</li>
            </ul>
          </div>
        </div>

        <div className="si-footer__bottom">
          <span>
            &copy; {CURRENT_YEAR} {companyInfo.legalName}. All rights reserved.
          </span>
          <span>Midnight Navy · Champagne Gold · Warm Ivory Design System</span>
        </div>
      </Container>
    </footer>
  )
}
