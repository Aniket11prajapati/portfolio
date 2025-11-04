import { motion, AnimatePresence } from 'framer-motion'

const steps = [
  {
    title: "Welcome to Asphalt Racing!",
    content: "Get ready to experience an immersive car driving game. You'll learn to control a 3D car using your keyboard.",
    icon: "🎮"
  },
  {
    title: "Step 1: Acceleration",
    content: "Press W or ↑ Arrow Key to accelerate your car. The speedometer on the top-left shows your current speed.",
    icon: "⬆️",
    key: "W / ↑"
  },
  {
    title: "Step 2: Braking",
    content: "Press S or ↓ Arrow Key to brake and slow down. Use this to control your speed and navigate turns.",
    icon: "⬇️",
    key: "S / ↓"
  },
  {
    title: "Step 3: Steering",
    content: "Press A/← to turn left and D/→ to turn right. Remember: You can only steer when the car is moving!",
    icon: "↔️",
    key: "A/← D/→"
  },
  {
    title: "Step 4: Ready to Race!",
    content: "You're all set! Drive as far as you can. The distance meter tracks your progress. Have fun and enjoy the ride!",
    icon: "🏁"
  }
]

export default function GameInstructions({ currentStep, nextStep, prevStep, skipTutorial }) {
  const currentStepData = steps[currentStep]
  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <motion.div
      className="game-instructions"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
    >
      <div className="instructions-header">
        <h2 className="instructions-title">TUTORIAL</h2>
        <button className="close-btn" onClick={skipTutorial}>✕</button>
      </div>

      <div className="instructions-progress">
        <motion.div
          className="progress-bar"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
        <span className="progress-text">Step {currentStep + 1} of {steps.length}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          className="instructions-content"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="step-icon">{currentStepData.icon}</div>
          <h3 className="step-title">{currentStepData.title}</h3>
          <p className="step-content">{currentStepData.content}</p>
          {currentStepData.key && (
            <div className="step-key-hint">
              <div className="key-display">{currentStepData.key}</div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="instructions-navigation">
        <motion.button
          className="nav-btn prev-btn"
          onClick={prevStep}
          disabled={currentStep === 0}
          whileHover={{ scale: currentStep > 0 ? 1.05 : 1 }}
          whileTap={{ scale: currentStep > 0 ? 0.95 : 1 }}
        >
          ← Previous
        </motion.button>
        
        <div className="step-indicators">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`step-dot ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
              onClick={() => {
                // Allow clicking to go to specific step
                if (index <= currentStep) {
                  // For simplicity, we'll just allow going to previous steps
                }
              }}
            />
          ))}
        </div>

        {currentStep < steps.length - 1 ? (
          <motion.button
            className="nav-btn next-btn"
            onClick={nextStep}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Next →
          </motion.button>
        ) : (
          <motion.button
            className="nav-btn start-btn"
            onClick={skipTutorial}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Racing! 🏁
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}

