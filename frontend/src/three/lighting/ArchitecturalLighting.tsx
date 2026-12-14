import { Environment, Lightformer } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

export interface ArchitecturalLightingProps {
  reducedMotion: boolean
}

/** Studio golden-hour and midnight-sky lighting rig for the architectural concept scene. */
export function ArchitecturalLighting({ reducedMotion }: ArchitecturalLightingProps) {
  const keyLightRef = useRef<THREE.DirectionalLight>(null)
  const rimLightRef = useRef<THREE.PointLight>(null)
  const elapsedRef = useRef(0)

  useFrame((_, delta) => {
    if (!keyLightRef.current || !rimLightRef.current) return

    if (reducedMotion) {
      keyLightRef.current.intensity = 2.65
      rimLightRef.current.intensity = 18
      return
    }

    elapsedRef.current += delta
    const reveal = Math.min(elapsedRef.current / 1.8, 1)
    const easedReveal = 1 - Math.pow(1 - reveal, 3)

    // Subtle golden-hour breath after the initial lighting reveal
    const pulse = Math.sin(elapsedRef.current * 0.45) * 0.12
    keyLightRef.current.intensity = (2.65 + pulse) * easedReveal
    rimLightRef.current.intensity = (18 + pulse * 4) * easedReveal
  })

  return (
    <>
      <color attach="background" args={['#101B2D']} />
      <fog attach="fog" args={['#101B2D', 15, 42]} />

      <hemisphereLight args={['#8aa4c8', '#0a1220', 0.65]} />

      <directionalLight
        ref={keyLightRef}
        position={[11, 13, 8]}
        intensity={reducedMotion ? 2.65 : 0.4}
        color="#ffe6c0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
        shadow-camera-near={2}
        shadow-camera-far={38}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={12}
        shadow-camera-bottom={-6}
      />

      <directionalLight position={[-10, 6, -8]} intensity={0.85} color="#4e70a0" />

      <pointLight
        ref={rimLightRef}
        position={[1.5, 1.8, 4.2]}
        intensity={reducedMotion ? 18 : 2}
        distance={16}
        decay={2}
        color="#d4af75"
      />

      {/* Procedural studio HDR environment rendered once at mount */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 4, 0.3, 0]}>
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#f5d59b"
            scale={[10, 4, 1]}
            position={[6, 6, 4]}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#f8f5ef"
            scale={[8, 2.5, 1]}
            position={[-6, 4, -4]}
          />
          <Lightformer
            form="ring"
            intensity={0.9}
            color="#35527a"
            scale={10}
            position={[0, 10, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>
    </>
  )
}
