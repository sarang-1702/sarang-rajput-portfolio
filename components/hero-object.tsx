'use client'

import { Component, useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

// Single monumental sculpted vertical ring dimensions (world units).
const RING_MAJOR = 2.0
const RING_TUBE = 0.21
const RING_OUTER_RADIUS = RING_MAJOR + RING_TUBE // 2.21
const FILLET_MAJOR = 1.775
const FILLET_TUBE = 0.014

// Camera framing constants — dynamically keeps the ring at ~84% of the
// constraining viewport dimension across desktop and tablet aspect ratios.
const HERO_FOV = 34
const TARGET_COVERAGE = 0.84
const SAFETY_MARGIN = 1.04
const TAN_HALF_FOV = Math.tan(THREE.MathUtils.degToRad(HERO_FOV / 2))

function calculateCameraBaseZ(width: number, height: number) {
  const aspect = width / Math.max(height, 1)
  const zHeight = RING_OUTER_RADIUS / (TARGET_COVERAGE * TAN_HALF_FOV)
  const zWidth = zHeight / Math.max(aspect, 0.4)
  return Math.max(zHeight, zWidth) * SAFETY_MARGIN
}

// Bake subtle periodic liquid-metal surface undulations once into a smooth
// torus geometry so specular reflections bend organically with zero per-frame
// vertex mutation or shader recompilation cost.
function createSculptedRingGeometry() {
  const geometry = new THREE.TorusGeometry(RING_MAJOR, RING_TUBE, 96, 220)
  const positions = geometry.attributes.position
  const v = new THREE.Vector3()

  for (let i = 0; i < positions.count; i++) {
    v.fromBufferAttribute(positions, i)
    const u = Math.atan2(v.y, v.x) // circumferential angle
    const radialDist = Math.hypot(v.x, v.y)
    if (radialDist === 0) continue

    const ux = v.x / radialDist
    const uy = v.y / radialDist
    const dr = radialDist - RING_MAJOR
    const theta = Math.atan2(v.z, dr) // cross-section angle

    // Gentle periodic harmonics — reads as forged liquid chrome, never noisy.
    const swell =
      1 +
      0.085 * Math.sin(u * 2 + 0.5) +
      0.045 * Math.cos(u * 3 - 0.9) +
      0.03 * Math.sin(u * 5 + theta * 2)
    const zWave = 0.036 * Math.sin(u * 2 - 0.4) + 0.018 * Math.cos(u * 4 + 0.7)

    const nextRadial = RING_MAJOR + dr * swell
    v.x = ux * nextRadial
    v.y = uy * nextRadial
    v.z = v.z * swell + zWave

    positions.setXYZ(i, v.x, v.y, v.z)
  }

  geometry.computeVertexNormals()
  return geometry
}

function SculptureAndRig({
  scrollProgressRef,
}: {
  scrollProgressRef: MutableRefObject<number>
}) {
  const { camera, size } = useThree()
  const assemblyRef = useRef<THREE.Group>(null)
  const ringMeshRef = useRef<THREE.Mesh>(null)
  const filletMeshRef = useRef<THREE.Mesh>(null)
  const keyLightRef = useRef<THREE.DirectionalLight>(null)

  const entranceRef = useRef(0)
  const smoothedPointer = useRef({ x: 0, y: 0 })
  const smoothedScroll = useRef(0)

  const ringGeometry = useMemo(() => createSculptedRingGeometry(), [])
  const filletGeometry = useMemo(
    () => new THREE.TorusGeometry(FILLET_MAJOR, FILLET_TUBE, 16, 180),
    [],
  )

  useEffect(() => {
    return () => {
      ringGeometry.dispose()
      filletGeometry.dispose()
    }
  }, [ringGeometry, filletGeometry])

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const elapsed = state.clock.elapsedTime
    const damp = 1 - Math.exp(-delta * 2.4)

    // Smooth initial reveal (0 -> 1 over ~1.45s, poised settle).
    if (entranceRef.current < 1) {
      entranceRef.current = Math.min(1, entranceRef.current + delta / 1.45)
    }
    const easeReveal = 1 - Math.pow(1 - entranceRef.current, 3)

    // Smooth pointer and scroll inputs without React state updates.
    smoothedPointer.current.x += (state.pointer.x - smoothedPointer.current.x) * damp
    smoothedPointer.current.y += (state.pointer.y - smoothedPointer.current.y) * damp

    const targetScroll = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1)
    smoothedScroll.current += (targetScroll - smoothedScroll.current) * (1 - Math.exp(-delta * 5.2))
    const p = smoothedScroll.current

    // Dynamic responsive camera distance + proportional scroll dolly through aperture.
    const zBase = calculateCameraBaseZ(size.width, size.height)
    const targetCamZ = zBase * (1 - 0.28 * p)
    const targetCamX = smoothedPointer.current.x * 0.26 * (1 - p * 0.5)
    const targetCamY = smoothedPointer.current.y * 0.16 * (1 - p * 0.5)

    camera.position.x = targetCamX
    camera.position.y = targetCamY
    camera.position.z += (targetCamZ - camera.position.z) * (1 - Math.exp(-delta * 6.5))
    camera.lookAt(0, 0, 0)

    // Heavy, museum-suspended breathing motion + reveal settle + scroll tilt.
    if (assemblyRef.current) {
      const revealScale = 0.92 + 0.08 * easeReveal
      const scrollScale = 1 + 0.14 * p
      assemblyRef.current.scale.setScalar(revealScale * scrollScale)

      const revealYaw = -0.26 * (1 - easeReveal)
      const idleYaw = Math.sin(elapsed * 0.52) * 0.085
      const idlePitch = Math.cos(elapsed * 0.4) * 0.042
      const idleFloat = Math.sin(elapsed * 0.46) * 0.032

      assemblyRef.current.rotation.y =
        revealYaw + idleYaw + smoothedPointer.current.x * 0.13 + p * 0.22
      assemblyRef.current.rotation.x =
        idlePitch - smoothedPointer.current.y * 0.085 - p * 0.09
      assemblyRef.current.position.y = idleFloat
    }

    // Ultra-subtle counter-phase sheen alignment on the burnt-copper inner fillet.
    if (filletMeshRef.current) {
      filletMeshRef.current.rotation.y = -Math.sin(elapsed * 0.44) * 0.03
      filletMeshRef.current.rotation.z = Math.sin(elapsed * 0.28) * 0.04
    }

    // Controlled specular sweep across the liquid-chrome surface.
    if (keyLightRef.current) {
      const sweepBoost = (1 - easeReveal) * 3.8
      keyLightRef.current.position.set(
        Math.sin(elapsed * 0.34) * 4.4 + 1.4 - sweepBoost,
        Math.cos(elapsed * 0.26) * 1.6 + 3.4,
        6.2,
      )
    }
  })

  return (
    <>
      <ambientLight intensity={0.14} color="#aeb4b7" />
      <directionalLight
        ref={keyLightRef}
        position={[3.5, 4.2, 6.2]}
        intensity={2.9}
        color="#f5f5f1"
      />
      <directionalLight position={[-5.5, 1.2, 2.8]} intensity={1.1} color="#aeb4b7" />
      <directionalLight position={[4.8, -3.6, 2.4]} intensity={1.65} color="#a65e3f" />

      <group ref={assemblyRef}>
        <mesh ref={ringMeshRef} geometry={ringGeometry}>
          <meshPhysicalMaterial
            color="#d8dcdb"
            metalness={1}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.045}
            reflectivity={1}
            envMapIntensity={2.15}
          />
        </mesh>

        <mesh ref={filletMeshRef} geometry={filletGeometry} position={[0, 0, 0.02]}>
          <meshPhysicalMaterial
            color="#c58a68"
            metalness={0.98}
            roughness={0.2}
            clearcoat={0.65}
            clearcoatRoughness={0.14}
            emissive="#713d2c"
            emissiveIntensity={0.24}
            envMapIntensity={1.65}
          />
        </mesh>
      </group>

      {/* High-contrast studio reflection rig: obsidian negative-fill voids +
          sharp liquid-silver softboxes + one narrow burnt-copper rim strip. */}
      <Environment resolution={512} frames={1}>
        <group>
          {/* Deep obsidian negative-fill planes for dramatic black bands */}
          <Lightformer form="rect" intensity={0} position={[0, 0, 8]} scale={[20, 20, 1]} color="#000000" />
          <Lightformer
            form="rect"
            intensity={0}
            position={[0, -7, 0]}
            rotation-x={-Math.PI / 2}
            scale={[24, 24, 1]}
            color="#000000"
          />

          {/* Primary diagonal liquid-silver reflection ribbon */}
          <Lightformer
            form="rect"
            intensity={6.2}
            position={[-6, 4.5, 1.5]}
            rotation={[0.25, Math.PI / 2.6, 0.38]}
            scale={[14, 1.6, 1]}
            color="#f5f5f1"
          />

          {/* Secondary cool titanium counter-reflection */}
          <Lightformer
            form="rect"
            intensity={4.1}
            position={[6.5, -2.5, 2]}
            rotation={[-0.2, -Math.PI / 2.4, -0.3]}
            scale={[12, 1.35, 1]}
            color="#c9d0d2"
          />

          {/* Back rim crescent ring separating the outer bevel from obsidian */}
          <Lightformer
            form="ring"
            intensity={2.8}
            position={[0, 0.4, -8]}
            scale={7.5}
            color="#e5e8e7"
          />

          {/* Narrow ivory overhead highlight */}
          <Lightformer
            form="rect"
            intensity={3.6}
            position={[0, 7.2, 0.5]}
            rotation-x={Math.PI / 2}
            scale={[9, 1.2, 1]}
            color="#e8e8e3"
          />

          {/* Tight burnt-copper grazing rim accent */}
          <Lightformer
            form="rect"
            intensity={5.4}
            position={[5.2, -3.2, 1.4]}
            rotation={[0, -Math.PI / 2.3, 0.25]}
            scale={[6.5, 0.72, 1]}
            color="#a65e3f"
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[-4.5, -3.8, -1.5]}
            rotation={[0, Math.PI / 2.8, 0]}
            scale={[5, 0.65, 1]}
            color="#713d2c"
          />
        </group>
      </Environment>
    </>
  )
}

class CanvasBoundary extends Component<
  { children: ReactNode; onError?: () => void },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onError?.()
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function HeroObject({
  active = true,
  scrollProgressRef,
  onReady,
  onError,
}: {
  active?: boolean
  scrollProgressRef: MutableRefObject<number>
  onReady?: () => void
  onError?: () => void
}) {
  const cleanupRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    return () => {
      cleanupRef.current?.()
      cleanupRef.current = null
    }
  }, [])

  return (
    <CanvasBoundary onError={onError}>
      <Canvas
        frameloop={active ? 'always' : 'demand'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 9.2], fov: HERO_FOV, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        style={{ pointerEvents: 'none', width: '100%', height: '100%' }}
        onCreated={({ gl, camera, size }) => {
          camera.position.z = calculateCameraBaseZ(size.width, size.height)
          camera.lookAt(0, 0, 0)

          const canvas = gl.domElement
          const onContextLost = (event: Event) => {
            event.preventDefault()
            onError?.()
          }
          canvas.addEventListener('webglcontextlost', onContextLost, false)
          cleanupRef.current = () => {
            canvas.removeEventListener('webglcontextlost', onContextLost, false)
          }
          onReady?.()
        }}
      >
        <SculptureAndRig scrollProgressRef={scrollProgressRef} />
      </Canvas>
    </CanvasBoundary>
  )
}
