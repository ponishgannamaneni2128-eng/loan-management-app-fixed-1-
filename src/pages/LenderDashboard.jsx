import { useState } from 'react'
import { Plus, DollarSign, TrendingUp, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

export default function LenderDashboard({ user, loans, addLoan, updateLoan, addTransaction, transactions }) {
  const navigate = useNavigate()
  const [showCreateLoan, setShowCreateLoan] = useState(false)
  const [formData, setFormData] = useState({
    borrowerName: '',
    amount: '',
    interestRate: 5,
    term: 12,
    purpose: ''
  })

  const myLoans = loans.filter(l => l.lenderId === user?.id)
  const totalLoaned = myLoans.reduce((sum, l) => sum + l.amount, 0)
  const totalReceived = transactions
    .filter(t => t.lenderId === user?.id && t.type === 'payment')
    .reduce((sum, t) => sum + t.amount, 0)

  const stats = [
    { label: 'Total Loaned', value: `$${totalLoaned.toLocaleString()}`, icon: '💰' },
    { label: 'Active Loans', value: myLoans.filter(l => l.status === 'active').length, icon: '📋' },
    { label: 'Received Payments', value: `$${totalReceived.toLocaleString()}`, icon: '✅' },
    { label: 'Pending Applications', value: myLoans.filter(l => l.status === 'pending').length, icon: '⏳' }
  ]

  const handleCreateLoan = (e) => {
    e.preventDefault()
    if (!formData.borrowerName || !formData.amount || !formData.term) return

    const loan = addLoan({
      lenderId: user?.id,
      borrowerName: formData.borrowerName,
      amount: parseFloat(formData.amount),
      interestRate: parseFloat(formData.interestRate),
      term: parseInt(formData.term),
      purpose: formData.purpose,
      status: 'pending'
    })

    setFormData({ borrowerName: '', amount: '', interestRate: 5, term: 12, purpose: '' })
    setShowCreateLoan(false)
  }

  const handleApproveLoan = (loanId) => {
    updateLoan(loanId, { status: 'active' })
    const loan = loans.find(l => l.id === loanId)
    addTransaction({
      loanId,
      lenderId: user?.id,
      type: 'disbursement',
      amount: loan.amount,
      description: `Loan disbursement to ${loan.borrowerName}`
    })
  }

  return (
    <div className="main-content">
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Lender Dashboard</h1>
          <p>Manage your loan portfolio and borrower interactions</p>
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
            <button className="btn btn-primary" onClick={() => setShowCreateLoan(!showCreateLoan)}>
              <Plus size={18} /> Create Loan Offer
            </button>
          </div>

          {showCreateLoan && (
            <div className="form-section">
              <h3 className="form-section-title">Create New Loan Offer</h3>
              <form onSubmit={handleCreateLoan}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Borrower Name</label>
                    <input
                      type="text"
                      value={formData.borrowerName}
                      onChange={(e) => setFormData({ ...formData, borrowerName: e.target.value })}
                      placeholder="Enter borrower name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Loan Amount ($)</label>
                    <input
                      type="number"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      placeholder="Enter amount"
                      min="100"
                      step="100"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Interest Rate (%)</label>
                    <input
                      type="number"
                      value={formData.interestRate}
                      onChange={(e) => setFormData({ ...formData, interestRate: e.target.value })}
                      min="0"
                      max="30"
                      step="0.5"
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
                  <label>Purpose</label>
                  <textarea
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                    placeholder="Describe the loan purpose"
                  />
                </div>
                <div className="btn-group">
                  <button type="submit" className="btn btn-primary">Create Loan Offer</button>
                  <button type="button" className="btn btn-outline" onClick={() => setShowCreateLoan(false)}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          {myLoans.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
              <p style={{ color: 'var(--text-light)', marginBottom: '20px' }}>No loans created yet</p>
              <button className="btn btn-primary" onClick={() => setShowCreateLoan(true)}>
                <Plus size={18} /> Create Your First Loan Offer
              </button>
            </div>
          ) : (
            <div className="cards-grid">
              {myLoans.map(loan => (
                <div key={loan.id} className="card">
                  <div className="card-header">
                    <h3 className="card-title">{loan.borrowerName}</h3>
                    <span className={`card-badge ${`badge-${loan.status}`}`}>
                      {loan.status}
                    </span>
                  </div>
                  <div className="card-content">
                    <p><strong>Amount:</strong> ${loan.amount?.toLocaleString()}</p>
                    <p><strong>Interest:</strong> {loan.interestRate}%</p>
                    <p><strong>Term:</strong> {loan.term} months</p>
                    <p><strong>Purpose:</strong> {loan.purpose}</p>
                  </div>
                  <div className="card-footer">
                    {loan.status === 'pending' && (
                      <>
                        <button
                          className="btn btn-secondary"
                          onClick={() => handleApproveLoan(loan.id)}
                        >
                          Approve
                        </button>
                        <button className="btn btn-outline">Reject</button>
                      </>
                    )}
                    {loan.status !== 'pending' && (
                      <button
                        className="btn btn-primary"
                        onClick={() => navigate(`/loan/${loan.id}`)}
                      >
                        View Details
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
