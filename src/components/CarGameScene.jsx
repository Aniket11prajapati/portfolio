import { useRef, useMemo, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import SkillBillboards from './SkillBillboards'

// Rotating coin component
function Coin({ position }) {
  const meshRef = useRef()
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 3
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.3
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <torusGeometry args={[0.5, 0.2, 16, 32]} />
      <meshStandardMaterial 
        color="#ffd700" 
        emissive="#ffd700" 
        emissiveIntensity={2}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  )
}

export default function CarGameScene({ 
  keys, 
  carPosition, 
  carRotation, 
  setCarPosition, 
  setCarRotation, 
  speed, 
  setSpeed,
  onScoreChange,
  onHealthChange,
  gameActive
}) {
  const carRef = useRef()
  const roadRef = useRef()
  const roadLinesRef = useRef()
  const { camera } = useThree()
  
  const maxSpeed = 0.8
  const acceleration = 0.05
  const deceleration = 0.06
  const turnSpeed = 0.06
  const friction = 0.98
  const roadWidth = 10
  const roadBoundary = roadWidth / 2 - 1.2

  // Create road geometry
  const roadGeometry = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(roadWidth, 500)
    return geometry
  }, [])

  // Create road lines
  const roadLinesGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    const positions = []
    
    // Center dashed line
    for (let i = -250; i < 250; i += 4) {
      positions.push(0, 0.01, i, 0, 0.01, i + 2)
    }
    
    // Side lines
    for (let i = -250; i < 250; i += 2) {
      positions.push(-roadWidth/2, 0.01, i, -roadWidth/2, 0.01, i + 1)
      positions.push(roadWidth/2, 0.01, i, roadWidth/2, 0.01, i + 1)
    }
    
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    return geometry
  }, [])

  const roadLinesMaterial = useMemo(() => {
    return new THREE.LineBasicMaterial({ color: '#ffff00', linewidth: 3 })
  }, [])

  // Collectibles and obstacles
  const [collectibles, setCollectibles] = useState([])
  const [obstacles, setObstacles] = useState([])

  // Initialize collectibles and obstacles
  useMemo(() => {
    const newCollectibles = []
    const newObstacles = []
    
    for (let i = 0; i < 50; i++) {
      const side = Math.random() > 0.5 ? 1 : -1
      const offset = (Math.random() - 0.5) * 3
      newCollectibles.push({
        id: i,
        position: [side * 2 + offset, 0.5, -i * 15 - 30],
        collected: false
      })
    }

    for (let i = 0; i < 20; i++) {
      const side = Math.random() > 0.5 ? 1 : -1
      const offset = (Math.random() - 0.5) * 2
      newObstacles.push({
        id: i,
        position: [side * 2.5 + offset, 0.5, -i * 25 - 40],
        hit: false
      })
    }

    setCollectibles(newCollectibles)
    setObstacles(newObstacles)
  }, [])

  // Update car movement
  useFrame((state, delta) => {
    if (!carRef.current || !gameActive) return

    let currentSpeed = speed
    let currentRotation = carRotation

    // Handle acceleration - more responsive
    const accelRate = acceleration * delta * 60
    const decelRate = deceleration * delta * 60
    
    // Check keys (stored in lowercase in Game.jsx)
    const wPressed = keys['w'] || keys['arrowup']
    const sPressed = keys['s'] || keys['arrowdown']
    const aPressed = keys['a'] || keys['arrowleft']
    const dPressed = keys['d'] || keys['arrowright']
    
    if (wPressed) {
      currentSpeed = Math.min(currentSpeed + accelRate, maxSpeed)
    } else if (sPressed) {
      currentSpeed = Math.max(currentSpeed - decelRate, -maxSpeed * 0.5)
    } else {
      currentSpeed *= friction
      // Stop if speed is very low
      if (Math.abs(currentSpeed) < 0.01) {
        currentSpeed = 0
      }
    }

    // Handle turning - more responsive, can turn even when slow
    const turnRate = turnSpeed * delta * 60
    const minSpeedForTurn = 0.02
    
    if (aPressed) {
      if (Math.abs(currentSpeed) > minSpeedForTurn) {
        const turnFactor = Math.min(Math.abs(currentSpeed) / maxSpeed, 1.2)
        currentRotation += turnRate * turnFactor
      } else {
        // Can still turn when stationary or slow
        currentRotation += turnRate * 0.5
      }
    }
    if (dPressed) {
      if (Math.abs(currentSpeed) > minSpeedForTurn) {
        const turnFactor = Math.min(Math.abs(currentSpeed) / maxSpeed, 1.2)
        currentRotation -= turnRate * turnFactor
      } else {
        // Can still turn when stationary or slow
        currentRotation -= turnRate * 0.5
      }
    }

    // Update position based on speed and rotation
    const newX = carPosition.x + Math.sin(currentRotation) * currentSpeed * delta * 60
    const newZ = carPosition.z - Math.cos(currentRotation) * currentSpeed * delta * 60

    // Boundary checking
    const clampedX = Math.max(-roadBoundary, Math.min(roadBoundary, newX))

    // Update car position
    carRef.current.position.set(clampedX, 0.5, newZ)
    carRef.current.rotation.y = currentRotation

    // Update state
    setCarPosition({ x: clampedX, y: 0.5, z: newZ })
    setCarRotation(currentRotation)
    setSpeed(currentSpeed)
    
    // Increase score continuously based on distance traveled (only when moving forward)
    if (currentSpeed > 0 && onScoreChange) {
      const distanceScore = Math.floor(currentSpeed * delta * 60 * 2) // Score per frame based on speed
      if (distanceScore > 0) {
        onScoreChange(distanceScore)
      }
    }

    // Update camera to follow car (third-person view)
    const cameraDistance = 12
    const cameraHeight = 6
    const cameraX = clampedX - Math.sin(currentRotation) * cameraDistance
    const cameraZ = newZ + Math.cos(currentRotation) * cameraDistance
    camera.position.set(cameraX, cameraHeight, cameraZ)
    camera.lookAt(clampedX, 1, newZ)

    // Update road position
    if (roadRef.current) {
      roadRef.current.position.z = newZ
    }
    
    if (roadLinesRef.current) {
      roadLinesRef.current.position.z = newZ
    }

    // Check collectible collisions
    collectibles.forEach((collectible, index) => {
      if (!collectible.collected) {
        const distance = Math.sqrt(
          Math.pow(clampedX - collectible.position[0], 2) +
          Math.pow(newZ - collectible.position[2], 2)
        )
        if (distance < 1.5) {
          const updated = [...collectibles]
          updated[index].collected = true
          setCollectibles(updated)
          if (onScoreChange) onScoreChange(10)
          
          // Reposition collectible ahead
          setTimeout(() => {
            const updated2 = [...collectibles]
            updated2[index].position[2] = newZ - 200
            updated2[index].collected = false
            setCollectibles(updated2)
          }, 100)
        } else if (newZ > collectible.position[2] + 10) {
          // Reposition if passed
          const updated = [...collectibles]
          updated[index].position[2] = newZ - 200
          setCollectibles(updated)
        }
      }
    })

    // Check obstacle collisions
    obstacles.forEach((obstacle, index) => {
      if (!obstacle.hit) {
        const distance = Math.sqrt(
          Math.pow(clampedX - obstacle.position[0], 2) +
          Math.pow(newZ - obstacle.position[2], 2)
        )
        if (distance < 1.8) {
          const updated = [...obstacles]
          updated[index].hit = true
          setObstacles(updated)
          if (onHealthChange) onHealthChange(-10)
          
          // Reposition obstacle ahead
          setTimeout(() => {
            const updated2 = [...obstacles]
            updated2[index].position[2] = newZ - 250
            updated2[index].hit = false
            setObstacles(updated2)
          }, 100)
        } else if (newZ > obstacle.position[2] + 10) {
          // Reposition if passed
          const updated = [...obstacles]
          updated[index].position[2] = newZ - 250
          setObstacles(updated)
        }
      }
    })
  })

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 10, 0]} intensity={1} color="#00ffff" />
      <pointLight position={[10, 5, 10]} intensity={0.8} color="#ff00ff" />
      <spotLight position={[0, 20, 0]} angle={0.4} intensity={1.5} color="#ffffff" />
      <directionalLight position={[10, 10, 5]} intensity={0.5} />

      {/* Road */}
      <mesh ref={roadRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} geometry={roadGeometry}>
        <meshStandardMaterial color="#0a0a0a" roughness={0.8} />
      </mesh>

      {/* Road Lines */}
      <group ref={roadLinesRef}>
        <primitive 
          object={new THREE.LineSegments(roadLinesGeometry, roadLinesMaterial)}
        />
      </group>

      {/* Side Barriers */}
      <mesh position={[-roadWidth/2 - 0.3, 0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[0.3, 500, 1]} />
        <meshStandardMaterial color="#333333" emissive="#00ffff" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[roadWidth/2 + 0.3, 0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[0.3, 500, 1]} />
        <meshStandardMaterial color="#333333" emissive="#00ffff" emissiveIntensity={0.5} />
      </mesh>

      {/* Collectibles (Coins) */}
      {collectibles.map((collectible) => (
        !collectible.collected && (
          <Coin key={collectible.id} position={collectible.position} />
        )
      ))}

      {/* Obstacles */}
      {obstacles.map((obstacle) => (
        !obstacle.hit && (
          <group key={obstacle.id} position={obstacle.position}>
            <mesh position={[0, 0.5, 0]}>
              <boxGeometry args={[1.2, 1.2, 1.2]} />
              <meshStandardMaterial 
                color="#ff0000" 
                emissive="#ff0000" 
                emissiveIntensity={0.5}
                metalness={0.7}
              />
            </mesh>
            <mesh position={[0, 1.2, 0]}>
              <coneGeometry args={[0.8, 0.5, 8]} />
              <meshStandardMaterial color="#cc0000" />
            </mesh>
          </group>
        )
      ))}

      {/* Car - Bright and visible */}
      <group ref={carRef} position={[carPosition.x, carPosition.y, carPosition.z]} rotation={[0, carRotation, 0]}>
        {/* Car Body - Bright red with glow */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.8, 0.8, 3.5]} />
          <meshStandardMaterial 
            color="#ff0000" 
            metalness={0.9} 
            roughness={0.1}
            emissive="#ff0000"
            emissiveIntensity={1.5}
          />
        </mesh>
        
        {/* Car Roof - Bright red with glow */}
        <mesh position={[0, 0.5, -0.4]}>
          <boxGeometry args={[1.4, 0.6, 2]} />
          <meshStandardMaterial 
            color="#ff3333" 
            metalness={0.9} 
            roughness={0.1}
            emissive="#ff3333"
            emissiveIntensity={1.2}
          />
        </mesh>

        {/* Wheels - Brighter */}
        {[
          [-0.9, -0.4, 1.2],
          [0.9, -0.4, 1.2],
          [-0.9, -0.4, -1.2],
          [0.9, -0.4, -1.2]
        ].map((pos, i) => (
          <mesh key={i} position={pos}>
            <cylinderGeometry args={[0.35, 0.35, 0.25, 16]} rotation={[0, 0, Math.PI / 2]} />
            <meshStandardMaterial 
              color="#444444" 
              metalness={0.8}
              emissive="#333333"
              emissiveIntensity={0.5}
            />
          </mesh>
        ))}

        {/* Headlights */}
        <mesh position={[0.6, 0, 1.8]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={3} />
        </mesh>
        <mesh position={[-0.6, 0, 1.8]}>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={3} />
        </mesh>

        {/* Tail lights */}
        <mesh position={[0.4, 0, -1.8]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={2} />
        </mesh>
        <mesh position={[-0.4, 0, -1.8]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={2} />
        </mesh>
      </group>

      {/* Ground Grid */}
      <gridHelper args={[100, 100, '#00ffff', '#002222']} position={[0, 0.01, 0]} />

      {/* Skill Billboards */}
      <SkillBillboards carZ={carPosition.z} />
    </>
  )
}
