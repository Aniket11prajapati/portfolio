import { motion } from 'framer-motion'
import ThreeDCard from './ThreeDCard'

export default function About() {
  const handleResumeDownload = () => {
    // Create a link element and trigger download
    const link = document.createElement('a')
    link.href = '/resume/Aniket-Prajapati-Resume.pdf' // Update this path to your actual resume file
    link.download = 'Aniket-Prajapati-Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          ABOUT <span className="accent">ME</span>
        </motion.h2>
        <div className="about-content">
          <ThreeDCard className="about-image-wrapper">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="profile-image-container">
              <motion.img
                src="/profile/aniket-prajapati.jpg"
                alt="Aniket Prajapati"
                className="profile-image"
                onError={(e) => {
                  // Fallback to placeholder if image doesn't exist
                  e.target.src = 'https://via.placeholder.com/400x400/00ffff/ffffff?text=Aniket+Prajapati'
                }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
              <div className="profile-image-glow"></div>
            </div>
            <motion.button
              className="resume-download-btn"
              onClick={handleResumeDownload}
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px #00ffff' }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <span>📄</span>
              <span>Download Resume</span>
            </motion.button>
            </motion.div>
          </ThreeDCard>
          <ThreeDCard className="about-text-wrapper">
            <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-title">
              <h3 className="name-title">Aniket Prajapati</h3>
              <p className="position-title">Software Development Engineer - 2 (SDE-2)</p>
            </div>
            <p className="about-description">
              Hi, I'm <strong>Aniket Prajapati</strong>, currently working as <strong>SDE-2</strong> (Software Development Engineer - 2). 
              I'm a passionate <strong>Full Stack Developer</strong> with extensive experience working across various technologies and frameworks.
            </p>
            <p className="about-description">
              My core expertise lies in <strong>PHP Laravel</strong> and <strong>Node.js</strong>, which I use to build robust, scalable backend solutions. 
              I've worked with a diverse range of technologies throughout my career, always staying current with the latest tools and best practices.
            </p>
            <p className="about-description">
              I love creating end-to-end solutions, from designing intuitive user interfaces to developing powerful server-side applications. 
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, and always               racing towards the next breakthrough.
            </p>
            </motion.div>
          </ThreeDCard>
        </div>
      </div>
    </section>
  )
}

