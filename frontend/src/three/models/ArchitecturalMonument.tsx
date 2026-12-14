import { ContactShadows, MeshReflectorMaterial } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

export interface ArchitecturalMonumentProps {
  reducedMotion: boolean
  isMobile: boolean
}

const TOWER_FLOORS = 14
const PAVILION_FLOORS = 6
const FLOOR_HEIGHT = 0.48

/** Procedural luxury architectural massing (concept study — not a specific built project). */
export function ArchitecturalMonument({ reducedMotion, isMobile }: ArchitecturalMonumentProps) {
  const rootRef = useRef<THREE.Group>(null)
  const towerFinsRef = useRef<THREE.InstancedMesh>(null)
  const revealProgressRef = useRef(reducedMotion ? 1 : 0)
  const swayElapsedRef = useRef(0)

  const materials = useMemo(() => {
    const stoneDark = new THREE.MeshStandardMaterial({
      color: '#17263B',
      roughness: 0.72,
      metalness: 0.14,
    })

    const stoneIvory = new THREE.MeshStandardMaterial({
      color: '#E8DED0',
      roughness: 0.58,
      metalness: 0.06,
    })

    const champagneGold = new THREE.MeshStandardMaterial({
      color: '#D4AF75',
      roughness: 0.24,
      metalness: 0.88,
      envMapIntensity: 1.35,
    })

    const glassCurtain = new THREE.MeshPhysicalMaterial({
      color: '#1b304d',
      roughness: 0.08,
      metalness: 0.12,
      transmission: 0.28,
      transparent: true,
      opacity: 0.86,
      reflectivity: 0.9,
      envMapIntensity: 1.5,
    })

    const warmInterior = new THREE.MeshStandardMaterial({
      color: '#f7e6c4',
      emissive: '#d4af75',
      emissiveIntensity: 0.65,
      roughness: 0.45,
    })

    const softInterior = new THREE.MeshStandardMaterial({
      color: '#f8f5ef',
      emissive: '#e5c896',
      emissiveIntensity: 0.35,
      roughness: 0.6,
    })

    return { stoneDark, stoneIvory, champagneGold, glassCurtain, warmInterior, softInterior }
  }, [])

  // Dispose procedural materials on unmount to avoid GPU leaks
  useEffect(() => {
    return () => {
      Object.values(materials).forEach((mat) => mat.dispose())
    }
  }, [materials])

  // Populate vertical champagne-gold facade mullions via single InstancedMesh
  const finPositions = useMemo(() => {
    const positions: Array<{ x: number; y: number; z: number; scaleY: number }> = []
    const towerHeight = TOWER_FLOORS * FLOOR_HEIGHT
    const finCount = isMobile ? 8 : 12

    for (let i = 0; i < finCount; i++) {
      const t = i / (finCount - 1)
      const x = -1.35 + t * 2.7
      positions.push({ x, y: towerHeight / 2 + 0.52, z: 1.18, scaleY: towerHeight })
      positions.push({ x, y: towerHeight / 2 + 0.52, z: -1.18, scaleY: towerHeight })
    }
    return positions
  }, [isMobile])

  useEffect(() => {
    if (!towerFinsRef.current) return
    const dummy = new THREE.Object3D()
    finPositions.forEach((fin, idx) => {
      dummy.position.set(fin.x, fin.y, fin.z)
      dummy.scale.set(1, fin.scaleY, 1)
      dummy.updateMatrix()
      towerFinsRef.current!.setMatrixAt(idx, dummy.matrix)
    })
    towerFinsRef.current.instanceMatrix.needsUpdate = true
  }, [finPositions])

  useFrame((_, delta) => {
    if (!rootRef.current) return
    if (reducedMotion) {
      rootRef.current.position.y = -1.65
      rootRef.current.scale.y = 1
      rootRef.current.rotation.y = -0.42
      return
    }

    swayElapsedRef.current += delta
    if (revealProgressRef.current < 1) {
      revealProgressRef.current = Math.min(revealProgressRef.current + delta * 0.65, 1)
    }
    const eased = 1 - Math.pow(1 - revealProgressRef.current, 3)
    rootRef.current.position.y = -1.65 - (1 - eased) * 0.45
    rootRef.current.scale.y = 0.88 + eased * 0.12
    // Subtle sculptural architectural rotation
    rootRef.current.rotation.y = -0.42 + Math.sin(swayElapsedRef.current * 0.14) * 0.035
  })

  const towerFloors = useMemo(() => Array.from({ length: TOWER_FLOORS }, (_, i) => i), [])
  const pavilionFloors = useMemo(() => Array.from({ length: PAVILION_FLOORS }, (_, i) => i), [])

  return (
    <group ref={rootRef} position={[2.2, -1.65, -0.4]} rotation={[0, -0.42, 0]}>
      {/* Ground Architectural Plinth & Reflecting Courtyard */}
      <mesh position={[0, -0.14, 0]} receiveShadow>
        <boxGeometry args={[12.5, 0.28, 9.5]} />
        <primitive object={materials.stoneDark} attach="material" />
      </mesh>

      <mesh position={[0.4, 0.04, 0.3]} receiveShadow castShadow>
        <boxGeometry args={[8.4, 0.18, 6.2]} />
        <primitive object={materials.stoneIvory} attach="material" />
      </mesh>

      {/* Gold Perimeter Plinth Inlay */}
      <mesh position={[0.4, 0.135, 3.41]}>
        <boxGeometry args={[8.42, 0.03, 0.04]} />
        <primitive object={materials.champagneGold} attach="material" />
      </mesh>

      {/* Reflecting Water Basin (foreground terrace) */}
      <mesh position={[-1.4, 0.015, 2.55]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[7.2, 3.1]} />
        {isMobile ? (
          <meshStandardMaterial color="#0b1526" roughness={0.12} metalness={0.85} />
        ) : (
          <MeshReflectorMaterial
            blur={[260, 80]}
            resolution={512}
            mixBlur={0.9}
            mixStrength={26}
            roughness={0.22}
            depthScale={0.8}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.25}
            color="#0b1526"
            metalness={0.75}
            mirror={0.45}
          />
        )}
      </mesh>

      {/* Podium Entrance Lobby */}
      <group position={[0.2, 0.34, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[6.4, 0.44, 3.8]} />
          <primitive object={materials.stoneDark} attach="material" />
        </mesh>
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[5.9, 0.34, 3.4]} />
          <primitive object={materials.warmInterior} attach="material" />
        </mesh>
        <mesh position={[0, 0.23, 0]}>
          <boxGeometry args={[6.75, 0.06, 4.1]} />
          <primitive object={materials.champagneGold} attach="material" />
        </mesh>
      </group>

      {/* Primary Stepped Architectural Tower */}
      <group position={[1.15, 0, -0.35]}>
        {/* Structural Core */}
        <mesh
          position={[0, (TOWER_FLOORS * FLOOR_HEIGHT) / 2 + 0.52, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.55, TOWER_FLOORS * FLOOR_HEIGHT, 2.05]} />
          <primitive object={materials.stoneDark} attach="material" />
        </mesh>

        {/* Glass Curtain Wall Shell */}
        <mesh position={[0, (TOWER_FLOORS * FLOOR_HEIGHT) / 2 + 0.52, 0]}>
          <boxGeometry args={[2.82, TOWER_FLOORS * FLOOR_HEIGHT - 0.1, 2.3]} />
          <primitive object={materials.glassCurtain} attach="material" />
        </mesh>

        {/* Individual Floor Slabs, Balconies & Illuminated Interiors */}
        {towerFloors.map((floor) => {
          const y = 0.56 + floor * FLOOR_HEIGHT
          const isCrownSuite = floor >= TOWER_FLOORS - 2
          const isSetback = floor >= TOWER_FLOORS - 4
          const slabWidth = isSetback ? 2.75 : 3.22
          const slabDepth = isSetback ? 2.25 : 2.68

          return (
            <group key={floor} position={[0, y, 0]}>
              {/* Illuminated Interior Band */}
              {floor % 2 === 0 || isCrownSuite ? (
                <mesh position={[0, FLOOR_HEIGHT * 0.42, 0]}>
                  <boxGeometry args={[2.66, 0.22, 2.16]} />
                  <primitive
                    object={isCrownSuite ? materials.warmInterior : materials.softInterior}
                    attach="material"
                  />
                </mesh>
              ) : null}

              {/* Cantilevered Floor Slab */}
              <mesh castShadow receiveShadow>
                <boxGeometry args={[slabWidth, 0.075, slabDepth]} />
                <primitive object={materials.stoneIvory} attach="material" />
              </mesh>

              {/* Champagne Gold Balcony Fascia Trim */}
              <mesh position={[0, 0, slabDepth / 2 + 0.005]}>
                <boxGeometry args={[slabWidth + 0.02, 0.032, 0.02]} />
                <primitive object={materials.champagneGold} attach="material" />
              </mesh>
            </group>
          )
        })}

        {/* Instanced Vertical Gold Mullions */}
        <instancedMesh
          ref={towerFinsRef}
          args={[undefined, undefined, finPositions.length]}
          castShadow
        >
          <boxGeometry args={[0.032, 1, 0.055]} />
          <primitive object={materials.champagneGold} attach="material" />
        </instancedMesh>

        {/* Rooftop Architectural Crown & Pergola */}
        <group position={[0, TOWER_FLOORS * FLOOR_HEIGHT + 0.62, 0]}>
          <mesh castShadow>
            <boxGeometry args={[2.95, 0.14, 2.45]} />
            <primitive object={materials.stoneDark} attach="material" />
          </mesh>
          <mesh position={[0, 0.26, 0]}>
            <boxGeometry args={[2.2, 0.28, 1.75]} />
            <primitive object={materials.warmInterior} attach="material" />
          </mesh>
          <mesh position={[0, 0.46, 0]} castShadow>
            <boxGeometry args={[2.65, 0.08, 2.15]} />
            <primitive object={materials.champagneGold} attach="material" />
          </mesh>
        </group>
      </group>

      {/* Secondary Flanking Pavilion & Cantilevered Sky-Bridge */}
      <group position={[-1.85, 0, 0.35]}>
        <mesh
          position={[0, (PAVILION_FLOORS * FLOOR_HEIGHT) / 2 + 0.52, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.1, PAVILION_FLOORS * FLOOR_HEIGHT, 1.85]} />
          <primitive object={materials.stoneDark} attach="material" />
        </mesh>

        <mesh position={[0, (PAVILION_FLOORS * FLOOR_HEIGHT) / 2 + 0.52, 0]}>
          <boxGeometry args={[2.32, PAVILION_FLOORS * FLOOR_HEIGHT - 0.08, 2.04]} />
          <primitive object={materials.glassCurtain} attach="material" />
        </mesh>

        {pavilionFloors.map((floor) => {
          const y = 0.56 + floor * FLOOR_HEIGHT
          return (
            <group key={floor} position={[0, y, 0]}>
              {floor % 2 === 1 && (
                <mesh position={[0, FLOOR_HEIGHT * 0.42, 0]}>
                  <boxGeometry args={[2.16, 0.22, 1.9]} />
                  <primitive object={materials.warmInterior} attach="material" />
                </mesh>
              )}
              <mesh castShadow receiveShadow>
                <boxGeometry args={[2.56, 0.07, 2.28]} />
                <primitive object={materials.stoneIvory} attach="material" />
              </mesh>
              <mesh position={[0, 0, 1.15]}>
                <boxGeometry args={[2.58, 0.028, 0.02]} />
                <primitive object={materials.champagneGold} attach="material" />
              </mesh>
            </group>
          )
        })}

        {/* Sky-Deck Connector Bridge */}
        <group position={[1.48, PAVILION_FLOORS * FLOOR_HEIGHT + 0.32, -0.35]}>
          <mesh castShadow>
            <boxGeometry args={[1.65, 0.24, 0.95]} />
            <primitive object={materials.stoneIvory} attach="material" />
          </mesh>
          <mesh position={[0, 0.14, 0]}>
            <boxGeometry args={[1.68, 0.035, 0.98]} />
            <primitive object={materials.champagneGold} attach="material" />
          </mesh>
        </group>
      </group>

      {!isMobile && (
        <ContactShadows
          position={[0, 0.01, 0]}
          opacity={0.45}
          scale={18}
          blur={2.2}
          far={8}
          color="#060c16"
        />
      )}
    </group>
  )
}
