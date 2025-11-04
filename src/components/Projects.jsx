import { motion } from 'framer-motion'
import ThreeDCard from './ThreeDCard'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Laravel Wallet System',
      description: 'A comprehensive Laravel package for managing user balances, deposits, withdrawals, credits, debits, and refunds. Features transaction tracking, cache-based locks for concurrency safety, and easy integration with existing Laravel applications.',
      tech: ['Laravel', 'PHP', 'MySQL', 'Cache Locks', 'Composer Package'],
      image: '💳',
      links: {
        packagist: 'https://packagist.org/packages/aniket/laravel-wallet-system',
        github: 'https://github.com/Aniket11prajapati/laravel-wallet',
        demo: null
      },
      stats: {
        installs: '80+',
        stars: '5',
        version: 'v1.0.0'
      },
      featured: true
    },
    {
      id: 2,
      title: 'Fundsheet - Portfolio Management Platform',
      description: 'A comprehensive SaaS platform for PE & VC funds to track portfolio metrics, calculate fund KPIs (IRR, MOIC, DPI), automate LP reporting, manage exit planning, and streamline portfolio operations. Trusted by leading VC & PE funds worldwide.',
      tech: ['Laravel', 'MySQL', 'Livewire', 'Vue.js', 'SaaS', 'PHP'],
      image: '📊',
      links: {
        website: 'https://fundsheet.app/',
        demo: null
      },
      features: [
        'Portfolio Metrics Tracking',
        'Fund KPIs Calculation',
        'Automated LP Reporting',
        'Exit Planning & Waterfalls',
        'Collaborative Access Control'
      ],
      featured: true
    },
    {
      id: 3,
      title: 'Payout System API - Singhai Traders',
      description: (
        <>
          A comprehensive REST API payment system with multiple payment gateway integrations including <strong>HDFC</strong>, <strong>YES Bank</strong>, <strong>Easbuzz</strong>, <strong>Encash Payg</strong>, <strong>Neoforte</strong>, <strong>Lemon Pay</strong>, <strong>EKO</strong>, <strong>Easepay</strong>, and more. Features <strong>virtual wallet system</strong>, authentication, webhooks, IP whitelisting, bank transfers, UPI transfers, bulk transfers, transaction management, and real-time balance tracking.
        </>
      ),
      tech: ['Laravel', 'MySQL', 'REST API', 'Payment Gateways', 'Virtual Wallet', 'PHP'],
      image: '💸',
      links: {
        website: 'https://api.singhaitraders.in/api-docs',
        demo: null
      },
      features: [
        'Multiple Payment Gateway Integration',
        'Virtual Wallet System',
        'Bank & UPI Transfers',
        'Bulk Transfer Support',
        'Webhook Management',
        'IP Whitelisting & Security',
        'Real-time Balance Tracking',
        'Transaction History & Statements'
      ],
      featured: true
    },
    {
      id: 4,
      title: 'iQuantsGraph - Stock Market App',
      description: (
        <>
          A comprehensive <strong>stock market mobile application</strong> with <strong>REST API backend</strong> and <strong>admin panel</strong>. Features include <strong>third-party API integrations</strong>, real-time stock data, portfolio management, financial advisory services, business valuation, due diligence, and comprehensive investment analytics. Built with <strong>Laravel</strong>, <strong>MySQL</strong>, and <strong>Vue.js</strong> for seamless user experience.
        </>
      ),
      tech: ['Laravel', 'MySQL', 'Vue.js', 'REST API', 'Mobile App', 'PHP'],
      image: '📈',
      links: {
        website: 'https://www.iquantsgraph.com/',
        playstore: 'https://play.google.com/store/apps/details?id=com.hackerkernel.quants.android&hl=en_IN',
        demo: null
      },
      features: [
        'REST API Development',
        'Third-party API Integration',
        'Admin Panel Management',
        'Real-time Stock Data',
        'Portfolio Management',
        'Financial Advisory Services',
        'Business Valuation Tools',
        'Due Diligence Features'
      ],
      featured: true
    },
    {
      id: 5,
      title: 'Horsed - Equestrian Marketplace',
      description: (
        <>
          The UK's leading <strong>equestrian marketplace mobile application</strong> where users can buy and sell horse-related products. Built with <strong>Node.js</strong>, <strong>Express.js</strong>, and <strong>MySQL</strong> for the backend API, featuring <strong>Stripe payment gateway integration</strong>, comprehensive <strong>admin panel</strong>, real-time chat, advanced search filters, and secure transaction management. Designed for the equestrian community to easily buy, sell, and connect.
        </>
      ),
      tech: ['Node.js', 'Express.js', 'MySQL', 'Stripe', 'REST API', 'Admin Panel'],
      image: '🐴',
      links: {
        website: 'https://www.horsed.co.uk/',
        playstore: 'http://play.google.com/store/apps/details?id=com.horsed.app&hl=en_IN',
        demo: null
      },
      features: [
        'REST API Development',
        'Stripe Payment Integration',
        'Admin Panel Management',
        'Buy & Sell Marketplace',
        'Real-time Chat System',
        'Advanced Search & Filters',
        'Product Management',
        'Secure Transaction Handling'
      ],
      featured: true
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          MY <span className="accent">PROJECTS</span>
        </motion.h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ThreeDCard key={project.id} intensity={project.featured ? 25 : 20}>
              <motion.div
                className={`project-card ${project.featured ? 'featured-project' : ''}`}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
              >
                {project.featured && (
                  <div className="project-badge">
                    <span className="badge-icon">⭐</span>
                    <span>{project.links.packagist ? 'Featured Package' : 'Featured Project'}</span>
                  </div>
                )}
                <div className="project-icon">{project.image}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                {project.stats && (
                  <div className="project-stats">
                    <div className="stat-item">
                      <span className="stat-value">{project.stats.installs}</span>
                      <span className="stat-label">Installs</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-value">{project.stats.stars}</span>
                      <span className="stat-label">Stars</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-value">{project.stats.version}</span>
                      <span className="stat-label">Version</span>
                    </div>
                  </div>
                )}

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <motion.span 
                      key={tech} 
                      className="tech-tag"
                      whileHover={{ scale: 1.1, y: -2 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
                
                {project.features && (
                  <div className="project-features">
                    <h4 className="features-title">Key Features</h4>
                    <ul className="features-list">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="feature-item">
                          <span className="feature-check">✓</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="project-actions">
                  {project.links.packagist && (
                    <motion.a
                      href={project.links.packagist}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn-primary"
                      whileHover={{ scale: 1.05, boxShadow: '0 0 25px #00ffff' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      📦 Packagist
                    </motion.a>
                  )}
                  {project.links.github && (
                    <motion.a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn-secondary"
                      whileHover={{ scale: 1.05, boxShadow: '0 0 25px #ff00ff' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      💻 GitHub
                    </motion.a>
                  )}
                  {project.links.website && (
                    <motion.a
                      href={project.links.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn-primary"
                      whileHover={{ scale: 1.05, boxShadow: '0 0 25px #00ffff' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {project.links.website.includes('api-docs') ? '📚 API Documentation' : '🌐 Admin Panel'}
                    </motion.a>
                  )}
                  {project.links.playstore && (
                    <motion.a
                      href={project.links.playstore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn-secondary"
                      whileHover={{ scale: 1.05, boxShadow: '0 0 25px #ff00ff' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      📱 Google Play
                    </motion.a>
                  )}
                  {!project.links.packagist && !project.links.github && !project.links.website && !project.links.playstore && (
                    <motion.button
                      className="project-btn"
                      whileHover={{ boxShadow: '0 0 20px #00ffff' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      VIEW PROJECT
                    </motion.button>
                  )}
                </div>
              </motion.div>
            </ThreeDCard>
          ))}
        </div>
      </div>
    </section>
  )
}
