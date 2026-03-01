import { useState } from 'react'
import { Plus, DollarSign, Calendar, TrendingDown } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

export default function BorrowerDashboard({ user, loans, addLoan, addTransaction, transactions }) {
  const navigate = useNavigate()
  const [showApplyLoan, setShowApplyLoan] = useState(false)
  const [formData, setFormData] = useState({
    amount: '',
    interestRate: 5,
    term: 12,
    purpose: ''
  })

  const myLoans = loans.filter(l => l.borrowerName === user?.name || l.borrowerId === user?.id)
  const totalBorrowed = myLoans.reduce((sum, l) => sum + l.amount, 0)
  const totalPaid = transactions
    .filter(t => t.type === 'payment' && t.loanId && myLoans.find(l => l.id === t.loanId))
    .reduce((sum, t) => sum + t.amount, 0)
  const outstandingBalance = totalBorrowed - totalPaid

  const stats = [
    { label: 'Total Borrowed', value: `$${totalBorrowed.toLocaleString()}`, icon: '💰' },
    { label: 'Total Paid', value: `$${totalPaid.toLocaleString()}`, icon: '✅' },
    { label: 'Outstanding', value: `$${outstandingBalance.toLocaleString()}`, icon: '⚠️' },
    { label: 'Active Loans', value: myLoans.filter(l => l.status === 'active').length, icon: '📋' }
  ]

  const calculateMonthlyPayment = (principal, rate, months) => {
    const monthlyRate = rate / 100 / 12
    if (monthlyRate === 0) return principal / months
    return (principal * (monthlyRate * Math.pow(1 + monthlyRate, months))) / 
           (Math.pow(1 + monthlyRate, months) - 1)
  }

  const handleApplyLoan = (e) => {
    e.preventDefault()
    if (!formData.amount || !formData.term) return

    const loan = addLoan({
      borrowerId: user?.id,
      borrowerName: user?.name,
      amount: parseFloat(formData.amount),
      interestRate: parseFloat(formData.interestRate),
      term: parseInt(formData.term),
      purpose: formData.purpose,
      status: 'pending',
      applicationDate: new Date()
    })

    setFormData({ amount: '', interestRate: 5, term: 12, purpose: '' })
    setShowApplyLoan(false)
  }

  return (
    <div className="main-content">
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Borrower Dashboard</h1>
          <p>Track your loans and manage payment schedules</p>
        </div>

        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <h3>{stat.label}</h3>
              <div className="value">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="dashboard-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 className="section-title">My Loans</h2>
            <button className="btn btn-primary" onClick={() => setShowApplyLoan(!showApplyLoan)}>
              <Plus size={18} /> Apply for Loan
            </button>
          </div>

          {showApplyLoan && (
            <div className="form-section">
              <h3 className="form-section-title">Loan Application</h3>
              <form onSubmit={handleApplyLoan}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Loan Amount ($)</label>
                    <input
                      type="number"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      placeholder="Enter desired amount"
                      min="100"
                      step="100"
                    />
                  </div>
                  <div className="form-group">
                    <label>Loan Term (Months)</label>
                    <input
                      type="number"
                      value={formData.term}
                      onChange={(e) => setFormData({ ...formData, term: e.target.value })}
                      min="1"
                      max="360"
                      step="1"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Purpose of Loan</label>
                  <textarea
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                    placeholder="Describe why you need this loan"
                  />
                </div>
                <div className="btn-group">
                  <button type="submit" className="btn btn-primary">Submit Application</button>
                  <button type="button" className="btn btn-outline" onClick={() => setShowApplyLoan(false)}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          {myLoans.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
              <p style={{ color: 'var(--text-light)', marginBottom: '20px' }}>No loans yet</p>
              <button className="btn btn-primary" onClick={() => setShowApplyLoan(true)}>
                <Plus size={18} /> Apply for Your First Loan
              </button>
            </div>
          ) : (
            <div className="cards-grid">
              {myLoans.map(loan => {
                const monthlyPayment = calculateMonthlyPayment(loan.amount, loan.interestRate, loan.term)
                const totalWithInterest = monthlyPayment * loan.term
                const interestAmount = totalWithInterest - loan.amount
                
                return (
                  <div key={loan.id} className="card">
                    <div className="card-header">
                      <h3 className="card-title">${loan.amount?.toLocaleString()} Loan</h3>
                      <span className={`card-badge ${`badge-${loan.status}`}`}>
                        {loan.status}
                      </span>
                    </div>
                    <div className="card-content">
                      <p><strong>Monthly Payment:</strong> ${monthlyPayment.toFixed(2)}</p>
                      <p><strong>Interest Rate:</strong> {loan.interestRate}% per annum</p>
                      <p><strong>Term:</strong> {loan.term} months</p>
                      <p><strong>Total Interest:</strong> ${interestAmount.toFixed(2)}</p>
                      <p><strong>Purpose:</strong> {loan.purpose}</p>
                      {loan.status === 'active' && (
                        <div className="progress-bar" style={{ marginTop: '10px' }}>
                          <div 
                            className="progress-fill"
                            style={{ width: `${(totalPaid / (monthlyPayment * loan.term)) * 100}%` }}
                          />
                        </div>
                      )}
                    </div>
                    <div className="card-footer">
                      <button
                        className="btn btn-primary"
                        onClick={() => navigate(`/loan/${loan.id}`)}
                      >
                        View Details
                      </button>
                      {loan.status === 'active' && (
                        <button className="btn btn-secondary">
                          Make Payment
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
