import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

// Curved bands - like the top-left element in the image
function CurvedBands() {
  const bands = useMemo(() => {
    return Array.from({ length: 3 }, (_, i) => ({
      position: [
        -15 + i * 10,
        -5 + i * 5,
        -20 + i * 8
      ],
      rotation: [0, Math.PI / 4 + i * 0.3, Math.PI / 6],
      width: 8 + i * 2,
      length: 40 + i * 10,
      speed: 0.02 + i * 0.01
    }))
  }, [])

  return (
    <>
      {bands.map((band, i) => (
        <CurvedBand key={i} {...band} />
      ))}
    </>
  )
}

function CurvedBand({ position, rotation, width, length, speed }) {
  const meshRef = useRef()
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.position.z += delta * speed
      if (meshRef.current.position.z > 20) {
        meshRef.current.position.z = -40
      }
    }
  })

  return (
    <mesh ref={meshRef} position={position} rotation={rotation}>
      <planeGeometry args={[width, length]} />
      <meshStandardMaterial
        color="#1a1a1a"
        emissive="#2a2a2a"
        emissiveIntensity={0.3}
        metalness={0.9}
        roughness={0.1}
        transparent
        opacity={0.7}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

// Glowing wave trails - like the bottom-right waves in the image
function GlowingWaves() {
  const waveGroups = useMemo(() => {
    return Array.from({ length: 2 }, (_, groupIndex) => ({
      position: [
        10 + groupIndex * -15,
        -8 + groupIndex * 5,
        -15 + groupIndex * 10
      ],
      rotation: [0, Math.PI / 3 + groupIndex * 0.4, 0],
      count: 12,
      speed: 0.03 + groupIndex * 0.02
    }))
  }, [])

  return (
    <>
      {waveGroups.map((group, i) => (
        <WaveGroup key={i} {...group} />
      ))}
    </>
  )
}

function WaveGroup({ position, rotation, count, speed }) {
  const groupRef = useRef()
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.position.z += delta * speed
      if (groupRef.current.position.z > 25) {
        groupRef.current.position.z = -35
      }
    }
  })

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {Array.from({ length: count }, (_, i) => {
        const offset = i * 0.3
        const curve = Math.sin(i * 0.5) * 2
        return (
          <mesh key={i} position={[curve, offset, 0]}>
            <planeGeometry args={[0.15, 15]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#ffffff"
              emissiveIntensity={2}
              transparent
              opacity={0.6 + Math.sin(i) * 0.3}
              side={THREE.DoubleSide}
            />
          </mesh>
        )
      })}
    </group>
  )
}

// Curved lines - like the bottom-left lines in the image
function CurvedLines() {
  const lineGroups = useMemo(() => {
    return Array.from({ length: 2 }, (_, i) => ({
      position: [
        -12 + i * 8,
        -10 + i * 3,
        -25 + i * 5
      ],
      rotation: [0, Math.PI / 5 + i * 0.2, 0],
      count: 6,
      speed: 0.025 + i * 0.015
    }))
  }, [])

  return (
    <>
      {lineGroups.map((group, i) => (
        <LineGroup key={i} {...group} />
      ))}
    </>
  )
}

function LineGroup({ position, rotation, count, speed }) {
  const groupRef = useRef()
  
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.position.z += delta * speed
      if (groupRef.current.position.z > 20) {
        groupRef.current.position.z = -30
      }
    }
  })

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {Array.from({ length: count }, (_, i) => {
        const offset = i * 0.8
        const curve = Math.sin(i * 0.8) * 1.5
        return (
          <mesh key={i} position={[curve, offset, 0]}>
            <planeGeometry args={[0.3, 8]} />
            <meshStandardMaterial
              color="#333333"
              emissive="#444444"
              emissiveIntensity={0.5}
              metalness={0.8}
              roughness={0.2}
              transparent
              opacity={0.6}
              side={THREE.DoubleSide}
            />
          </mesh>
        )
      })}
    </group>
  )
}

// Subtle particles in monochrome
function MonochromeParticles() {
  const ref = useRef()
  const count = 2000
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 80
    }
    return positions
  }, [])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.01
      ref.current.rotation.y += delta * 0.008
    }
  })

  return (
    <Points ref={ref} positions={particles} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#888888"
        size={0.04}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.3}
      />
    </Points>
  )
}

// Subtle grid for depth
function SubtleGrid() {
  const gridRef = useRef()
  
  useFrame((state, delta) => {
    if (gridRef.current) {
      gridRef.current.rotation.x += delta * 0.005
      gridRef.current.rotation.y += delta * 0.003
    }
  })

  return (
    <gridHelper 
      ref={gridRef}
      args={[100, 50, '#222222', '#111111']} 
      rotation={[Math.PI / 5, 0, 0]} 
    />
  )
}

// Floating reflective surfaces
function ReflectiveSurfaces() {
  const surfaces = useMemo(() => {
    return Array.from({ length: 4 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 50
      ],
      rotation: [
        Math.random() * Math.PI * 0.5,
        Math.random() * Math.PI * 0.5,
        Math.random() * Math.PI * 0.3
      ],
      size: Math.random() * 15 + 10,
      speed: Math.random() * 0.02 + 0.01
    }))
  }, [])

  return (
    <>
      {surfaces.map((surface, i) => (
        <ReflectiveSurface key={i} {...surface} />
      ))}
    </>
  )
}

function ReflectiveSurface({ position, rotation, size, speed }) {
  const meshRef = useRef()
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * speed
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime * speed + position[0]) * 0.5
    }
  })

  return (
    <mesh ref={meshRef} position={position} rotation={rotation}>
      <planeGeometry args={[size, size * 0.6]} />
      <meshStandardMaterial
        color="#2a2a2a"
        emissive="#3a3a3a"
        emissiveIntensity={0.4}
        metalness={0.95}
        roughness={0.05}
        transparent
        opacity={0.4}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

export default function SkillsBackground() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={0.5} color="#ffffff" />
      <directionalLight position={[-10, -5, -5]} intensity={0.3} color="#aaaaaa" />
      <pointLight position={[0, 20, 0]} intensity={0.4} color="#ffffff" />
      <MonochromeParticles />
      <CurvedBands />
      <GlowingWaves />
      <CurvedLines />
      <ReflectiveSurfaces />
      <SubtleGrid />
    </>
  )
}
