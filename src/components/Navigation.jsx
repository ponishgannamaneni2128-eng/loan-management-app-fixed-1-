import { LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import './Navigation.css'

export default function Navigation({ user, onLogout }) {
  const [isOpen, setIsOpen] = useState(false)

  const getRoleDisplay = (role) => {
    const roleMap = {
      admin: '👨‍💼 Admin',
      lender: '🏦 Lender',
      borrower: '👤 Borrower',
      analyst: '📊 Analyst'
    }
    return roleMap[role] || role
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <span className="brand-icon">💰</span>
          <h1>LoanHub</h1>
        </div>

        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <div className="user-info">
            <div className="user-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
            <div className="user-details">
              <p className="user-name">{user?.name}</p>
              <p className="user-role">{getRoleDisplay(user?.role)}</p>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="btn btn-logout"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        <button
          className="hamburger"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  )
}
