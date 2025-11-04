import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ThreeDCard from './ThreeDCard'
import { getFeaturedProjects } from '../data/projectsData'
import ProjectCard from './ProjectCard'

export default function FeaturedProjects() {
  const featuredProjects = getFeaturedProjects()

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
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        <motion.div
          className="view-all-projects"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link to="/projects" className="btn-primary view-all-btn">
            VIEW ALL PROJECTS →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

