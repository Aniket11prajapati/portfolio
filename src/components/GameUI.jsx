import { motion } from 'framer-motion'

export default function GameUI({ speed, carPosition, score, health, gameActive }) {
  const speedKmh = Math.abs(speed * 200).toFixed(0)
  const distance = Math.abs(carPosition.z).toFixed(1)

  return (
    <div className="game-ui">
      {/* Score Display */}
      <motion.div
        className="game-score"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="score-label">SCORE</div>
        <div className="score-value">{score}</div>
      </motion.div>

      {/* Health Bar */}
      <motion.div
        className="health-bar-container"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="health-label">HEALTH</div>
        <div className="health-bar">
          <motion.div
            className="health-fill"
            style={{
              width: `${Math.max(0, Math.min(100, health))}%`,
              background: health > 60 ? 'linear-gradient(90deg, #00ff00, #00ffff)' : 
                          health > 30 ? 'linear-gradient(90deg, #ffff00, #ffaa00)' : 
                          'linear-gradient(90deg, #ff0000, #ff00ff)'
            }}
            animate={{ width: `${Math.max(0, Math.min(100, health))}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>
        <div className="health-value">{Math.max(0, health).toFixed(0)}%</div>
      </motion.div>

      {/* Speedometer */}
      <motion.div
        className="speedometer"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="speedometer-label">SPEED</div>
        <div className="speedometer-value">{speedKmh}</div>
        <div className="speedometer-unit">KM/H</div>
        <div className="speedometer-bar">
          <motion.div
            className="speedometer-fill"
            style={{
              width: `${Math.min((speedKmh / 200) * 100, 100)}%`,
              background: speedKmh > 150 ? 'linear-gradient(90deg, #ff00ff, #ff0000)' : 
                          speedKmh > 100 ? 'linear-gradient(90deg, #00ffff, #ff00ff)' : 
                          'linear-gradient(90deg, #00ffff, #00ff00)'
            }}
            animate={{ width: `${Math.min((speedKmh / 200) * 100, 100)}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      </motion.div>

      {/* Distance Meter */}
      <motion.div
        className="distance-meter"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="distance-label">DISTANCE</div>
        <div className="distance-value">{distance}m</div>
      </motion.div>

      {/* Game Status */}
      <motion.div
        className="game-status"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="status-indicator">
          <motion.span 
            className="status-dot"
            animate={{ 
              opacity: gameActive ? [1, 0.5, 1] : 0.5,
              scale: gameActive ? [1, 1.2, 1] : 1
            }}
            transition={{ 
              duration: 1, 
              repeat: gameActive ? Infinity : 0 
            }}
          />
          <span>{gameActive ? 'RACING' : 'PAUSED'}</span>
        </div>
      </motion.div>
    </div>
  )
}
