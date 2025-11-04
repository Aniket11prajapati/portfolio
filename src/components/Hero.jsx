import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import ThreeBackground from './ThreeBackground'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ThreeBackground />
        </Canvas>
      </div>
      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="gradient-text">ANIKET</span>
            <br />
            <span className="gradient-text-alt">PRAJAPATI</span>
            <br />
            <span className="subtitle">PORTFOLIO</span>
          </motion.h1>
          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Welcome to my digital racing zone. Where code meets speed.
          </motion.p>
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button
              className="btn-primary"
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px #00ffff' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document.getElementById('game').scrollIntoView({ behavior: 'smooth' })
              }}
            >
              🎮 PLAY GAME
            </motion.button>
            <motion.button
              className="btn-secondary"
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px #ff00ff' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })
              }}
            >
              VIEW PROJECTS
            </motion.button>
            <motion.button
              className="btn-secondary"
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px #ff00ff' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })
              }}
            >
              GET IN TOUCH
            </motion.button>
          </motion.div>
        </motion.div>
        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="scroll-arrow"></div>
        </motion.div>
      </div>
    </section>
  )
}

