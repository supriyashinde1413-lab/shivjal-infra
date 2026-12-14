import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

export interface CinematicCameraRigProps {
  reducedMotion: boolean
}

const TARGET_LOOK_AT = new THREE.Vector3(0.45, 0.95, 0)

/** Smooth entrance dolly, ambient drift, and damped pointer parallax for the hero camera. */
export function CinematicCameraRig({ reducedMotion }: CinematicCameraRigProps) {
  const elapsedRef = useRef(0)

  useFrame((state, delta) => {
    const cam = state.camera

    if (reducedMotion) {
      cam.position.set(8.6, 3.3, 12.2)
      cam.lookAt(TARGET_LOOK_AT)
      return
    }

    elapsedRef.current += delta
    const introT = Math.min(elapsedRef.current / 2.2, 1)
    const introEase = 1 - Math.pow(1 - introT, 3)

    // Smooth dolly from wider elevated angle into hero composition
    const baseX = THREE.MathUtils.lerp(10.8, 8.6, introEase)
    const baseY = THREE.MathUtils.lerp(4.6, 3.25, introEase)
    const baseZ = THREE.MathUtils.lerp(14.4, 12.1, introEase)

    // Subtle ambient architectural orbit & pointer parallax
    const driftX = Math.sin(elapsedRef.current * 0.24) * 0.32
    const driftY = Math.cos(elapsedRef.current * 0.18) * 0.14
    const pointerX = state.pointer.x * 0.55
    const pointerY = state.pointer.y * 0.28

    const desiredX = baseX + driftX + pointerX
    const desiredY = baseY + driftY + pointerY
    const desiredZ = baseZ

    const smoothing = 1 - Math.exp(-delta * 2.4)
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, desiredX, smoothing)
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, desiredY, smoothing)
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, desiredZ, smoothing)
    cam.lookAt(TARGET_LOOK_AT)
  })

  return null
}
