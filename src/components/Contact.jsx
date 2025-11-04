import { motion } from 'framer-motion'
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import ThreeDCard from './ThreeDCard'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [focusedField, setFocusedField] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null) // 'success' or 'error'

  // EmailJS Configuration
  // Option 1: Use environment variables (recommended for production)
  // Create a .env file with: VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY
  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID'
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
  
  // Option 2: Replace the placeholders above with your actual EmailJS credentials
  // Get your credentials from: https://www.emailjs.com/

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)
    
    // Check if EmailJS is configured
    if (EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' || 
        EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID' || 
        EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
      setSubmitStatus('error')
      setTimeout(() => {
        setSubmitStatus(null)
      }, 7000)
      setIsSubmitting(false)
      return
    }
    
    try {
      // Send email using EmailJS
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_email: 'aniketprajapatisales@gmail.com', // Your email address - update this!
        reply_to: formData.email, // This allows you to reply directly to the sender
      }

      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      )

      // Success
      if (response.status === 200) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
        
        // Show success message
        setTimeout(() => {
          setSubmitStatus(null)
        }, 5000)
      } else {
        throw new Error('Email sending failed')
      }
    } catch (error) {
      console.error('EmailJS Error:', error)
      setSubmitStatus('error')
      
      // Show error message for 7 seconds (longer for setup issues)
      setTimeout(() => {
        setSubmitStatus(null)
      }, 7000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const contactInfo = [
    {
      icon: '📧',
      label: 'Email',
      value: 'aniketprajapatisales@gmail.com',
      link: 'mailto:aniketprajapatisales@gmail.com',
      color: '#00ffff',
      gradient: 'linear-gradient(135deg, #00ffff, #0080ff)'
    },
    {
      icon: '💻',
      label: 'GitHub',
      value: 'github.com/aniket11prajapati',
      link: 'https://github.com/aniket11prajapati',
      color: '#ff00ff',
      gradient: 'linear-gradient(135deg, #ff00ff, #ff0080)'
    },
    {
      icon: '🔗',
      label: 'LinkedIn',
      value: 'linkedin.com/in/aniket-prajapati',
      link: 'https://www.linkedin.com/in/aniket-prajapati-077a61227?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
      color: '#00ffff',
      gradient: 'linear-gradient(135deg, #00ffff, #0080ff)'
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'Available Worldwide',
      link: null,
      color: '#ff00ff',
      gradient: 'linear-gradient(135deg, #ff00ff, #ff0080)'
    }
  ]

  return (
    <section id="contact" className="contact">
      {/* Animated Background Elements */}
      <div className="contact-bg-elements">
        <div className="bg-circle bg-circle-1"></div>
        <div className="bg-circle bg-circle-2"></div>
        <div className="bg-circle bg-circle-3"></div>
        <div className="bg-grid"></div>
      </div>

      <div className="container">
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="contact-title-wrapper"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title contact-main-title">
              GET IN <span className="accent">TOUCH</span>
            </h2>
            <div className="title-underline"></div>
          </motion.div>
          <motion.p
            className="contact-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Let's collaborate and bring your ideas to life! I'm always open to discussing new projects, 
            creative opportunities, or just having a friendly chat.
          </motion.p>
        </motion.div>

        <div className="contact-content">
          {/* Contact Info Cards */}
          <div className="contact-info-section">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="contact-intro"
            >
              <div className="contact-intro-icon">👋</div>
              <h3 className="contact-intro-title">
                Let's Connect, <span className="accent">Aniket</span> Here!
              </h3>
              <p className="contact-intro-text">
                I'm an <strong>SDE-2</strong> and Full Stack Developer passionate about creating 
                innovative solutions. Whether you have a project in mind, want to collaborate, 
                or just want to say hi, I'd love to hear from you!
              </p>
              <div className="contact-intro-decoration">
                <div className="decoration-line"></div>
                <div className="decoration-dot"></div>
                <div className="decoration-line"></div>
              </div>
            </motion.div>

            <div className="contact-cards-grid">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30, rotateX: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    y: -5,
                    transition: { duration: 0.3 }
                  }}
                >
                  <ThreeDCard intensity={20}>
                    {info.link ? (
                      <motion.a
                        href={info.link}
                        target={info.link.startsWith('http') ? '_blank' : '_self'}
                        rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                        className="contact-card"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        style={{ 
                          '--card-color': info.color,
                          '--card-gradient': info.gradient
                        }}
                      >
                        <div className="contact-card-glow"></div>
                        <div className="contact-card-icon-wrapper">
                          <div className="contact-card-icon">{info.icon}</div>
                          <div className="contact-card-icon-bg"></div>
                        </div>
                        <div className="contact-card-content">
                          <h4 className="contact-card-label">{info.label}</h4>
                          <p className="contact-card-value">{info.value}</p>
                        </div>
                        <div className="contact-card-arrow">
                          <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            →
                          </motion.span>
                        </div>
                      </motion.a>
                    ) : (
                      <div 
                        className="contact-card" 
                        style={{ 
                          '--card-color': info.color,
                          '--card-gradient': info.gradient
                        }}
                      >
                        <div className="contact-card-glow"></div>
                        <div className="contact-card-icon-wrapper">
                          <div className="contact-card-icon">{info.icon}</div>
                          <div className="contact-card-icon-bg"></div>
                        </div>
                        <div className="contact-card-content">
                          <h4 className="contact-card-label">{info.label}</h4>
                          <p className="contact-card-value">{info.value}</p>
                        </div>
                      </div>
                    )}
                  </ThreeDCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="contact-form-section"
          >
            <ThreeDCard intensity={25}>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-header">
                  <div className="form-icon">💬</div>
                  <div>
                    <h3 className="form-title">Send Me a Message</h3>
                    <p className="form-subtitle">Fill out the form below and I'll get back to you as soon as possible.</p>
                  </div>
                </div>

                <div className="form-fields">
                  <div className={`form-group ${focusedField === 'name' ? 'focused-group' : ''}`}>
                    <label className="form-label">
                      <span className="label-icon">👤</span>
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`form-input ${focusedField === 'name' ? 'focused' : ''}`}
                    />
                  </div>

                  <div className={`form-group ${focusedField === 'email' ? 'focused-group' : ''}`}>
                    <label className="form-label">
                      <span className="label-icon">✉️</span>
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`form-input ${focusedField === 'email' ? 'focused' : ''}`}
                    />
                  </div>

                  <div className={`form-group ${focusedField === 'subject' ? 'focused-group' : ''}`}>
                    <label className="form-label">
                      <span className="label-icon">📌</span>
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="What's this about?"
                      value={formData.subject}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('subject')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`form-input ${focusedField === 'subject' ? 'focused' : ''}`}
                    />
                  </div>

                  <div className={`form-group ${focusedField === 'message' ? 'focused-group' : ''}`}>
                    <label className="form-label">
                      <span className="label-icon">💭</span>
                      Message
                    </label>
                    <textarea
                      name="message"
                      placeholder="Tell me about your project or idea..."
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      required
                      rows="6"
                      className={`form-input form-textarea ${focusedField === 'message' ? 'focused' : ''}`}
                    ></textarea>
                  </div>
                </div>

                <motion.button
                  type="submit"
                  className="btn-primary form-submit-btn"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="btn-bg"></span>
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>SEND MESSAGE</span>
                      <motion.span 
                        className="btn-arrow"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </>
                  )}
                </motion.button>

                {/* Status Messages */}
                {submitStatus === 'success' && (
                  <motion.div
                    className="form-status-message form-success"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <span className="status-icon">✓</span>
                    <span>Message sent successfully! I'll get back to you soon.</span>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    className="form-status-message form-error"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <span className="status-icon">✗</span>
                    <span>
                      {(EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' || 
                        EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID' || 
                        EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') 
                        ? 'Email service not configured. Please check EMAILJS_SETUP.md for setup instructions.'
                        : 'Failed to send message. Please try again or contact me directly via email.'}
                    </span>
                  </motion.div>
                )}
              </form>
            </ThreeDCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
