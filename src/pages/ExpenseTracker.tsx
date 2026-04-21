import { useState } from 'react'
import '../styles/ExpenseTracker.css'

interface Expense {
  id: number
  description: string
  amount: number
  category: string
  date: string
}

interface Notification {
  id: number
  message: string
  type: 'warning' | 'success'
}

export function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: 1, description: 'Groceries', amount: 45.50, category: 'Food', date: '2024-04-20' },
    { id: 2, description: 'Gas', amount: 52.00, category: 'Transportation', date: '2024-04-19' },
    { id: 3, description: 'Movie tickets', amount: 28.00, category: 'Entertainment', date: '2024-04-18' },
    { id: 4, description: 'Coffee', amount: 5.50, category: 'Food', date: '2024-04-18' },
    { id: 5, description: 'Gym membership', amount: 50.00, category: 'Health', date: '2024-04-17' },
  ])

  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [filterCategory, setFilterCategory] = useState('All')
  const [notifications, setNotifications] = useState<Notification[]>([])

  const categories = ['Food', 'Transportation', 'Entertainment', 'Health', 'Shopping', 'Utilities', 'Other']
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [budgets, _setBudgets] = useState<Record<string, number>>({
    'Food': 300,
    'Transportation': 200,
    'Entertainment': 150,
    'Health': 100,
    'Shopping': 250,
    'Utilities': 150,
    'Other': 100
  })

  const addNotification = (message: string, type: 'warning' | 'success') => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 3000)
  }

  const addExpense = () => {
    if (description && amount) {
      const expenseAmount = parseFloat(amount)
      const newExpense: Expense = {
        id: Math.max(0, ...expenses.map(e => e.id)) + 1,
        description,
        amount: expenseAmount,
        category,
        date
      }
      setExpenses([newExpense, ...expenses])

      // Check if over budget
      const categorySpent = expenses
        .filter(e => e.category === category)
        .reduce((sum, e) => sum + e.amount, 0) + expenseAmount
      
      if (categorySpent > budgets[category] * 0.8) {
        addNotification(`⚠️ ${category} spending approaching budget limit!`, 'warning')
      } else {
        addNotification('✅ Expense added successfully!', 'success')
      }

      setDescription('')
      setAmount('')
      setCategory('Food')
      setDate(new Date().toISOString().split('T')[0])
    }
  }

  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter(e => e.id !== id))
    addNotification('🗑️ Expense deleted', 'success')
  }

  const exportToCSV = () => {
    const csv = [
      ['Date', 'Description', 'Category', 'Amount'],
      ...expenses.map(e => [e.date, e.description, e.category, `$${e.amount.toFixed(2)}`])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `expenses-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
    addNotification('📥 Expenses exported successfully!', 'success')
  }

  const filteredExpenses = filterCategory === 'All' 
    ? expenses 
    : expenses.filter(e => e.category === filterCategory)

  const total = filteredExpenses.reduce((sum, e) => sum + e.amount, 0)

  const categoryTotals = categories.map(cat => ({
    category: cat,
    total: expenses
      .filter(e => e.category === cat)
      .reduce((sum, e) => sum + e.amount, 0),
    budget: budgets[cat]
  }))

  const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
      'Food': '#f59e0b',
      'Transportation': '#3b82f6',
      'Entertainment': '#8b5cf6',
      'Health': '#ec4899',
      'Shopping': '#06b6d4',
      'Utilities': '#10b981',
      'Other': '#6b7280'
    }
    return colors[category] || '#6b7280'
  }

  const getBgColor = (category: string): string => {
    const colors: Record<string, string> = {
      'Food': 'rgba(245, 158, 11, 0.1)',
      'Transportation': 'rgba(59, 130, 246, 0.1)',
      'Entertainment': 'rgba(139, 92, 246, 0.1)',
      'Health': 'rgba(236, 72, 153, 0.1)',
      'Shopping': 'rgba(6, 182, 212, 0.1)',
      'Utilities': 'rgba(16, 185, 129, 0.1)',
      'Other': 'rgba(107, 114, 128, 0.1)'
    }
    return colors[category] || 'rgba(107, 114, 128, 0.1)'
  }

  return (
    <div className="expense-tracker">
      <div className="tracker-header">
        <h1>💰 Expense Tracker</h1>
        <p>Track and manage your personal expenses with ease</p>
      </div>

      {/* Notifications */}
      <div className="notifications-container">
        {notifications.map((notif) => (
          <div key={notif.id} className={`notification notification-${notif.type}`}>
            {notif.message}
          </div>
        ))}
      </div>

      <div className="tracker-grid">
        {/* Add Expense Form */}
        <div className="add-expense-section">
          <div className="form-card">
            <h2>Add New Expense</h2>
            
            <div className="form-group">
              <label>Description</label>
              <input
                type="text"
                placeholder="e.g., Groceries, Gas, etc."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Amount ($)</label>
                <input
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <button className="btn-primary" onClick={addExpense}>
              ➕ Add Expense
            </button>
          </div>

          {/* Summary Cards */}
          <div className="summary-cards">
            <div className="summary-card">
              <h3>Total Spent</h3>
              <p className="summary-value">${expenses.reduce((sum, e) => sum + e.amount, 0).toFixed(2)}</p>
            </div>
            <div className="summary-card">
              <h3>Filtered Total</h3>
              <p className="summary-value">${total.toFixed(2)}</p>
            </div>
            <div className="summary-card">
              <h3>Avg. Expense</h3>
              <p className="summary-value">${(filteredExpenses.length > 0 ? total / filteredExpenses.length : 0).toFixed(2)}</p>
            </div>
            <div className="summary-card">
              <h3>Item Count</h3>
              <p className="summary-value">{filteredExpenses.length}</p>
            </div>
          </div>

          {/* New Export Button */}
          <button className="btn-export" onClick={exportToCSV}>
            📥 Export as CSV
          </button>
        </div>

        {/* Budget Goals */}
        <div className="breakdown-section">
          <div className="breakdown-card">
            <h2>Monthly Budgets</h2>
            <div className="category-list">
              {categoryTotals.map(({ category, total, budget }) => {
                const percentage = Math.min((total / budget) * 100, 100)
                const isOverBudget = total > budget
                return (
                  <div key={category} className="category-item">
                    <div className="category-header">
                      <span className="category-name">{category}</span>
                      <span className={`budget-status ${isOverBudget ? 'over' : ''}`}>
                        ${total.toFixed(2)} / ${budget.toFixed(2)}
                      </span>
                    </div>
                    <div className="budget-bar">
                      <div 
                        className={`budget-fill ${isOverBudget ? 'over-budget' : ''}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Expenses List */}
      <div className="expenses-section">
        <div className="expenses-header">
          <h2>Recent Expenses</h2>
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${filterCategory === 'All' ? 'active' : ''}`}
              onClick={() => setFilterCategory('All')}
            >
              All
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${filterCategory === cat ? 'active' : ''}`}
                onClick={() => setFilterCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="expenses-list">
          {filteredExpenses.length > 0 ? (
            filteredExpenses.map(expense => (
              <div key={expense.id} className="expense-item">
                <div className="expense-left">
                  <div 
                    className="expense-category-badge"
                    style={{ 
                      backgroundColor: getBgColor(expense.category),
                      borderLeft: `4px solid ${getCategoryColor(expense.category)}`
                    }}
                  >
                    <span className="badge-text">{expense.category}</span>
                  </div>
                  <div className="expense-details">
                    <p className="expense-description">{expense.description}</p>
                    <p className="expense-date">{new Date(expense.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                </div>
                <div className="expense-right">
                  <span className="expense-amount">${expense.amount.toFixed(2)}</span>
                  <button 
                    className="btn-delete"
                    onClick={() => deleteExpense(expense.id)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <p>No expenses found</p>
              {filterCategory !== 'All' && (
                <button 
                  className="clear-filter"
                  onClick={() => setFilterCategory('All')}
                >
                  Clear filter
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
