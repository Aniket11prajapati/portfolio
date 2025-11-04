import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = ['Home', 'About', 'Skills', 'Projects', 'Game', 'Contact']

  const scrollToSection = (section) => {
    if (location.pathname !== '/') {
      // If not on home page, navigate to home first
      window.location.href = `/#${section.toLowerCase()}`
      return
    }
    const element = document.getElementById(section.toLowerCase())
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleNavClick = (item) => {
    if (item === 'Home') {
      if (location.pathname !== '/') {
        navigate('/')
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    } else if (item === 'Projects' && location.pathname === '/') {
      // Scroll to projects section on home page
      scrollToSection('projects')
    } else if (item === 'Projects') {
      // Navigate to projects page
      navigate('/projects')
    } else {
      scrollToSection(item)
    }
  }

  return (
    <motion.header
      className={`header ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="header-container">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <motion.div
            className="logo"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="logo-text">PORTFOLIO</span>
            <span className="logo-accent">_</span>
          </motion.div>
        </Link>
        <nav className="nav">
          {navItems.map((item, index) => (
            <motion.button
              key={item}
              className="nav-item"
              onClick={() => handleNavClick(item)}
              whileHover={{ scale: 1.1, color: '#00ffff' }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {item}
            </motion.button>
          ))}
        </nav>
      </div>
    </motion.header>
  )
}

