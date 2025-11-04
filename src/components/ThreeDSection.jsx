import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function ThreeDSection({ children, className = '' }) {
  const sectionRef = useRef(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (sectionRef.current && isVisible) {
        const rect = sectionRef.current.getBoundingClientRect()
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
        setMousePosition({ x, y })
      }
    }

    const handleMouseLeave = () => {
      setMousePosition({ x: 0, y: 0 })
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
      sectionRef.current.addEventListener('mousemove', handleMouseMove)
      sectionRef.current.addEventListener('mouseleave', handleMouseLeave)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
        sectionRef.current.removeEventListener('mousemove', handleMouseMove)
        sectionRef.current.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [isVisible])

  return (
    <section
      ref={sectionRef}
      className={`three-d-section ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
        transform: `perspective(1000px) rotateX(${mousePosition.y * -5}deg) rotateY(${mousePosition.x * 5}deg)`,
        transition: 'transform 0.1s ease-out'
      }}
    >
      {children}
    </section>
  )
}

