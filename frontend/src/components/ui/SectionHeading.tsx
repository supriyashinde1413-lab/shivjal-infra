import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '@/hooks'

export interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  withRule?: boolean
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}

/** Editorial heading lockup with optional eyebrow, subtitle, and champagne-gold rule. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  withRule = true,
  as: HeadingTag = 'h2',
  className = '',
}: SectionHeadingProps) {
  const reducedMotion = usePrefersReducedMotion()
  const classes = ['si-heading', align === 'center' ? 'si-heading--center' : '', className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes}>
      {eyebrow && <span className="si-heading__eyebrow">{eyebrow}</span>}
      <HeadingTag className="si-heading__title">{title}</HeadingTag>
      {subtitle && <p className="si-heading__subtitle">{subtitle}</p>}
      {withRule && (
        <motion.span
          className="si-heading__rule"
          aria-hidden="true"
          style={{ transformOrigin: align === 'center' ? 'center' : 'left' }}
          initial={reducedMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.75, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </div>
  )
}
