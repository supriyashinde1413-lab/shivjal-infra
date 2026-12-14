import { ContactShadows } from '@react-three/drei'
import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

export type MasterplanZoneId = 'tower' | 'pavilion' | 'courtyard'

export interface MasterplanDioramaProps {
  lightingMode: 'dusk' | 'daylight'
  selectedZone: MasterplanZoneId
  onSelectZone: (zone: MasterplanZoneId) => void
  categoryFocus?: 'Residential' | 'Commercial' | 'Mixed-Use'
}

const TREE_POSITIONS: ReadonlyArray<[number, number, number]> = [
  [-4.8, 0.25, -2.6],
  [-4.4, 0.25, 2.8],
  [4.8, 0.25, 2.7],
  [5.1, 0.25, -1.8],
  [-2.6, 0.25, 3.6],
  [2.5, 0.25, 3.7],
]

/** Architectural scale-model masterplan diorama with selectable zones (concept study). */
export function MasterplanDiorama({
  lightingMode,
  selectedZone,
  onSelectZone,
  categoryFocus = 'Residential',
}: MasterplanDioramaProps) {
  const isDusk = lightingMode === 'dusk'

  const materials = useMemo(() => {
    const baseSlate = new THREE.MeshStandardMaterial({
      color: isDusk ? '#132036' : '#d8d0c3',
      roughness: 0.82,
      metalness: 0.08,
    })

    const podiumStone = new THREE.MeshStandardMaterial({
      color: isDusk ? '#E8DED0' : '#F8F5EF',
      roughness: 0.62,
      metalness: 0.04,
    })

    const towerBody = new THREE.MeshStandardMaterial({
      color: '#17263B',
      roughness: 0.55,
      metalness: 0.18,
    })

    const goldAccent = new THREE.MeshStandardMaterial({
      color: '#D4AF75',
      roughness: 0.25,
      metalness: 0.85,
    })

    const glass = new THREE.MeshPhysicalMaterial({
      color: isDusk ? '#1c3557' : '#6c89ad',
      roughness: 0.09,
      metalness: 0.14,
      transparent: true,
      opacity: 0.84,
      reflectivity: 0.9,
    })

    const interiorGlow = new THREE.MeshStandardMaterial({
      color: '#f8ebd2',
      emissive: '#d4af75',
      emissiveIntensity: isDusk ? 0.72 : 0.12,
      roughness: 0.5,
    })

    const water = new THREE.MeshStandardMaterial({
      color: isDusk ? '#0a1628' : '#355475',
      roughness: 0.12,
      metalness: 0.78,
    })

    const foliage = new THREE.MeshStandardMaterial({
      color: isDusk ? '#263b3a' : '#536d5d',
      roughness: 0.88,
    })

    return { baseSlate, podiumStone, towerBody, goldAccent, glass, interiorGlow, water, foliage }
  }, [isDusk])

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose())
    }
  }, [materials])

  const towerFloors = categoryFocus === 'Commercial' ? 12 : categoryFocus === 'Mixed-Use' ? 10 : 8
  const floorHeight = 0.44

  return (
    <group position={[0, -1.0, 0]}>
      {/* Site Masterplan Base */}
      <mesh position={[0, -0.15, 0]} receiveShadow>
        <boxGeometry args={[13.5, 0.3, 10.5]} />
        <primitive object={materials.baseSlate} attach="material" />
      </mesh>

      {/* Perimeter Champagne Gold Scale-Model Frame */}
      <mesh position={[0, 0.01, 5.24]}>
        <boxGeometry args={[13.52, 0.03, 0.04]} />
        <primitive object={materials.goldAccent} attach="material" />
      </mesh>
      <mesh position={[0, 0.01, -5.24]}>
        <boxGeometry args={[13.52, 0.03, 0.04]} />
        <primitive object={materials.goldAccent} attach="material" />
      </mesh>

      {/* Main Architectural Podium */}
      <mesh position={[0, 0.09, -0.2]} receiveShadow castShadow>
        <boxGeometry args={[9.4, 0.18, 6.8]} />
        <primitive object={materials.podiumStone} attach="material" />
      </mesh>

      {/* Zone 1: Primary Tower Wing */}
      <group
        position={[1.8, 0.18, -0.6]}
        onClick={(e) => {
          e.stopPropagation()
          onSelectZone('tower')
        }}
      >
        <mesh position={[0, (towerFloors * floorHeight) / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.6, towerFloors * floorHeight, 2.1]} />
          <primitive object={materials.towerBody} attach="material" />
        </mesh>

        <mesh position={[0, (towerFloors * floorHeight) / 2, 0]}>
          <boxGeometry args={[2.84, towerFloors * floorHeight - 0.1, 2.34]} />
          <primitive object={materials.glass} attach="material" />
        </mesh>

        {Array.from({ length: towerFloors }, (_, i) => (
          <group key={i} position={[0, 0.22 + i * floorHeight, 0]}>
            {i % 2 === 0 && (
              <mesh position={[0, 0.14, 0]}>
                <boxGeometry args={[2.72, 0.16, 2.22]} />
                <primitive object={materials.interiorGlow} attach="material" />
              </mesh>
            )}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[3.15, 0.06, 2.6]} />
              <primitive object={materials.podiumStone} attach="material" />
            </mesh>
          </group>
        ))}

        {/* Highlight Ring when Selected */}
        {selectedZone === 'tower' && (
          <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[2.15, 2.32, 4]} />
            <meshBasicMaterial color="#D4AF75" />
          </mesh>
        )}
      </group>

      {/* Zone 2: Secondary Pavilion Wing */}
      <group
        position={[-2.15, 0.18, -0.3]}
        onClick={(e) => {
          e.stopPropagation()
          onSelectZone('pavilion')
        }}
      >
        <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.7, 2.3, 2.4]} />
          <primitive object={materials.towerBody} attach="material" />
        </mesh>
        <mesh position={[0, 1.15, 0]}>
          <boxGeometry args={[2.9, 2.18, 2.58]} />
          <primitive object={materials.glass} attach="material" />
        </mesh>
        <mesh position={[0, 1.05, 0]}>
          <boxGeometry args={[2.76, 1.45, 2.46]} />
          <primitive object={materials.interiorGlow} attach="material" />
        </mesh>
        <mesh position={[0, 2.34, 0]} castShadow>
          <boxGeometry args={[3.35, 0.12, 2.95]} />
          <primitive object={materials.podiumStone} attach="material" />
        </mesh>
        <mesh position={[0, 2.42, 0]}>
          <boxGeometry args={[3.38, 0.04, 2.98]} />
          <primitive object={materials.goldAccent} attach="material" />
        </mesh>

        {selectedZone === 'pavilion' && (
          <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[2.1, 2.26, 4]} />
            <meshBasicMaterial color="#D4AF75" />
          </mesh>
        )}
      </group>

      {/* Zone 3: Reflecting Water Courtyard */}
      <group
        position={[0, 0.19, 1.85]}
        onClick={(e) => {
          e.stopPropagation()
          onSelectZone('courtyard')
        }}
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[6.8, 2.15]} />
          <primitive object={materials.water} attach="material" />
        </mesh>
        <mesh position={[0, 0.02, 1.1]}>
          <boxGeometry args={[6.95, 0.06, 0.08]} />
          <primitive
            object={selectedZone === 'courtyard' ? materials.goldAccent : materials.podiumStone}
            attach="material"
          />
        </mesh>
      </group>

      {/* Minimal Architectural Landscape Massing */}
      {TREE_POSITIONS.map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]}>
          <mesh position={[0, 0.35, 0]} castShadow>
            <coneGeometry args={[0.38, 0.85, 12]} />
            <primitive object={materials.foliage} attach="material" />
          </mesh>
        </group>
      ))}

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={isDusk ? 0.45 : 0.25}
        scale={16}
        blur={2}
        far={8}
        color="#0b1322"
      />
    </group>
  )
}
