import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import ProjectCard from '../components/ProjectCard'
import { getAllProjects, getCategories } from '../data/projectsData'

export default function AllProjects() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const categories = getCategories()
  const allProjects = getAllProjects()

  const filteredProjects = useMemo(() => {
    let filtered = allProjects

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(project => project.category === selectedCategory)
    }

    // Filter by search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      filtered = filtered.filter(project => 
        project.title.toLowerCase().includes(term) ||
        project.tech.some(tech => tech.toLowerCase().includes(term)) ||
        (project.description && typeof project.description === 'string' && project.description.toLowerCase().includes(term))
      )
    }

    return filtered
  }, [searchTerm, selectedCategory, allProjects])

  return (
    <div className="App">
      <Header />
      <main>
        <section className="all-projects-page">
          <div className="container">
            <motion.div
              className="page-header"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="page-title">
                ALL <span className="accent">PROJECTS</span>
              </h1>
              <p className="page-subtitle">
                Explore my complete portfolio of {allProjects.length}+ projects across various technologies and domains
              </p>
            </motion.div>

            <motion.div
              className="projects-filters"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="search-box">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search projects by name, technology, or keyword..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>

              <div className="category-filters">
                {categories.map((category) => (
                  <motion.button
                    key={category}
                    className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {category}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            <div className="projects-count">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Showing {filteredProjects.length} of {allProjects.length} projects
              </motion.span>
            </div>

            {filteredProjects.length > 0 ? (
              <div className="projects-grid">
                {filteredProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>
            ) : (
              <motion.div
                className="no-projects"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <div className="no-projects-icon">🔍</div>
                <h3>No projects found</h3>
                <p>Try adjusting your search or filter criteria</p>
              </motion.div>
            )}
          </div>
        </section>
      </main>
      <footer className="footer">
        <p>&copy; 2024 Aniket Prajapati. Built with React & Three.js</p>
      </footer>
    </div>
  )
}

