import { Header } from '../components/Header'
import { ProjectCard } from '../components/ProjectCard'
import { useState } from 'react'
import '../styles/Portfolio.css'

interface Project {
  id: number
  title: string
  description: string
  details: string
  tags: string[]
  features: string[]
  category: string
}

interface Skill {
  name: string
  proficiency: 'Expert' | 'Advanced' | 'Intermediate'
  level: number
}

interface Achievement {
  id: number
  title: string
  description: string
  icon: string
}

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  
  const projects: Project[] = [
    {
      id: 1,
      category: 'Dashboard',
      title: 'Analytics Dashboard',
      description: 'Executive dashboard with real-time KPI metrics and data export capabilities.',
      details: 'Professional analytics platform featuring metrics tracking, traffic visualization, CSV export, date range filtering, and real-time notifications.',
      tags: ['React', 'TypeScript', 'Chart.js', 'CSV Export', 'Advanced UI'],
      features: ['KPI Metrics', 'Data Export', 'Date Filtering', 'Notifications', 'Traffic Charts', 'Device Breakdown'],
    },
    {
      id: 2,
      category: 'Finance',
      title: 'Expense Tracker',
      description: 'Personal finance management with budget tracking, alerts, and spending analysis.',
      details: 'Comprehensive expense tracking with monthly budgets per category, over-budget alerts at 80%, visual progress bars, CSV export, and real-time notifications.',
      tags: ['React', 'TypeScript', 'State Management', 'Budget Tracking', 'Data Visualization'],
      features: ['Budget Goals', 'Over-Budget Alerts', 'Progress Bars', 'CSV Export', 'Category Breakdown', 'Spending Analysis'],
    },
    {
      id: 3,
      category: 'Productivity',
      title: 'Task Manager Pro',
      description: 'Advanced task management with priorities, recurring tasks, due dates, and smart filtering.',
      details: 'Production-grade task manager featuring priority levels (High/Medium/Low), 7 task categories, due date tracking with 3-day early warnings, recurring task support, advanced filtering, smart sorting, and real-time statistics.',
      tags: ['React', 'TypeScript', 'Advanced Filtering', 'State Management', 'Complex Logic'],
      features: ['Priority System', 'Recurring Tasks', 'Due Dates', '3-Day Warnings', 'Category Filtering', 'Smart Sorting', 'Task Statistics'],
    },
    {
      id: 4,
      category: 'Dashboard',
      title: 'Weather Dashboard',
      description: 'Real-time weather with radar mapping, temperature trends, and city search.',
      details: 'Interactive weather dashboard featuring Leaflet-based radar maps with dynamic city markers, temperature trend charts, 5-day forecasts, and responsive city selection.',
      tags: ['React', 'TypeScript', 'Leaflet', 'Chart.js', 'Data Visualization'],
      features: ['Radar Maps', 'Temperature Charts', '5-Day Forecast', 'City Markers', 'Live Climate Data', 'Responsive'],
    },
  ]

  const skills: Skill[] = [
    { name: 'React & Component Architecture', proficiency: 'Expert', level: 95 },
    { name: 'TypeScript & Type Safety', proficiency: 'Expert', level: 92 },
    { name: 'State Management & Complex Logic', proficiency: 'Advanced', level: 88 },
    { name: 'CSS3 & Responsive Design', proficiency: 'Expert', level: 94 },
    { name: 'Data Visualization (Chart.js)', proficiency: 'Advanced', level: 85 },
    { name: 'Advanced Filtering & Sorting', proficiency: 'Advanced', level: 87 },
  ]

  const achievements: Achievement[] = [
    {
      id: 1,
      title: 'Task Master',
      description: 'Built advanced task manager with priorities, categories, and recurring tasks',
      icon: '✅',
    },
    {
      id: 2,
      title: 'Data Visualizer',
      description: 'Created interactive charts and analytics dashboards with Chart.js integration',
      icon: '📊',
    },
    {
      id: 3,
      title: 'Financial Expert',
      description: 'Implemented budget tracking with smart alerts and spending analysis',
      icon: '💰',
    },
    {
      id: 4,
      title: 'UI/UX Master',
      description: 'Designed professional interfaces with gradients, animations, and responsive layouts',
      icon: '🎨',
    },
  ]

  const categories = ['All', ...new Set(projects.map(p => p.category))]
  const filteredProjects = selectedCategory === 'All' ? projects : projects.filter(p => p.category === selectedCategory)

  const getProficiencyColor = (level: number): string => {
    if (level >= 90) return '#10b981'
    if (level >= 80) return '#f59e0b'
    return '#6366f1'
  }

  return (
    <div className="portfolio-page">
      <Header title="💼 Portfolio" subtitle="Showcase of Projects & Skills" />

      <div className="container">
        {/* Portfolio Statistics */}
        <section className="stats-section">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">4</div>
              <div className="stat-label">Projects Completed</div>
              <div className="stat-bar" style={{width: '80%', backgroundColor: '#6366f1'}}></div>
            </div>
            <div className="stat-card">
              <div className="stat-number">2K+</div>
              <div className="stat-label">Lines of Code</div>
              <div className="stat-bar" style={{width: '85%', backgroundColor: '#0ea5e9'}}></div>
            </div>
            <div className="stat-card">
              <div className="stat-number">12+</div>
              <div className="stat-label">Technologies</div>
              <div className="stat-bar" style={{width: '90%', backgroundColor: '#10b981'}}></div>
            </div>
            <div className="stat-card">
              <div className="stat-number">∞</div>
              <div className="stat-label">Growing Skills</div>
              <div className="stat-bar" style={{width: '100%', backgroundColor: '#f59e0b'}}></div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="achievements-section">
          <h2>🏆 Achievements & Highlights</h2>
          <div className="achievements-grid">
            {achievements.map((achievement) => (
              <div key={achievement.id} className="achievement-card">
                <div className="achievement-icon">{achievement.icon}</div>
                <h3>{achievement.title}</h3>
                <p>{achievement.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Projects with Filtering */}
        <section className="portfolio-section">
          <h2>Featured Projects</h2>
          
          <div className="filter-buttons">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="portfolio-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="portfolio-item">
                <div className="project-header">
                  <ProjectCard
                    title={project.title}
                    description={project.description}
                    tags={project.tags}
                  />
                  <div className="category-badge">{project.category}</div>
                </div>
                <div className="project-details">
                  <p className="details-text">{project.details}</p>
                  <div className="features-list">
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.map((feature, idx) => (
                        <li key={idx}>✨ {feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills with Proficiency */}
        <section className="skills-proficiency-section">
          <h2>💡 Skills & Proficiency</h2>
          <div className="proficiency-grid">
            {skills.map((skill, idx) => {
              const getProficiencyBadge = (prof: string) => {
                if (prof === 'Expert') return '⭐⭐⭐'
                if (prof === 'Advanced') return '⭐⭐'
                return '⭐'
              }
              return (
                <div key={idx} className="proficiency-item">
                  <div className="proficiency-header">
                    <div>
                      <h3>{skill.name}</h3>
                      <span className="proficiency-badge">{getProficiencyBadge(skill.proficiency)}</span>
                    </div>
                    <span className="proficiency-label">{skill.level}%</span>
                  </div>
                  <div className="proficiency-bar">
                    <div 
                      className="proficiency-fill" 
                      style={{
                        width: `${skill.level}%`,
                        backgroundColor: getProficiencyColor(skill.level)
                      }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Technology Categories */}
        <section className="skills-section">
          <h2>🛠️ Technology Stack</h2>
          <div className="tech-grid">
            <div className="tech-card">
              <h3>🎨 Frontend</h3>
              <ul>
                <li>React 18+</li>
                <li>TypeScript 5.2+</li>
                <li>CSS3 & Grid/Flexbox</li>
                <li>Responsive Design</li>
              </ul>
            </div>
            <div className="tech-card">
              <h3>📊 Data & Visualization</h3>
              <ul>
                <li>Chart.js</li>
                <li>Leaflet Maps</li>
                <li>Data Analysis</li>
                <li>CSV Export</li>
              </ul>
            </div>
            <div className="tech-card">
              <h3>⚙️ Tools & Build</h3>
              <ul>
                <li>Vite 5.4+</li>
                <li>Git & GitHub</li>
                <li>npm/NPX</li>
                <li>VS Code</li>
              </ul>
            </div>
            <div className="tech-card">
              <h3>✅ Best Practices</h3>
              <ul>
                <li>Component Architecture</li>
                <li>Advanced State Mgmt</li>
                <li>Performance Optimization</li>
                <li>Type Safety & Testing</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact-section">
          <h2>📮 Get In Touch</h2>
          <p className="contact-subtitle">Let's collaborate on your next project!</p>
          <div className="contact-buttons">
            <button className="contact-btn github">🐙 GitHub</button>
            <button className="contact-btn linkedin">💼 LinkedIn</button>
            <button className="contact-btn email">✉️ Email</button>
            <button className="contact-btn resume">📄 Resume</button>
          </div>
        </section>
      </div>
    </div>
  )
}
