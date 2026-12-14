import { Canvas } from '@react-three/fiber'
import { Suspense, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useDocumentVisible, useInViewport } from '@/hooks'
import { ArchitecturalLighting } from '@/three/lighting/ArchitecturalLighting'
import { ArchitecturalMonument } from '@/three/models/ArchitecturalMonument'
import { AtmosphericDust } from './AtmosphericDust'
import { CinematicCameraRig } from './CinematicCameraRig'

export interface HeroArchitecturalCanvasProps {
  reducedMotion: boolean
  onReady?: () => void
}

/** Full-bleed R3F architectural visualization canvas with adaptive mobile/desktop quality. */
export default function HeroArchitecturalCanvas({
  reducedMotion,
  onReady,
}: HeroArchitecturalCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const inViewport = useInViewport(containerRef)
  const docVisible = useDocumentVisible()
  const isActive = inViewport && docVisible

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  )

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%' }}>
      <Canvas
        frameloop={isActive && !reducedMotion ? 'always' : 'demand'}
        shadows={!isMobile}
        dpr={isMobile ? [1, 1.35] : [1, 1.85]}
      camera={{
        fov: isMobile ? 44 : 36,
        near: 0.1,
        far: 100,
        position: [10.8, 4.6, 14.4],
      }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.06,
      }}
      onCreated={() => onReady?.()}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <Suspense fallback={null}>
        <ArchitecturalLighting reducedMotion={reducedMotion} />
        <CinematicCameraRig reducedMotion={reducedMotion} />
        <ArchitecturalMonument reducedMotion={reducedMotion} isMobile={isMobile} />
        <AtmosphericDust reducedMotion={reducedMotion} isMobile={isMobile} />
      </Suspense>
    </Canvas>
    </div>
  )
}
