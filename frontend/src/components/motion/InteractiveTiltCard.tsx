import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'
import { usePrefersReducedMotion } from '@/hooks'

export interface InteractiveTiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
}

/** Subtle 3D perspective tilt wrapper for interactive architectural service cards. */
export function InteractiveTiltCard({
  children,
  className = '',
  maxTilt = 4.5,
}: InteractiveTiltCardProps) {
  const reducedMotion = usePrefersReducedMotion()
  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)

  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 24 })
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 24 })

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt])
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt])

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    pointerX.set((event.clientX - rect.left) / rect.width)
    pointerY.set((event.clientY - rect.top) / rect.height)
  }

  const handleMouseLeave = () => {
    pointerX.set(0.5)
    pointerY.set(0.5)
  }

  if (reducedMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <div style={{ perspective: '1000px' }} className={className}>
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          height: '100%',
          width: '100%',
          display: 'flex',
        }}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </motion.div>
    </div>
  )
}
