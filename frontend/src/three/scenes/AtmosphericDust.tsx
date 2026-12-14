import { Sparkles } from '@react-three/drei'

export interface AtmosphericDustProps {
  reducedMotion: boolean
  isMobile: boolean
}

/** Subtle champagne-gold and warm-ivory atmospheric particles for architectural depth. */
export function AtmosphericDust({ reducedMotion, isMobile }: AtmosphericDustProps) {
  return (
    <Sparkles
      count={isMobile ? 18 : 38}
      scale={[14, 8, 10]}
      position={[2, 1.8, 0]}
      size={isMobile ? 1.5 : 1.9}
      speed={reducedMotion ? 0 : 0.16}
      opacity={0.34}
      color="#e8d0a3"
    />
  )
}
