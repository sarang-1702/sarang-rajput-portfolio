'use client'

import { Component, useRef, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

function Sculpture() {
  const group = useRef<THREE.Group>(null)
  const knot = useRef<THREE.Mesh>(null)
  const ring = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime
    const damp = 1 - Math.exp(-delta * 2.4)

    if (group.current) {
      group.current.rotation.y += (state.pointer.x * 0.38 - group.current.rotation.y) * damp
      group.current.rotation.x += (-state.pointer.y * 0.24 - group.current.rotation.x) * damp
      group.current.position.y = Math.sin(elapsed * 0.55) * 0.08
    }
    if (knot.current) {
      knot.current.rotation.y += delta * 0.15
      knot.current.rotation.z = Math.sin(elapsed * 0.3) * 0.22
    }
    if (ring.current) {
      ring.current.rotation.z += delta * 0.1
    }
  })

  return (
    <group ref={group}>
      <Float speed={1.05} rotationIntensity={0.22} floatIntensity={0.45}>
        <mesh ref={knot}>
          <torusKnotGeometry args={[1.02, 0.31, 240, 40, 2, 3]} />
          <meshPhysicalMaterial
            color="#aeb4b7"
            metalness={1}
            roughness={0.16}
            clearcoat={1}
            clearcoatRoughness={0.14}
            envMapIntensity={1.5}
          />
        </mesh>
      </Float>

      <mesh ref={ring} rotation={[Math.PI / 2.35, 0, 0]}>
        <torusGeometry args={[1.86, 0.011, 12, 220]} />
        <meshPhysicalMaterial
          color="#a65e3f"
          metalness={1}
          roughness={0.22}
          clearcoat={0.7}
          clearcoatRoughness={0.2}
        />
      </mesh>

      <mesh position={[1.56, 0.96, 0.4]}>
        <sphereGeometry args={[0.085, 32, 32]} />
        <meshPhysicalMaterial
          color="#e5e8e7"
          metalness={1}
          roughness={0.12}
          envMapIntensity={1.6}
        />
      </mesh>
      <mesh position={[-1.5, -0.92, 0.2]}>
        <sphereGeometry args={[0.06, 32, 32]} />
        <meshPhysicalMaterial
          color="#c58a68"
          metalness={0.9}
          roughness={0.18}
          emissive="#713d2c"
          emissiveIntensity={0.12}
        />
      </mesh>
    </group>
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
  onReady,
  onError,
}: {
  onReady?: () => void
  onError?: () => void
}) {
  return (
    <CanvasBoundary onError={onError}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.2], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ pointerEvents: 'none' }}
        onCreated={() => onReady?.()}
      >
        <ambientLight intensity={0.36} color="#aeb4b7" />
        <directionalLight position={[4, 5, 6]} intensity={2.4} color="#e5e8e7" />
        <directionalLight position={[-5, -2, 3]} intensity={1.25} color="#c58a68" />
        <directionalLight position={[0, -4, -3]} intensity={1.35} color="#626b70" />

        <Sculpture />

        <Environment resolution={256} frames={1}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="circle" intensity={4.5} position={[0, 5, -9]} scale={2.2} color="#e5e8e7" />
            <Lightformer
              form="rect"
              intensity={3.5}
              position={[-5, 1, -1]}
              rotation-y={Math.PI / 2}
              scale={[8, 2.4, 1]}
              color="#713d2c"
            />
            <Lightformer
              form="rect"
              intensity={3}
              position={[5, -1, -1]}
              rotation-y={-Math.PI / 2}
              scale={[8, 3, 1]}
              color="#aeb4b7"
            />
            <Lightformer form="ring" intensity={1.6} position={[0, -4, 2]} scale={3} color="#c58a68" />
          </group>
        </Environment>
      </Canvas>
    </CanvasBoundary>
  )
}
