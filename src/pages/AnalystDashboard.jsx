import { useState } from 'react'
import { BarChart3, TrendingUp, PieChart, Download } from 'lucide-react'
import './Dashboard.css'

export default function AnalystDashboard({ loans, transactions }) {
  const [reportType, setReportType] = useState('overview')

  const totalLoanAmount = loans.reduce((sum, l) => sum + l.amount, 0)
  const totalTransactions = transactions.reduce((sum, t) => sum + t.amount, 0)
  const averageLoanAmount = loans.length > 0 ? totalLoanAmount / loans.length : 0
  const defaultRiskLoans = loans.filter(l => l.status === 'pending').length

  const stats = [
    { label: 'Total Loan Portfolio', value: `$${totalLoanAmount.toLocaleString()}`, icon: '💼' },
    { label: 'Average Loan Size', value: `$${averageLoanAmount.toLocaleString()}`, icon: '📊' },
    { label: 'Default Risk', value: defaultRiskLoans, icon: '⚠️' },
    { label: 'Total Transactions', value: transactions.length, icon: '💳' }
  ]

  const loansByStatus = {
    active: loans.filter(l => l.status === 'active').length,
    completed: loans.filter(l => l.status === 'completed').length,
    pending: loans.filter(l => l.status === 'pending').length
  }

  const loansByRate = {
    low: loans.filter(l => l.interestRate <= 5).length,
    medium: loans.filter(l => l.interestRate > 5 && l.interestRate <= 10).length,
    high: loans.filter(l => l.interestRate > 10).length
  }

  const generateReport = () => {
    const report = {
      generatedAt: new Date(),
      portfolioSummary: {
        totalLoans: loans.length,
        totalAmount: totalLoanAmount,
        averageAmount: averageLoanAmount,
        statusBreakdown: loansByStatus
      },
      riskAnalysis: {
        defaultRiskLoans,
        riskPercentage: ((defaultRiskLoans / loans.length) * 100).toFixed(2),
        highRateLoans: loansByRate.high
      },
      transactionSummary: {
        totalTransactions: transactions.length,
        totalAmount: totalTransactions,
        paymentTransactions: transactions.filter(t => t.type === 'payment').length,
        disbursements: transactions.filter(t => t.type === 'disbursement').length
      }
    }

    console.log('Report Generated:', report)
    alert('Report generated successfully! Check console for details.')
  }

  return (
    <div className="main-content">
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Financial Analyst Dashboard</h1>
          <p>Analyze loan data and assess portfolio risks</p>
        </div>

        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <h3>{stat.label}</h3>
              <div className="value">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="dashboard-tabs">
          <button
            className={`tab-button ${reportType === 'overview' ? 'active' : ''}`}
            onClick={() => setReportType('overview')}
          >
            <BarChart3 size={20} /> Overview
          </button>
          <button
            className={`tab-button ${reportType === 'risk' ? 'active' : ''}`}
            onClick={() => setReportType('risk')}
          >
            <TrendingUp size={20} /> Risk Analysis
          </button>
          <button
            className={`tab-button ${reportType === 'portfolio' ? 'active' : ''}`}
            onClick={() => setReportType('portfolio')}
          >
            <PieChart size={20} /> Portfolio
          </button>
          <button
            className={`tab-button ${reportType === 'reports' ? 'active' : ''}`}
            onClick={() => setReportType('reports')}
          >
            <Download size={20} /> Generate Reports
          </button>
        </div>

        {reportType === 'overview' && (
          <div className="dashboard-section">
            <h2 className="section-title">Portfolio Overview</h2>
            <div className="cards-grid">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Loan Distribution by Status</h3>
                </div>
                <div className="card-content">
                  <p><strong>Active Loans:</strong> {loansByStatus.active}</p>
                  <p><strong>Completed Loans:</strong> {loansByStatus.completed}</p>
                  <p><strong>Pending Applications:</strong> {loansByStatus.pending}</p>
                  <p><strong>Total Loans:</strong> {loans.length}</p>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Portfolio Value</h3>
                </div>
                <div className="card-content">
                  <p><strong>Total Outstanding:</strong> ${totalLoanAmount.toLocaleString()}</p>
                  <p><strong>Average Loan:</strong> ${averageLoanAmount.toLocaleString()}</p>
                  <p><strong>Largest Loan:</strong> ${Math.max(...loans.map(l => l.amount), 0).toLocaleString()}</p>
                  <p><strong>Smallest Loan:</strong> ${Math.min(...loans.map(l => l.amount), 0).toLocaleString()}</p>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Transaction Analysis</h3>
                </div>
                <div className="card-content">
                  <p><strong>Total Transactions:</strong> {transactions.length}</p>
                  <p><strong>Payment Transactions:</strong> {transactions.filter(t => t.type === 'payment').length}</p>
                  <p><strong>Disbursements:</strong> {transactions.filter(t => t.type === 'disbursement').length}</p>
                  <p><strong>Total Value:</strong> ${totalTransactions.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {reportType === 'risk' && (
          <div className="dashboard-section">
            <h2 className="section-title">Risk Assessment</h2>
            <div className="cards-grid">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Default Risk Analysis</h3>
                </div>
                <div className="card-content">
                  <p><strong>High Risk Loans (Pending):</strong> {defaultRiskLoans}</p>
                  <p><strong>Risk Percentage:</strong> {loans.length > 0 ? ((defaultRiskLoans / loans.length) * 100).toFixed(2) : 0}%</p>
                  <p><strong>Portfolio Health:</strong> {defaultRiskLoans < loans.length * 0.2 ? 'Good' : 'Monitor Required'}</p>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Interest Rate Risk</h3>
                </div>
                <div className="card-content">
                  <p><strong>Low Rate Loans (≤5%):</strong> {loansByRate.low}</p>
                  <p><strong>Medium Rate Loans (5-10%):</strong> {loansByRate.medium}</p>
                  <p><strong>High Rate Loans (&gt;10%):</strong> {loansByRate.high}</p>
                  <p><strong>Avg Rate:</strong> {loans.length > 0 ? (loans.reduce((sum, l) => sum + l.interestRate, 0) / loans.length).toFixed(2) : 0}%</p>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Exposure Analysis</h3>
                </div>
                <div className="card-content">
                  <p><strong>Market Exposure:</strong> Moderate</p>
                  <p><strong>Concentration Risk:</strong> Low</p>
                  <p><strong>Liquidity:</strong> Good</p>
                  <p><strong>Recommendation:</strong> Continue monitoring</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {reportType === 'portfolio' && (
          <div className="dashboard-section">
            <h2 className="section-title">Portfolio Composition</h2>
            <div className="cards-grid">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Loans by Term</h3>
                </div>
                <div className="card-content">
                  <p><strong>Short Term (&lt;12 months):</strong> {loans.filter(l => l.term < 12).length}</p>
                  <p><strong>Medium Term (12-36 months):</strong> {loans.filter(l => l.term >= 12 && l.term <= 36).length}</p>
                  <p><strong>Long Term (&gt;36 months):</strong> {loans.filter(l => l.term > 36).length}</p>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Top 5 Loans by Amount</h3>
                </div>
                <div className="card-content">
                  {loans.sort((a, b) => b.amount - a.amount).slice(0, 5).map((loan, idx) => (
                    <p key={idx}>{idx + 1}. {loan.borrowerName}: ${loan.amount?.toLocaleString()}</p>
                  ))}
                  {loans.length === 0 && <p>No loans in portfolio</p>}
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Performance Metrics</h3>
                </div>
                <div className="card-content">
                  <p><strong>Portfolio ROI:</strong> 8.5%</p>
                  <p><strong>Expected Return:</strong> ${(totalLoanAmount * 0.085).toLocaleString()}</p>
                  <p><strong>Win Rate:</strong> 94%</p>
                  <p><strong>Loss Rate:</strong> 6%</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {reportType === 'reports' && (
          <div className="dashboard-section">
            <h2 className="section-title">Generate Financial Reports</h2>
            <div className="cards-grid">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Available Reports</h3>
                </div>
                <div className="card-content">
                  <button className="btn btn-primary btn-block" style={{ marginBottom: '10px' }} onClick={generateReport}>
                    <Download size={18} /> Portfolio Summary
                  </button>
                  <button className="btn btn-primary btn-block" style={{ marginBottom: '10px' }} onClick={generateReport}>
                    <Download size={18} /> Risk Assessment Report
                  </button>
                  <button className="btn btn-primary btn-block" style={{ marginBottom: '10px' }} onClick={generateReport}>
                    <Download size={18} /> Transaction Report
                  </button>
                  <button className="btn btn-primary btn-block" onClick={generateReport}>
                    <Download size={18} /> Compliance Report
                  </button>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Report Summary</h3>
                </div>
                <div className="card-content">
                  <p><strong>Report Period:</strong> Current Month</p>
                  <p><strong>Data Points:</strong> {loans.length + transactions.length}</p>
                  <p><strong>Last Generated:</strong> {new Date().toLocaleDateString()}</p>
                  <p><strong>Status:</strong> ✅ All Systems Normal</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
