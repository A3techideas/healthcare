import { Float, MeshDistortMaterial, Sphere, Torus } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { Group } from 'three'

function NeuralNodes() {
  const group = useRef<Group>(null)
  const pts = useMemo(() => {
    const arr: [number, number, number][] = []
    for (let i = 0; i < 40; i++) {
      const t = (i / 40) * Math.PI * 2
      const r = 1.8 + Math.sin(i * 0.7) * 0.35
      arr.push([Math.cos(t * 2) * r, Math.sin(t * 1.2) * 0.6, Math.sin(t) * r])
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.12
  })

  return (
    <group ref={group}>
      {pts.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.03 + (i % 5) * 0.008, 8, 8]} />
          <meshBasicMaterial color={i % 3 === 0 ? '#00e5ff' : i % 3 === 1 ? '#14b8a6' : '#8b5cf6'} />
        </mesh>
      ))}
    </group>
  )
}

function CoreOrb() {
  return (
    <Float speed={2.2} rotationIntensity={0.35} floatIntensity={0.9}>
      <mesh>
        <icosahedronGeometry args={[0.95, 1]} />
        <MeshDistortMaterial
          color="#00e5ff"
          emissive="#0e7490"
          emissiveIntensity={0.35}
          roughness={0.2}
          metalness={0.9}
          distort={0.38}
          speed={2.8}
        />
      </mesh>
      <Sphere args={[1.05, 32, 32]}>
        <meshBasicMaterial color="#14b8a6" wireframe transparent opacity={0.08} />
      </Sphere>
    </Float>
  )
}

function Ring() {
  const ref = useRef<Group>(null)
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.x = Math.PI / 2.4 + Math.sin(Date.now() * 0.0004) * 0.15
    if (ref.current) ref.current.rotation.z += d * 0.08
  })
  return (
    <group ref={ref}>
      <Torus args={[1.55, 0.015, 8, 128]}>
        <meshStandardMaterial color="#3b82f6" emissive="#1d4ed8" emissiveIntensity={0.5} metalness={1} roughness={0.2} />
      </Torus>
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 2, 4]} intensity={28} color="#00e5ff" />
      <pointLight position={[-4, -1, 2]} intensity={16} color="#8b5cf6" />
      <spotLight position={[0, 6, 2]} angle={0.35} penumbra={0.8} intensity={24} color="#14b8a6" castShadow />
      <NeuralNodes />
      <CoreOrb />
      <Ring />
    </>
  )
}

export function HeroCanvas() {
  return (
    <div className="h-[min(420px,55vw)] w-full md:h-[480px] lg:h-[520px]">
      <Canvas
        camera={{ position: [0, 0.2, 4.2], fov: 42 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        className="h-full w-full"
      >
        <Scene />
      </Canvas>
    </div>
  )
}
