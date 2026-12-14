import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Container } from '@/components/ui'
import { usePrefersReducedMotion } from '@/hooks'

export interface PageHeroProps {
  eyebrow: string
  title: string
  subtitle: string
  backgroundImage?: string
  backgroundAlt?: string
  imageCaption?: string
  actions?: ReactNode
}

const EASE = [0.22, 1, 0.36, 1] as const

/** Cinematic Midnight Navy page banner with staggered editorial typography and architectural backdrop. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  backgroundImage,
  backgroundAlt = '',
  imageCaption,
  actions,
}: PageHeroProps) {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section className="si-page-hero" aria-label={title}>
      {backgroundImage && (
        <motion.div
          className="si-page-hero__bg"
          initial={reducedMotion ? false : { scale: 1.07, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.34 }}
          transition={{ duration: reducedMotion ? 0.01 : 1.1, ease: EASE }}
        >
          <img
            src={backgroundImage}
            alt={backgroundAlt}
            className={['si-page-hero__img', !reducedMotion ? 'si-page-hero__img--breathe' : '']
              .filter(Boolean)
              .join(' ')}
          />
        </motion.div>
      )}

      <div className="si-page-hero__scrim" aria-hidden="true" />
      <div className="si-page-hero__grid" aria-hidden="true" />

      <Container>
        <div className="si-page-hero__content">
          <motion.span
            className="eyebrow"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.65, ease: EASE }}
          >
            {eyebrow}
          </motion.span>

          <h1 className="si-page-hero__title">
            <motion.span
              style={{ display: 'block' }}
              initial={reducedMotion ? false : { y: '24%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: reducedMotion ? 0.01 : 0.8, delay: 0.1, ease: EASE }}
            >
              {title}
            </motion.span>
          </h1>

          <motion.p
            className="si-page-hero__subtitle"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.75, delay: 0.22, ease: EASE }}
          >
            {subtitle}
          </motion.p>

          {actions && (
            <motion.div
              className="si-page-hero__actions"
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.01 : 0.7, delay: 0.34, ease: EASE }}
            >
              {actions}
            </motion.div>
          )}
        </div>
      </Container>

      {imageCaption && <span className="si-page-hero__caption">{imageCaption}</span>}
    </section>
  )
}
