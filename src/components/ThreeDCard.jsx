import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function ThreeDCard({ children, className = '', intensity = 15 }) {
  const cardRef = useRef(null)
  const [rotate, setRotate] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = (y - centerY) / centerY * -intensity
        const rotateY = (x - centerX) / centerX * intensity
        setRotate({ x: rotateX, y: rotateY })
      }
    }

    const handleMouseLeave = () => {
      setRotate({ x: 0, y: 0 })
    }

    const card = cardRef.current
    if (card) {
      card.addEventListener('mousemove', handleMouseMove)
      card.addEventListener('mouseleave', handleMouseLeave)
    }

    return () => {
      if (card) {
        card.removeEventListener('mousemove', handleMouseMove)
        card.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [intensity])

  return (
    <motion.div
      ref={cardRef}
      className={`three-d-card ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: 'transform 0.1s ease-out'
      }}
      whileHover={{ scale: 1.02 }}
    >
      {children}
    </motion.div>
  )
}

