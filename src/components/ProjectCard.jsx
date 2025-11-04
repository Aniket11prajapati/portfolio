import { motion } from 'framer-motion'
import ThreeDCard from './ThreeDCard'

export default function ProjectCard({ project, index }) {
  return (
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
              {project.links.website.includes('api-docs') ? '📚 API Documentation' : project.links.website.includes('iquantsgraph') || project.links.website.includes('horsed') ? '🌐 Website' : '🌐 Admin Panel'}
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
  )
}

