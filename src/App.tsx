import { useState } from 'react'
import { Navigation } from './components/Navigation'
import { ProjectCard } from './components/ProjectCard'
import { TaskManager } from './pages/TaskManager'
import { Weather } from './pages/Weather'
import { Portfolio } from './pages/Portfolio'
import { Analytics } from './pages/Analytics'
import { ExpenseTracker } from './pages/ExpenseTracker'
import './styles/App.css'

interface ProjectCardData {
  id: number
  title: string
  description: string
  tags: string[]
  page: string
}

function App() {
  const [currentPage, setCurrentPage] = useState('analytics')

  const projects: ProjectCardData[] = [
    {
      id: 1,
      title: 'Analytics Dashboard',
      description: 'Comprehensive analytics dashboard with real-time metrics, performance tracking, and data visualization.',
      tags: ['React', 'TypeScript', 'Data Analysis', 'Charts'],
      page: 'analytics'
    },
    {
      id: 2,
      title: 'Expense Tracker',
      description: 'Smart personal finance app to track spending, categorize expenses, and visualize your financial habits.',
      tags: ['React', 'TypeScript', 'Finance', 'Personal Budget'],
      page: 'expense-tracker'
    },
    {
      id: 3,
      title: 'Portfolio Dashboard',
      description: 'A modern React + TypeScript web application showcasing best practices in component architecture and responsive design.',
      tags: ['React', 'TypeScript', 'Vite', 'CSS3'],
      page: 'portfolio'
    },
    {
      id: 4,
      title: 'Task Manager',
      description: 'Feature-rich task management application with local storage persistence and intuitive UI.',
      tags: ['React', 'TypeScript', 'State Management'],
      page: 'task-manager'
    },
    {
      id: 5,
      title: 'Weather Dashboard',
      description: 'Real-time weather application with location-based forecasts and beautiful weather visualizations.',
      tags: ['React', 'API Integration', 'Responsive Design'],
      page: 'weather'
    }
  ]

  // Render different pages based on currentPage
  if (currentPage === 'analytics') {
    return (
      <div className="app">
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        <Analytics />
        <footer className="footer">
          <p>&copy; 2024 Portfolio Dashboard. Built with React & TypeScript.</p>
        </footer>
      </div>
    )
  }

  if (currentPage === 'expense-tracker') {
    return (
      <div className="app">
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        <ExpenseTracker />
        <footer className="footer">
          <p>&copy; 2024 Portfolio Dashboard. Built with React & TypeScript.</p>
        </footer>
      </div>
    )
  }

  if (currentPage === 'task-manager') {
    return (
      <div className="app">
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        <TaskManager />
        <footer className="footer">
          <p>&copy; 2024 Portfolio Dashboard. Built with React & TypeScript.</p>
        </footer>
      </div>
    )
  }

  if (currentPage === 'weather') {
    return (
      <div className="app">
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        <Weather />
        <footer className="footer">
          <p>&copy; 2024 Portfolio Dashboard. Built with React & TypeScript.</p>
        </footer>
      </div>
    )
  }

  if (currentPage === 'portfolio') {
    return (
      <div className="app">
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        <Portfolio />
        <footer className="footer">
          <p>&copy; 2024 Portfolio Dashboard. Built with React & TypeScript.</p>
        </footer>
      </div>
    )
  }

  // Home page
  return (
    <div className="app">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <header className="header">
        <div className="container">
          <h1 className="title">Portfolio Dashboard</h1>
          <p className="subtitle">React • TypeScript • Modern Web Development</p>
        </div>
      </header>

      <main className="container">
        <section className="about">
          <h2>Welcome</h2>
          <p>
            This is a showcase of modern React development practices. Built with TypeScript, Vite, and best-in-class web technologies. Click on any project below to explore.
          </p>
        </section>

        <section className="projects">
          <h2>Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <div key={project.id} onClick={() => setCurrentPage(project.page)}>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  onClick={() => setCurrentPage(project.page)}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="cta">
          <h2>Let's Build Something Amazing</h2>
          <p>Check out the code on GitHub and explore the possibilities.</p>
          <button className="button" onClick={() => setCurrentPage('portfolio')}>
            View All Projects →
          </button>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2024 Portfolio Dashboard. Built with React & TypeScript.</p>
      </footer>
    </div>
  )
}

export default App
