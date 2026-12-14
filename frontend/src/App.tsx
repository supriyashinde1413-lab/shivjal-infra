import { AnimatePresence, motion } from 'framer-motion'
import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { PageShell } from '@/components/layout'
import { ArchitecturalCursorGlow, ScrollProgressBar } from '@/components/motion'
import { Badge, Container, LinkButton, Section, SectionHeading } from '@/components/ui'
import { getProjectBySlug, getPropertyBySlug } from '@/data'
import { usePrefersReducedMotion } from '@/hooks'
import { HomePage } from '@/pages/HomePage'
import { SITE_ROUTES } from '@/types'

const AboutPage = lazy(() => import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage })))
const ServicesPage = lazy(() =>
  import('@/pages/ServicesPage').then((m) => ({ default: m.ServicesPage })),
)
const ProjectsPage = lazy(() =>
  import('@/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })),
)
const ProjectDetailPage = lazy(() =>
  import('@/pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })),
)
const PropertiesPage = lazy(() =>
  import('@/pages/PropertiesPage').then((m) => ({ default: m.PropertiesPage })),
)
const PropertyDetailPage = lazy(() =>
  import('@/pages/PropertyDetailPage').then((m) => ({ default: m.PropertyDetailPage })),
)
const GalleryPage = lazy(() =>
  import('@/pages/GalleryPage').then((m) => ({ default: m.GalleryPage })),
)
const ReviewsPage = lazy(() =>
  import('@/pages/ReviewsPage').then((m) => ({ default: m.ReviewsPage })),
)
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage })),
)

const ROUTE_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'SHIVJAL INFRA — Luxury Real Estate & Architecture',
    description:
      'Discover a better way to experience real estate with Shivjal Infra. Residential developments, commercial landmarks, and architectural precision.',
  },
  '/about': {
    title: 'About Us | SHIVJAL INFRA',
    description:
      'Learn about Shivjal Infra, our architectural ethos, core values, engineering discipline, and structured client stewardship.',
  },
  '/services': {
    title: 'Our Services | SHIVJAL INFRA',
    description:
      'Explore residential construction, commercial projects, property development, property consultation, and client assistance from Shivjal Infra.',
  },
  '/projects': {
    title: 'Our Projects | SHIVJAL INFRA',
    description:
      'Browse the Shivjal Infra architectural portfolio, curated developments, and interactive 3D masterplan studies.',
  },
  '/properties': {
    title: 'Properties | SHIVJAL INFRA',
    description:
      'Discover residential, commercial, and plotted properties by Shivjal Infra with transparent specifications and direct enquiry support.',
  },
  '/gallery': {
    title: 'Architectural Gallery | SHIVJAL INFRA',
    description:
      'Explore Shivjal Infra architectural studies, interiors, exteriors, construction progress slots, and media archives.',
  },
  '/reviews': {
    title: 'Customer Reviews | SHIVJAL INFRA',
    description:
      'Verified client perspectives and our permission-first commitment to trust and transparency at Shivjal Infra.',
  },
  '/contact': {
    title: 'Contact Us | SHIVJAL INFRA',
    description:
      'Connect with the Shivjal Infra advisory desk via smart enquiry, site visit booking, official contact channels, and location map.',
  },
}

function resolveRouteSeo(pathname: string): { title: string; description: string } {
  if (ROUTE_SEO[pathname]) {
    return ROUTE_SEO[pathname]
  }
  if (pathname.startsWith('/projects/')) {
    const slug = pathname.replace('/projects/', '')
    const project = getProjectBySlug(slug)
    return {
      title: project ? `${project.name} | SHIVJAL INFRA` : 'Project Details | SHIVJAL INFRA',
      description:
        project?.description ??
        'Explore architectural specifications, gallery visuals, and interactive 3D massing details at Shivjal Infra.',
    }
  }
  if (pathname.startsWith('/properties/')) {
    const slug = pathname.replace('/properties/', '')
    const property = getPropertyBySlug(slug)
    return {
      title: property ? `${property.name} | SHIVJAL INFRA` : 'Property Details | SHIVJAL INFRA',
      description:
        property?.shortDescription ??
        'Explore property overview, specifications, image gallery, and direct enquiry options at Shivjal Infra.',
    }
  }
  return ROUTE_SEO['/']
}

function ScrollAndSeoSync() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    const seo = resolveRouteSeo(pathname)
    document.title = seo.title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description)
    }
  }, [pathname])

  return null
}

function PageLoadingFallback() {
  return (
    <div className="si-page-loader" role="status" aria-label="Loading page">
      <div className="si-page-loader__ring" aria-hidden="true" />
      <span className="si-page-loader__label">SHIVJAL INFRA</span>
    </div>
  )
}

function RoutePlaceholderView({ title }: { title: string }) {
  return (
    <PageShell>
      <Section surface="navy" spacing="spacious" ambient gridOverlay>
        <Container narrow>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <Badge tone="gold">Route Shell Active</Badge>
            </div>
            <SectionHeading
              as="h1"
              eyebrow="SHIVJAL INFRA"
              title={title}
              subtitle={`Smooth navigation verified for ${title}. Full page implementation will be completed in the upcoming step.`}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', paddingTop: '0.5rem' }}>
              <LinkButton to="/" variant="primary" showArrow>
                Back to Homepage
              </LinkButton>
              <LinkButton to="/contact" variant="outline">
                Contact Us
              </LinkButton>
            </div>
          </div>
        </Container>
      </Section>
    </PageShell>
  )
}

const COMPLETED_PATHS = new Set([
  '/',
  '/about',
  '/services',
  '/projects',
  '/properties',
  '/gallery',
  '/reviews',
  '/contact',
])
const REMAINING_PLACEHOLDER_ROUTES = SITE_ROUTES.filter((r) => !COMPLETED_PATHS.has(r.path))

function AnimatedRoutes() {
  const location = useLocation()
  const reducedMotion = usePrefersReducedMotion()

  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/properties" element={<PropertiesPage />} />
            <Route path="/properties/:slug" element={<PropertyDetailPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {REMAINING_PLACEHOLDER_ROUTES.map((route) => (
              <Route
                key={route.key}
                path={route.path}
                element={<RoutePlaceholderView title={route.label} />}
              />
            ))}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </Suspense>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollProgressBar />
      <ArchitecturalCursorGlow />
      <ScrollAndSeoSync />
      <AnimatedRoutes />
    </BrowserRouter>
  )
}

export default App
