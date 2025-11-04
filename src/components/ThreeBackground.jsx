import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function ParticleField() {
  const ref = useRef()
  const count = 5000
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 50
    }
    return positions
  }, [])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.05
      ref.current.rotation.y -= delta * 0.03
    }
  })

  return (
    <Points ref={ref} positions={particles} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00ffff"
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.8}
      />
    </Points>
  )
}

function RoadLines() {
  const lines = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const positions = []
    
    // Create road lines going into the distance
    for (let i = 0; i < 20; i++) {
      const z = -i * 2
      positions.push(-2, 0, z, 2, 0, z)
    }
    
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    return geometry
  }, [])

  const material = useMemo(() => {
    return new THREE.LineBasicMaterial({ color: '#ffff00', opacity: 0.6, transparent: true })
  }, [])

  const lineSegments = useMemo(() => {
    return new THREE.LineSegments(lines, material)
  }, [lines, material])

  return <primitive object={lineSegments} />
}

export default function ThreeBackground() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff00ff" />
      <ParticleField />
      <RoadLines />
    </>
  )
}

