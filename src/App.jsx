import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

// Pages & Components
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'
import LenderDashboard from './pages/LenderDashboard'
import BorrowerDashboard from './pages/BorrowerDashboard'
import AnalystDashboard from './pages/AnalystDashboard'
import LoanDetails from './pages/LoanDetails'
import Navigation from './components/Navigation'

function App() {
  const [user, setUser] = useState(null)
  const [loans, setLoans] = useState([])
  const [users, setUsers] = useState([])
  const [transactions, setTransactions] = useState([])

  // Initialize sample data
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }

    // Load data from localStorage
    const savedLoans = localStorage.getItem('loans')
    const savedUsers = localStorage.getItem('users')
    const savedTransactions = localStorage.getItem('transactions')

    if (savedLoans) setLoans(JSON.parse(savedLoans))
    if (savedUsers) setUsers(JSON.parse(savedUsers))
    if (savedTransactions) setTransactions(JSON.parse(savedTransactions))
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('currentUser', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('currentUser')
  }

  const addLoan = (loanData) => {
    const newLoan = {
      id: Date.now(),
      ...loanData,
      createdAt: new Date(),
      status: 'active'
    }
    const updatedLoans = [...loans, newLoan]
    setLoans(updatedLoans)
    localStorage.setItem('loans', JSON.stringify(updatedLoans))
    return newLoan
  }

  const updateLoan = (loanId, updates) => {
    const updatedLoans = loans.map(loan =>
      loan.id === loanId ? { ...loan, ...updates } : loan
    )
    setLoans(updatedLoans)
    localStorage.setItem('loans', JSON.stringify(updatedLoans))
  }

  const addTransaction = (transactionData) => {
    const newTransaction = {
      id: Date.now(),
      ...transactionData,
      timestamp: new Date()
    }
    const updatedTransactions = [...transactions, newTransaction]
    setTransactions(updatedTransactions)
    localStorage.setItem('transactions', JSON.stringify(updatedTransactions))
    return newTransaction
  }

  if (!user) {
    return <Login onLogin={handleLogin} setUsers={setUsers} />
  }

  return (
    <Router>
      <div className="app-container">
        <Navigation user={user} onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Navigate to={`/${user.role}`} />} />
          <Route
            path="/admin/*"
            element={user.role === 'admin' ? (
              <AdminDashboard users={users} setUsers={setUsers} loans={loans} transactions={transactions} />
            ) : (
              <Navigate to="/" />
            )}
          />
          <Route
            path="/lender/*"
            element={user.role === 'lender' ? (
              <LenderDashboard user={user} loans={loans} addLoan={addLoan} updateLoan={updateLoan} addTransaction={addTransaction} transactions={transactions} />
            ) : (
              <Navigate to="/" />
            )}
          />
          <Route
            path="/borrower/*"
            element={user.role === 'borrower' ? (
              <BorrowerDashboard user={user} loans={loans} addLoan={addLoan} addTransaction={addTransaction} transactions={transactions} />
            ) : (
              <Navigate to="/" />
            )}
          />
          <Route
            path="/analyst/*"
            element={user.role === 'analyst' ? (
              <AnalystDashboard loans={loans} transactions={transactions} />
            ) : (
              <Navigate to="/" />
            )}
          />
          <Route path="/loan/:id" element={<LoanDetails loans={loans} addTransaction={addTransaction} />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
