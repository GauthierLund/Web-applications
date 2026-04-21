import { useState } from 'react'
import { Header } from '../components/Header'
import '../styles/TaskManager.css'

interface Task {
  id: number
  text: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  category: string
  dueDate: string
  recurring: boolean
  recurringInterval?: 'daily' | 'weekly' | 'monthly'
  createdAt: Date
}

interface Notification {
  id: number
  message: string
  type: 'success' | 'info'
}

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Learn React and TypeScript', completed: true, priority: 'high', category: 'Learning', dueDate: '2024-04-25', recurring: false, createdAt: new Date() },
    { id: 2, text: 'Build Portfolio Dashboard', completed: true, priority: 'high', category: 'Projects', dueDate: '2024-04-20', recurring: false, createdAt: new Date() },
    { id: 3, text: 'Deploy to GitHub Pages', completed: false, priority: 'medium', category: 'Projects', dueDate: '2024-04-22', recurring: false, createdAt: new Date() },
  ])
  const [input, setInput] = useState('')
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium')
  const [category, setCategory] = useState('Work')
  const [dueDate, setDueDate] = useState('')
  const [recurring, setRecurring] = useState(false)
  const [recurringInterval, setRecurringInterval] = useState<'daily' | 'weekly' | 'monthly'>('weekly')
  const [filterPriority, setFilterPriority] = useState<'all' | 'high' | 'medium' | 'low'>('all')
  const [filterCategory, setFilterCategory] = useState('All')
  const [filterStatus, setFilterStatus] = useState<'all' | 'completed' | 'pending'>('all')
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [sortBy, setSortBy] = useState<'dueDate' | 'priority' | 'created'>('dueDate')

  const categories = ['Work', 'Learning', 'Projects', 'Personal', 'Health', 'Shopping']

  const addNotification = (message: string, type: 'success' | 'info') => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 3000)
  }

  const addTask = () => {
    if (input.trim()) {
      const newTask: Task = {
        id: Date.now(),
        text: input,
        completed: false,
        priority,
        category,
        dueDate,
        recurring,
        recurringInterval: recurring ? recurringInterval : undefined,
        createdAt: new Date(),
      }
      setTasks([...tasks, newTask])
      setInput('')
      setDueDate('')
      setPriority('medium')
      setRecurring(false)
      addNotification('✅ Task added successfully!', 'success')
    }
  }

  const toggleTask = (id: number) => {
    setTasks(tasks.map((task) => {
      if (task.id === id) {
        const updatedTask = { ...task, completed: !task.completed }
        if (updatedTask.completed && updatedTask.recurring) {
          // Clone recurring task
          setTasks(prev => [...prev, {
            ...updatedTask,
            id: Date.now(),
            completed: false,
            createdAt: new Date()
          }])
        }
        return updatedTask
      }
      return task
    }))
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id))
    addNotification('🗑️ Task deleted', 'success')
  }

  const updateTaskPriority = (id: number, newPriority: 'low' | 'medium' | 'high') => {
    setTasks(tasks.map(t => t.id === id ? {...t, priority: newPriority} : t))
  }

  const filteredTasks = tasks
    .filter(t => filterPriority === 'all' || t.priority === filterPriority)
    .filter(t => filterCategory === 'All' || t.category === filterCategory)
    .filter(t => {
      if (filterStatus === 'completed') return t.completed
      if (filterStatus === 'pending') return !t.completed
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'dueDate') {
        if (!a.dueDate) return 1
        if (!b.dueDate) return -1
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      }
      if (sortBy === 'priority') {
        const priorityOrder = {low: 0, medium: 1, high: 2}
        return priorityOrder[b.priority] - priorityOrder[a.priority]
      }
      return b.createdAt.getTime() - a.createdAt.getTime()
    })

  const completedCount = tasks.filter((t) => t.completed).length
  const highPriorityCount = tasks.filter(t => t.priority === 'high' && !t.completed).length
  const dueSoonCount = tasks.filter(t => {
    if (!t.dueDate || t.completed) return false
    const daysUntilDue = Math.floor((new Date(t.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    return daysUntilDue <= 3 && daysUntilDue >= 0
  }).length

  const getPriorityColor = (p: string): string => {
    if (p === 'high') return '#ef4444'
    if (p === 'medium') return '#f59e0b'
    return '#10b981'
  }

  return (
    <div className="task-manager-page">
      <Header title="✅ Task Manager" subtitle="Organize your work with priorities, categories, and due dates" />

      {/* Notifications */}
      <div className="notifications-container">
        {notifications.map((notif) => (
          <div key={notif.id} className={`notification notification-${notif.type}`}>
            {notif.message}
          </div>
        ))}
      </div>
      
      <div className="container">
        {/* Stats */}
        <div className="task-stats">
          <div className="stat">
            <span className="stat-value">{tasks.length}</span>
            <span className="stat-label">Total Tasks</span>
          </div>
          <div className="stat">
            <span className="stat-value">{completedCount}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat">
            <span className="stat-value">{Math.round((completedCount / (tasks.length || 1)) * 100)}%</span>
            <span className="stat-label">Progress</span>
          </div>
          <div className="stat warning">
            <span className="stat-value">{highPriorityCount}</span>
            <span className="stat-label">High Priority</span>
          </div>
          <div className="stat alert">
            <span className="stat-value">{dueSoonCount}</span>
            <span className="stat-label">Due Soon</span>
          </div>
        </div>

        {/* Add Task Form */}
        <div className="task-form-card">
          <h2>Add New Task</h2>
          <div className="task-input-section">
            <div className="task-input-group">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTask()}
                placeholder="What do you need to do?"
                className="task-input"
              />
              <button onClick={addTask} className="button task-add-btn">
                ➕ Add Task
              </button>
            </div>

            <div className="task-form-fields">
              <div className="form-field">
                <label>Priority</label>
                <select value={priority} onChange={(e) => setPriority(e.target.value as any)}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div className="form-field">
                <label>Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>

              <div className="form-field checkbox-field">
                <label>
                  <input
                    type="checkbox"
                    checked={recurring}
                    onChange={(e) => setRecurring(e.target.checked)}
                  />
                  Recurring
                </label>
                {recurring && (
                  <select value={recurringInterval} onChange={(e) => setRecurringInterval(e.target.value as any)}>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="task-filters">
          <div className="filter-group">
            <label>Status:</label>
            {['all', 'pending', 'completed'].map(status => (
              <button
                key={status}
                className={`filter-btn ${filterStatus === status ? 'active' : ''}`}
                onClick={() => setFilterStatus(status as any)}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>

          <div className="filter-group">
            <label>Priority:</label>
            {['all', 'high', 'medium', 'low'].map(p => (
              <button
                key={p}
                className={`filter-btn ${filterPriority === p ? 'active' : ''}`}
                onClick={() => setFilterPriority(p as any)}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>

          <div className="filter-group">
            <label>Category:</label>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
              <option>All</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)}>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
              <option value="created">Created</option>
            </select>
          </div>
        </div>

        {/* Tasks List */}
        <div className="tasks-list">
          {filteredTasks.length === 0 ? (
            <p className="empty-state">No tasks found. Create one to get started! 🚀</p>
          ) : (
            filteredTasks.map((task) => (
              <div key={task.id} className="task-item">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="task-checkbox"
                />
                <div className="task-content">
                  <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                    {task.text}
                  </span>
                  <div className="task-meta">
                    <span 
                      className="task-priority"
                      style={{ color: getPriorityColor(task.priority) }}
                    >
                      {task.priority.toUpperCase()}
                    </span>
                    <span className="task-category">{task.category}</span>
                    {task.dueDate && (
                      <span className="task-due-date">
                        📅 {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    )}
                    {task.recurring && (
                      <span className="task-recurring">
                        🔄 {task.recurringInterval}
                      </span>
                    )}
                  </div>
                </div>
                <div className="task-actions">
                  <select
                    value={task.priority}
                    onChange={(e) => updateTaskPriority(task.id, e.target.value as any)}
                    className="task-priority-select"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Med</option>
                    <option value="high">High</option>
                  </select>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="task-delete-btn"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
