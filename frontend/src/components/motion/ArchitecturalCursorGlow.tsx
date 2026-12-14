import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '@/hooks'

function hasFinePointer(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

/** Subtle desktop-only radial champagne-gold ambient glow tracking pointer movement smoothly. */
export function ArchitecturalCursorGlow() {
  const reducedMotion = usePrefersReducedMotion()
  const [enabled, setEnabled] = useState(false)

  const pointerX = useMotionValue(-400)
  const pointerY = useMotionValue(-400)

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 })

  useEffect(() => {
    if (reducedMotion || !hasFinePointer()) {
      return
    }

    const activate = () => setEnabled(true)
    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      pointerX.set(event.clientX - 180)
      pointerY.set(event.clientY - 180)
      if (!enabled) activate()
    }

    const handleLeave = () => {
      setEnabled(false)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [enabled, pointerX, pointerY, reducedMotion])

  if (reducedMotion || !enabled) return null

  return (
    <motion.div
      className="si-cursor-glow"
      style={{ x: smoothX, y: smoothY }}
      aria-hidden="true"
    />
  )
}
