import { motion } from 'framer-motion'
import ThreeDCard from './ThreeDCard'

export default function Skills() {
  const skillCategories = [
    {
      category: 'Backend Core',
      skills: ['PHP', 'Laravel', 'Node.js', 'Express.js', 'Python'],
      icon: '⚙️',
      color: '#00ffff'
    },
    {
      category: 'Frontend',
      skills: ['Angular', 'React', 'JavaScript','Jquery', 'Bootstrap', 'Tailwind CSS', 'TypeScript', 'HTML5', 'CSS3', 'Three.js'],
      icon: '🎨',
      color: '#ff00ff'
    },
    {
      category: 'Databases',
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'],
      icon: '💾',
      color: '#00ffff'
    },
    {
      category: 'Cloud & DevOps',
      skills: ['AWS', 'DigitalOcean', 'Firebase', 'Docker', 'Git'],
      icon: '☁️',
      color: '#ff00ff'
    },
    {
      category: 'CMS Platforms',
      skills: ['WordPress', 'WooCommerce'],
      icon: '📝',
      color: '#00ffff'
    },
    {
      category: 'Tools & Technologies',
      skills: ['REST API','OpenAI', 'GraphQL', 'WebSocket', 'API Integration'],
      icon: '🛠️',
      color: '#ff00ff'
    },
    {
      category: 'Frameworks & Libraries',
      skills: ['Vue.js', 'Livewire', 'Bootstrap', 'Tailwind CSS'],
      icon: '📚',
      color: '#00ffff'
    }
  ]

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          MY <span className="accent">SKILLS</span>
        </motion.h2>
        <div className="skills-categories">
          {skillCategories.map((category, categoryIndex) => (
            <ThreeDCard key={category.category} intensity={20}>
              <motion.div
                className="skill-category"
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: categoryIndex * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
              >
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h3 className="category-title">{category.category}</h3>
              </div>
              <div className="category-skills">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    className="skill-item"
                    initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                    whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.4, 
                      delay: (categoryIndex * 0.1) + (skillIndex * 0.05),
                      type: "spring",
                      stiffness: 200
                    }}
                    whileHover={{ 
                      scale: 1.15, 
                      rotateY: 5,
                      rotateX: 5,
                      boxShadow: `0 0 25px ${category.color}, 0 0 50px ${category.color}`,
                      borderColor: category.color,
                      z: 10
                    }}
                    style={{ 
                      borderColor: category.color,
                      transformStyle: 'preserve-3d'
                    }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
              </motion.div>
            </ThreeDCard>
          ))}
        </div>
      </div>
    </section>
  )
}

