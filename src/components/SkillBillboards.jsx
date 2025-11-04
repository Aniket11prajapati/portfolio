import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// All skills from the portfolio
const allSkills = [
  'PHP', 'Laravel', 'Node.js', 'Express.js', 'Python',
  'Angular', 'React', 'JavaScript', 'Jquery', 'Bootstrap', 'Tailwind CSS', 'TypeScript', 'HTML5', 'CSS3', 'Three.js',
  'MySQL', 'PostgreSQL', 'MongoDB', 'Redis',
  'AWS', 'DigitalOcean', 'Firebase', 'Docker', 'Git',
  'WordPress', 'WooCommerce',
  'Vue.js', 'GraphQL', 'WebSocket', 'REST API', 'OpenAI', 'API Integration', 'Livewire'
]

// Create text texture for billboard - Dark background with RED text
function createSkillTexture(skillName) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  canvas.width = 1024  // High resolution for sharp text
  canvas.height = 512
  
  // Clear canvas first
  context.clearRect(0, 0, canvas.width, canvas.height)
  
  // Dark background (original theme) - Dark blue/black gradient
  const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height)
  gradient.addColorStop(0, '#001122')
  gradient.addColorStop(0.5, '#002244')
  gradient.addColorStop(1, '#000a1a')
  context.fillStyle = gradient
  context.fillRect(0, 0, canvas.width, canvas.height)
  
  // Cyan border (original theme)
  context.strokeStyle = '#00ffff'
  context.lineWidth = 12
  context.shadowColor = '#00ffff'
  context.shadowBlur = 25
  context.strokeRect(6, 6, canvas.width - 12, canvas.height - 12)
  context.shadowBlur = 0
  
  // VERY large, bold RED text - Maximum visibility
  context.font = 'bold 120px Arial, sans-serif'  // Even larger font
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  
  // Draw multiple layers for maximum visibility
  // Layer 1: Black outline for contrast
  context.strokeStyle = '#000000'
  context.lineWidth = 10
  context.shadowBlur = 0
  context.strokeText(skillName, canvas.width / 2, canvas.height / 2)
  
  // Layer 2: White shadow/glow behind red text
  context.shadowColor = '#ffffff'
  context.shadowBlur = 30
  context.shadowOffsetX = 0
  context.shadowOffsetY = 0
  
  // Layer 3: Bright RED text (very bright)
  context.fillStyle = '#ff0000'
  context.fillText(skillName, canvas.width / 2, canvas.height / 2)
  
  // Layer 4: Even brighter red overlay
  context.shadowBlur = 0
  context.fillStyle = '#ff3333'
  context.fillText(skillName, canvas.width / 2, canvas.height / 2)
  
  // Layer 5: Brightest red on top
  context.fillStyle = '#ff6666'
  context.fillText(skillName, canvas.width / 2, canvas.height / 2)
  
  // Layer 6: White outline on top for extra clarity
  context.strokeStyle = '#ffffff'
  context.lineWidth = 6
  context.strokeText(skillName, canvas.width / 2, canvas.height / 2)
  
  const texture = new THREE.CanvasTexture(canvas)
  texture.flipY = false  // Important for proper texture orientation
  texture.needsUpdate = true
  return texture
}

function SkillBillboard({ skillName, initialZ, side, carZ, index, totalSkills }) {
  const groupRef = useRef()
  const { camera } = useThree()
  const texture = useMemo(() => createSkillTexture(skillName), [skillName])
  const initializedRef = useRef(false)
  
  useFrame(() => {
    if (groupRef.current) {
      // Initialize position on first frame
      if (!initializedRef.current) {
        groupRef.current.position.set(side * 6, 4, initialZ)
        initializedRef.current = true
      }
      
      // Billboard effect - always face camera
      const cameraPosition = camera.position
      groupRef.current.lookAt(cameraPosition.x, cameraPosition.y, cameraPosition.z)
      
      // Infinite scrolling - reposition when car passes
      const currentZ = groupRef.current.position.z
      const spacing = 30
      // If car has passed this billboard (carZ is more negative/moving forward), move it ahead
      if (carZ <= currentZ + 15) {
        // Find the furthest billboard ahead and place this one after it
        const furthestAhead = carZ - 200
        const newZ = furthestAhead - (totalSkills * spacing) + (index * spacing)
        groupRef.current.position.z = newZ
      }
    }
  })

  const position = useMemo(() => [side * 6, 4, initialZ], [side, initialZ])

  return (
    <group ref={groupRef} position={position}>
      {/* Billboard Panel - Dark background with RED text visible */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[5, 7]} />
        <meshStandardMaterial
          map={texture}
          transparent={false}
          opacity={1}
          side={THREE.DoubleSide}
          emissive="#000000"
          emissiveIntensity={0}
        />
      </mesh>
      {/* Glow effect - Cyan glow (original theme) - Reduced to not overpower text */}
      <mesh position={[0, 0, -0.15]}>
        <planeGeometry args={[5.8, 7.8]} />
        <meshStandardMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={1}
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Glow effect - front - Cyan glow - Reduced */}
      <mesh position={[0, 0, 0.05]}>
        <planeGeometry args={[5.5, 7.5]} />
        <meshStandardMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={0.8}
          transparent
          opacity={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Support pole - Cyan (original theme) */}
      <mesh position={[0, -3.8, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 4, 16]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={2} />
      </mesh>
    </group>
  )
}

export default function SkillBillboards({ carZ }) {
  const billboards = useMemo(() => {
    // Create billboards for all skills, alternating sides
    // Position them ahead of the car initially so they're visible
    const spacing = 30
    return allSkills.map((skill, index) => ({
      skill,
      side: index % 2 === 0 ? -1 : 1, // -1 for left, 1 for right
      initialZ: -(index * spacing) - 50 // Start ahead of car (negative Z), spaced out
    }))
  }, [])

  return (
    <>
      {billboards.map((billboard, i) => (
        <SkillBillboard
          key={i}
          skillName={billboard.skill}
          initialZ={billboard.initialZ}
          side={billboard.side}
          carZ={carZ}
          index={i}
          totalSkills={allSkills.length}
        />
      ))}
    </>
  )
}


