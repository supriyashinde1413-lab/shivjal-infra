import { ArrowUpRight, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import shivjalLogo from '@/assets/shivjal-logo.png'
import { Container, LinkButton } from '@/components/ui'
import { companyInfo } from '@/data'
import { usePrefersReducedMotion, useScrolledPastHero } from '@/hooks'
import { SITE_ROUTES } from '@/types'

export interface NavbarProps {
  /** Keeps navbar transparent at y=0 over full-screen hero before transitioning on scroll. */
  transparentOverHero?: boolean
}

function ShivjalLogoMark() {
  return (
    <img
      src={shivjalLogo}
      alt="SHIVJAL INFRA"
      width={42}
      height={42}
      className="si-brand__crest si-brand__logo"
      decoding="async"
    />
  )
}

/** Premium architectural header: transparent over hero, transitioning to Midnight Navy glass on scroll. */
export function Navbar({ transparentOverHero = false }: NavbarProps) {
  const [openPathname, setOpenPathname] = useState<string | null>(null)
  const { pathname } = useLocation()
  const scrolled = useScrolledPastHero()
  const reducedMotion = usePrefersReducedMotion()

  const drawerOpen = openPathname === pathname
  const isTransparent = transparentOverHero && !scrolled && !drawerOpen

  useEffect(() => {
    if (!drawerOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPathname(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [drawerOpen])

  const headerClasses = [
    'si-nav',
    isTransparent ? 'si-nav--transparent' : 'si-nav--scrolled',
  ].join(' ')

  return (
    <>
      <header className={headerClasses}>
        <Container className="si-nav__inner">
          <Link to="/" className="si-brand" aria-label="SHIVJAL INFRA Home">
            <ShivjalLogoMark />
            <span className="si-brand__text">
              <span className="si-brand__name">{companyInfo.brandName}</span>
              <span className="si-brand__tag">{companyInfo.brandTagline}</span>
            </span>
          </Link>

          <nav className="si-nav__links" aria-label="Primary Navigation">
            {SITE_ROUTES.map((route) => (
              <NavLink
                key={route.key}
                to={route.path}
                end={route.path === '/'}
                className={({ isActive }) =>
                  ['si-nav__link', isActive ? 'si-nav__link--active' : '']
                    .filter(Boolean)
                    .join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{route.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId={reducedMotion ? undefined : 'si-nav-indicator'}
                        className="si-nav__active-bar"
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="si-nav__actions">
            <LinkButton
              to="/contact"
              variant="primary"
              size="sm"
              className="si-nav__desktop-cta"
              showArrow
            >
              Enquire Now
            </LinkButton>

            <button
              type="button"
              className="si-nav__toggle"
              aria-expanded={drawerOpen}
              aria-controls="si-mobile-drawer"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setOpenPathname((prev) => (prev === pathname ? null : pathname))}
            >
              {drawerOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="si-mobile-drawer"
            className="si-drawer"
            role="dialog"
            aria-label="Mobile Navigation"
            initial={reducedMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="si-drawer__links" aria-label="Mobile Menu">
              {SITE_ROUTES.map((route) => (
                <NavLink
                  key={route.key}
                  to={route.path}
                  end={route.path === '/'}
                  className={({ isActive }) =>
                    ['si-drawer__link', isActive ? 'si-drawer__link--active' : '']
                      .filter(Boolean)
                      .join(' ')
                  }
                >
                  <span>{route.label}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </NavLink>
              ))}
            </nav>

            <LinkButton to="/contact" variant="primary" size="lg" showArrow>
              Enquire Now
            </LinkButton>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
