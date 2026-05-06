import { OrthographicCamera } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'

function Panels() {
  const g = useRef<Group>(null)
  useFrame((_, d) => {
    if (g.current) g.current.rotation.y += d * 0.15
  })
  const panels = [
    { pos: [-1.1, 0.4, 0.2] as const, size: [1.1, 0.65, 0.04] as const, color: '#00e5ff' },
    { pos: [0.9, -0.15, -0.2] as const, size: [0.9, 0.5, 0.04] as const, color: '#14b8a6' },
    { pos: [0.15, 0.85, 0.35] as const, size: [0.75, 0.4, 0.04] as const, color: '#8b5cf6' },
  ]
  return (
    <group ref={g}>
      {panels.map((p, i) => (
        <mesh key={i} position={p.pos}>
          <boxGeometry args={p.size} />
          <meshStandardMaterial
            color={p.color}
            metalness={0.85}
            roughness={0.2}
            emissive={p.color}
            emissiveIntensity={0.25}
            transparent
            opacity={0.92}
          />
        </mesh>
      ))}
      <mesh position={[0, -0.72, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4, 2.4]} />
        <meshStandardMaterial color="#0b1120" metalness={0.6} roughness={0.45} />
      </mesh>
    </group>
  )
}

export function DashboardCanvas() {
  return (
    <div className="absolute inset-0 opacity-40 md:opacity-60">
      <Canvas dpr={[1, 1.5]} gl={{ alpha: true }}>
        <OrthographicCamera makeDefault position={[0, 0, 6]} zoom={95} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 6, 4]} intensity={1.2} color="#e0f2fe" />
        <Panels />
      </Canvas>
    </div>
  )
}
