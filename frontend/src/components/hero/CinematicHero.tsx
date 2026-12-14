import { Compass } from 'lucide-react'
import { motion } from 'framer-motion'
import { lazy, Suspense, useState } from 'react'
import { Container, LinkButton } from '@/components/ui'
import { usePrefersReducedMotion } from '@/hooks'
import { WebGLErrorBoundary } from '@/three/WebGLErrorBoundary'

const HeroArchitecturalCanvas = lazy(() => import('@/three/scenes/HeroArchitecturalCanvas'))

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const

function supportsWebGL(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

export interface CinematicHeroProps {
  scrollTargetId?: string
}

/** Full-screen architectural 3D hero with staggered editorial typography and motion-safe fallbacks. */
export function CinematicHero({ scrollTargetId = 'hero-next-section' }: CinematicHeroProps) {
  const reducedMotion = usePrefersReducedMotion()
  const [webglAvailable] = useState(() => supportsWebGL())
  const [sceneReady, setSceneReady] = useState(false)

  const handleScrollDown = () => {
    const target = document.getElementById(scrollTargetId)
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    }
  }

  return (
    <section className="si-hero" aria-label="SHIVJAL INFRA Hero">
      {/* Subtle Ambient Background Glow */}
      <motion.div
        className="si-hero__ambient-glow"
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : {
                scale: [1, 1.05, 1],
                opacity: [0.85, 1, 0.85],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Signature 3D Architectural Visualization Layer */}
      <motion.div
        className="si-hero__canvas-layer"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: sceneReady || !webglAvailable ? 1 : 0 }}
        transition={{ duration: reducedMotion ? 0.01 : 1.15, ease: ARCHITECTURAL_EASE }}
      >
        {webglAvailable ? (
          <WebGLErrorBoundary fallback={<div className="si-hero__fallback" aria-hidden="true" />}>
            <Suspense fallback={<div className="si-hero__fallback" aria-hidden="true" />}>
              <HeroArchitecturalCanvas
                reducedMotion={reducedMotion}
                onReady={() => setSceneReady(true)}
              />
            </Suspense>
          </WebGLErrorBoundary>
        ) : (
          <div className="si-hero__fallback" aria-hidden="true" />
        )}
      </motion.div>

      {/* Directional Legibility Scrim */}
      <div className="si-hero__scrim" aria-hidden="true" />

      {/* Editorial Hero Content */}
      <Container>
        <div className="si-hero__content">
          <motion.span
            className="eyebrow"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.7, ease: ARCHITECTURAL_EASE }}
          >
            Shivjal Infra
          </motion.span>

          <h1 className="si-hero__title">
            <span className="si-hero__line-mask">
              <motion.span
                style={{ display: 'block' }}
                initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.85,
                  delay: reducedMotion ? 0 : 0.12,
                  ease: ARCHITECTURAL_EASE,
                }}
              >
                BUILDING DREAMS.
              </motion.span>
            </span>

            <span className="si-hero__line-mask">
              <motion.span
                className="si-hero__title-accent"
                style={{ display: 'block' }}
                initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.85,
                  delay: reducedMotion ? 0 : 0.24,
                  ease: ARCHITECTURAL_EASE,
                }}
              >
                CREATING LANDMARKS.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="si-hero__subtitle"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0.01 : 0.75,
              delay: reducedMotion ? 0 : 0.38,
              ease: ARCHITECTURAL_EASE,
            }}
          >
            Discover a better way to experience real estate with Shivjal Infra.
          </motion.p>

          <motion.div
            className="si-hero__actions"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0.01 : 0.75,
              delay: reducedMotion ? 0 : 0.52,
              ease: ARCHITECTURAL_EASE,
            }}
          >
            <LinkButton to="/projects" variant="primary" size="lg" showArrow>
              EXPLORE PROJECTS
            </LinkButton>
            <LinkButton to="/contact" variant="outline" size="lg">
              CONTACT US
            </LinkButton>
          </motion.div>
        </div>
      </Container>

      {/* Smooth Scroll Cue */}
      <button
        type="button"
        className="si-hero__scroll"
        onClick={handleScrollDown}
        aria-label="Scroll to explore below hero"
      >
        <span className="si-hero__scroll-track" aria-hidden="true">
          <motion.span
            className="si-hero__scroll-runner"
            animate={reducedMotion ? undefined : { x: [-18, 48] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
        <span>Scroll to Explore</span>
      </button>

      {/* Honest 3D Concept Attribution (never misrepresents an unrelated project) */}
      <div className="si-hero__concept-tag" aria-label="3D Architectural Concept Study">
        <Compass size={13} color="var(--color-champagne-gold)" aria-hidden="true" />
        <span>Architectural Concept · 3D Massing Study</span>
      </div>
    </section>
  )
}
