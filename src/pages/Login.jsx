import { useState } from 'react'
import { LogIn } from 'lucide-react'
import './Login.css'

const DEFAULT_SAMPLE_USERS = [
  { id: 1, name: 'Admin User', email: 'admin@loanhub.com', password: 'admin123', role: 'admin' },
  { id: 2, name: 'John Lender', email: 'lender@loanhub.com', password: 'lender123', role: 'lender' },
  { id: 3, name: 'Jane Borrower', email: 'borrower@loanhub.com', password: 'borrower123', role: 'borrower' },
  { id: 4, name: 'Analyst Pro', email: 'analyst@loanhub.com', password: 'analyst123', role: 'analyst' }
]

function getAllUsers() {
  try {
    const saved = localStorage.getItem('registeredUsers')
    const registered = saved ? JSON.parse(saved) : []
    const merged = [...DEFAULT_SAMPLE_USERS]
    for (const ru of registered) {
      if (!merged.find(u => u.email === ru.email)) {
        merged.push(ru)
      }
    }
    return merged
  } catch {
    return DEFAULT_SAMPLE_USERS
  }
}

function saveRegisteredUser(newUser) {
  try {
    const saved = localStorage.getItem('registeredUsers')
    const registered = saved ? JSON.parse(saved) : []
    registered.push(newUser)
    localStorage.setItem('registeredUsers', JSON.stringify(registered))
  } catch (e) {
    console.error('Failed to save user', e)
  }
}

export default function Login({ onLogin, setUsers }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [name, setName] = useState('')
  const [role, setRole] = useState('borrower')

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    const allUsers = getAllUsers()
    const user = allUsers.find(u => u.email === email && u.password === password)

    if (user) {
      const { password: _pwd, ...userWithoutPassword } = user
      onLogin(userWithoutPassword)
      setUsers(allUsers.map(({ password: _p, ...u }) => u))
    } else {
      setError('Invalid email or password. Please check your credentials.')
    }
  }

  const handleSignUp = (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!name || !email || !password) {
      setError('Please fill in all fields')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    const allUsers = getAllUsers()
    if (allUsers.some(u => u.email === email)) {
      setError('Email already registered. Please login instead.')
      return
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role
    }

    saveRegisteredUser(newUser)

    const updatedAll = [...allUsers, newUser]
    setUsers(updatedAll.map(({ password: _p, ...u }) => u))

    setSuccess('Account created successfully! Please login with your credentials.')
    setIsSignUp(false)
    setPassword('')
    setName('')
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <span className="login-icon">💰</span>
          <h1>LoanHub</h1>
          <p>Financial Loan Management System</p>
        </div>

        <form onSubmit={isSignUp ? handleSignUp : handleLogin} className="login-form">
          <h2>{isSignUp ? 'Create Account' : 'Welcome Back'}</h2>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          {isSignUp && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
              />
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          {isSignUp && (
            <div className="form-group">
              <label>Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="borrower">Borrower</option>
                <option value="lender">Lender</option>
                <option value="analyst">Financial Analyst</option>
              </select>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-block">
            <LogIn size={20} />
            {isSignUp ? 'Create Account' : 'Login'}
          </button>
        </form>

        <div className="login-divider">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}
        </div>

        <button
          onClick={() => {
            setIsSignUp(!isSignUp)
            setError('')
            setSuccess('')
            setEmail('')
            setPassword('')
            setName('')
          }}
          className="btn btn-outline btn-block"
        >
          {isSignUp ? 'Sign In' : 'Create Account'}
        </button>

        {!isSignUp && (
          <div className="demo-credentials">
            <p><strong>Demo Credentials:</strong></p>
            <ul>
              <li><strong>Admin:</strong> admin@loanhub.com / admin123</li>
              <li><strong>Lender:</strong> lender@loanhub.com / lender123</li>
              <li><strong>Borrower:</strong> borrower@loanhub.com / borrower123</li>
              <li><strong>Analyst:</strong> analyst@loanhub.com / analyst123</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
