import '../styles/Navigation.css'

interface NavigationProps {
  currentPage: string
  onPageChange: (page: string) => void
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const pages = ['analytics', 'expense-tracker', 'task-manager', 'weather', 'portfolio']

  return (
    <nav className="navigation">
      <div className="container">
        <div className="nav-brand">
          <span className="nav-logo">📱 Portfolio</span>
        </div>
        <ul className="nav-links">
          {pages.map((page) => (
            <li key={page}>
              <button
                className={`nav-link ${currentPage === page ? 'active' : ''}`}
                onClick={() => onPageChange(page)}
              >
                {page === 'analytics' && '📊 Analytics'}
                {page === 'expense-tracker' && '💰 Expenses'}
                {page === 'task-manager' && '✅ Tasks'}
                {page === 'weather' && '🌤️ Weather'}
                {page === 'portfolio' && '💼 Portfolio'}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
