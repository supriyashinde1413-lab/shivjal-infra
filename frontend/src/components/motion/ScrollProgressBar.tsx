import { motion, useScroll, useSpring } from 'framer-motion'
import { usePrefersReducedMotion } from '@/hooks'

/** Subtle 2px champagne-gold reading progress hairline fixed at the top edge of the viewport. */
export function ScrollProgressBar() {
  const reducedMotion = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  })

  if (reducedMotion) return null

  return <motion.div className="si-scroll-progress" style={{ scaleX }} aria-hidden="true" />
}
