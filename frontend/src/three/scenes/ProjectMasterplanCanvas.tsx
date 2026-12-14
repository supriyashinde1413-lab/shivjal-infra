import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'
import { useDocumentVisible, useInViewport } from '@/hooks'
import { MasterplanDiorama, type MasterplanZoneId } from '@/three/models/MasterplanDiorama'

export type MasterplanCameraPreset = 'perspective' | 'aerial' | 'courtyard'

export interface ProjectMasterplanCanvasProps {
  cameraPreset: MasterplanCameraPreset
  lightingMode: 'dusk' | 'daylight'
  selectedZone: MasterplanZoneId
  onSelectZone: (zone: MasterplanZoneId) => void
  categoryFocus?: 'Residential' | 'Commercial' | 'Mixed-Use'
  reducedMotion: boolean
}

const CAMERA_PRESETS: Record<MasterplanCameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  perspective: { pos: [10.2, 5.4, 10.6], target: [0, 0.8, 0] },
  aerial: { pos: [0.2, 14.2, 7.6], target: [0, 0, 0] },
  courtyard: { pos: [-6.4, 2.9, 8.8], target: [0.3, 0.6, 0.3] },
}

function PresetCameraController({
  preset,
  reducedMotion,
}: {
  preset: MasterplanCameraPreset
  reducedMotion: boolean
}) {
  const prevPresetRef = useRef<MasterplanCameraPreset>(preset)
  const transitioningRef = useRef(false)
  const targetVec = useRef(new THREE.Vector3(...CAMERA_PRESETS[preset].pos))

  useFrame((state, delta) => {
    if (prevPresetRef.current !== preset) {
      prevPresetRef.current = preset
      targetVec.current.set(...CAMERA_PRESETS[preset].pos)
      if (reducedMotion) {
        state.camera.position.copy(targetVec.current)
        state.camera.lookAt(...CAMERA_PRESETS[preset].target)
        transitioningRef.current = false
      } else {
        transitioningRef.current = true
      }
    }

    if (!transitioningRef.current) return

    const smooth = 1 - Math.exp(-delta * 4.5)
    state.camera.position.lerp(targetVec.current, smooth)
    state.camera.lookAt(...CAMERA_PRESETS[preset].target)

    if (state.camera.position.distanceTo(targetVec.current) < 0.08) {
      transitioningRef.current = false
    }
  })

  return null
}

/** Interactive 3D architectural masterplan and aerial viewer with camera and lighting controls. */
export default function ProjectMasterplanCanvas({
  cameraPreset,
  lightingMode,
  selectedZone,
  onSelectZone,
  categoryFocus,
  reducedMotion,
}: ProjectMasterplanCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const inViewport = useInViewport(containerRef)
  const docVisible = useDocumentVisible()
  const isActive = inViewport && docVisible
  const isDusk = lightingMode === 'dusk'

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%' }}>
      <Canvas
        frameloop={isActive ? 'always' : 'demand'}
        shadows
        dpr={[1, 1.65]}
      camera={{
        fov: 38,
        near: 0.1,
        far: 100,
        position: CAMERA_PRESETS.perspective.pos,
      }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: isDusk ? 1.05 : 1.0,
      }}
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <color attach="background" args={[isDusk ? '#101B2D' : '#DFE4EA']} />
      <fog attach="fog" args={[isDusk ? '#101B2D' : '#DFE4EA', 18, 42]} />

      <hemisphereLight
        args={[isDusk ? '#8ba7cc' : '#ffffff', isDusk ? '#0c1423' : '#c6beb0', isDusk ? 0.65 : 0.9]}
      />
      <directionalLight
        position={[11, 14, 9]}
        intensity={isDusk ? 2.4 : 2.8}
        color={isDusk ? '#ffe4bc' : '#fffaf0'}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
      />

      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={isDusk ? 2.2 : 1.8}
          color={isDusk ? '#f3d296' : '#ffffff'}
          scale={[10, 4, 1]}
          position={[6, 7, 5]}
        />
      </Environment>

      <Suspense fallback={null}>
        <PresetCameraController preset={cameraPreset} reducedMotion={reducedMotion} />
        <MasterplanDiorama
          lightingMode={lightingMode}
          selectedZone={selectedZone}
          onSelectZone={onSelectZone}
          categoryFocus={categoryFocus}
        />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableDamping={!reducedMotion}
        dampingFactor={0.07}
        autoRotate={!reducedMotion && isActive}
        autoRotateSpeed={0.35}
        minPolarAngle={0.22}
        maxPolarAngle={Math.PI / 2 - 0.1}
        minDistance={7}
        maxDistance={21}
      />
    </Canvas>
    </div>
  )
}
