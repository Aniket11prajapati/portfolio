import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import CarGameScene from './CarGameScene'
import GameUI from './GameUI'
import GameInstructions from './GameInstructions'

export default function Game() {
  const [gameStarted, setGameStarted] = useState(false)
  const [showInstructions, setShowInstructions] = useState(false) // Tutorial disabled
  const [currentStep, setCurrentStep] = useState(0)
  const [carPosition, setCarPosition] = useState({ x: 0, y: 0, z: 0 })
  const [carRotation, setCarRotation] = useState(0)
  const [speed, setSpeed] = useState(0)
  const [score, setScore] = useState(0)
  const [health, setHealth] = useState(100)
  const [gameActive, setGameActive] = useState(true)
  const [gameOver, setGameOver] = useState(false)
  const keysRef = useRef({})

  useEffect(() => {
    const handleKeyDown = (e) => {
      keysRef.current[e.key.toLowerCase()] = true
      // Pause/Resume with Space
      // But don't prevent default if user is typing in an input/textarea
      if (e.key === ' ' || e.key === 'Space') {
        const activeElement = document.activeElement
        const target = e.target
        
        // ALWAYS allow spaces in form inputs - this is critical for typing
        const isFormInput = activeElement && (
          activeElement.tagName === 'INPUT' ||
          activeElement.tagName === 'TEXTAREA' ||
          activeElement.tagName === 'SELECT'
        )
        
        // If user is typing in a form, never prevent spacebar
        if (isFormInput) {
          return // Allow spacebar to work normally
        }
        
        // Only prevent spacebar for game pause/resume if:
        // 1. Game is started
        // 2. User is NOT in a form input
        if (gameStarted) {
          e.preventDefault()
          e.stopPropagation()
          setGameActive(prev => !prev)
        }
      }
    }

    const handleKeyUp = (e) => {
      keysRef.current[e.key.toLowerCase()] = false
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [gameStarted])

  // Check game over condition
  useEffect(() => {
    if (health <= 0 && !gameOver) {
      setGameOver(true)
      setGameActive(false)
    }
  }, [health, gameOver])

  const startGame = () => {
    setGameStarted(true)
    setShowInstructions(false) // Remove tutorial popup
    setCurrentStep(0)
    setScore(0)
    setHealth(100)
    setGameOver(false)
    setGameActive(true)
    setCarPosition({ x: 0, y: 0, z: 0 })
    setCarRotation(0)
    setSpeed(0)
  }

  const restartGame = () => {
    setGameOver(false)
    setScore(0)
    setHealth(100)
    setGameActive(true)
    setCarPosition({ x: 0, y: 0, z: 0 })
    setCarRotation(0)
    setSpeed(0)
  }

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    } else {
      setShowInstructions(false)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const skipTutorial = () => {
    setShowInstructions(false)
  }

  const handleScoreChange = (points) => {
    setScore(prev => prev + points)
  }

  const handleHealthChange = (change) => {
    setHealth(prev => Math.max(0, Math.min(100, prev + change)))
  }

  return (
    <section id="game" className="game-section">
      <div className="game-container">
        {!gameStarted ? (
          <motion.div
            className="game-start-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h1 className="game-title">ANIKET RACING WORLD</h1>
            <p className="game-subtitle">Take the wheel and experience the speed</p>
            <motion.button
              className="btn-primary game-start-btn"
              onClick={startGame}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px #00ffff' }}
              whileTap={{ scale: 0.95 }}
            >
              START GAME
            </motion.button>
            <div className="game-features">
              <div className="feature-item">
                <span className="feature-icon">🎮</span>
                <span>Interactive Controls</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🏎️</span>
                <span>3D Car Physics</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">⭐</span>
                <span>Collect Coins & Avoid Obstacles</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📚</span>
                <span>Step-by-Step Tutorial</span>
              </div>
            </div>
          </motion.div>
        ) : (
          <>
            <div className="game-canvas-wrapper">
              <Canvas 
                camera={{ position: [0, 5, 10], fov: 75 }}
                shadows
              >
                <CarGameScene
                  keys={keysRef.current}
                  carPosition={carPosition}
                  carRotation={carRotation}
                  setCarPosition={setCarPosition}
                  setCarRotation={setCarRotation}
                  speed={speed}
                  setSpeed={setSpeed}
                  onScoreChange={handleScoreChange}
                  onHealthChange={handleHealthChange}
                  gameActive={gameActive}
                />
              </Canvas>
            </div>
            <GameUI 
              speed={speed} 
              carPosition={carPosition}
              score={score}
              health={health}
              gameActive={gameActive}
            />
            <AnimatePresence>
              {showInstructions && (
                <GameInstructions
                  currentStep={currentStep}
                  nextStep={nextStep}
                  prevStep={prevStep}
                  skipTutorial={skipTutorial}
                />
              )}
            </AnimatePresence>
            {gameOver && (
              <motion.div
                className="game-over-screen"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <h2 className="game-over-title">GAME OVER</h2>
                <div className="game-over-stats">
                  <div className="stat-item">
                    <span className="stat-label">Final Score</span>
                    <span className="stat-value">{score}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Distance</span>
                    <span className="stat-value">{Math.abs(carPosition.z).toFixed(0)}m</span>
                  </div>
                </div>
                <motion.button
                  className="btn-primary"
                  onClick={restartGame}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  PLAY AGAIN
                </motion.button>
              </motion.div>
            )}
            {!gameOver && !showInstructions && (
              <div className="game-controls-hint">
                <div className="controls-info">
                  <div className="control-key">W / ↑</div>
                  <span>Accelerate</span>
                </div>
                <div className="controls-info">
                  <div className="control-key">S / ↓</div>
                  <span>Brake</span>
                </div>
                <div className="controls-info">
                  <div className="control-key">A / ←</div>
                  <span>Turn Left</span>
                </div>
                <div className="controls-info">
                  <div className="control-key">D / →</div>
                  <span>Turn Right</span>
                </div>
                <div className="controls-info">
                  <div className="control-key">SPACE</div>
                  <span>Pause/Resume</span>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
