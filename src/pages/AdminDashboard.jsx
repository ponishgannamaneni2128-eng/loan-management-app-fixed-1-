import { useState } from 'react'
import { Users, Lock, FileText, TrendingUp, Trash2, Plus } from 'lucide-react'
import './Dashboard.css'

export default function AdminDashboard({ users, setUsers, loans, transactions }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [newUser, setNewUser] = useState({ name: '', email: '', role: 'borrower' })
  const [showAddUser, setShowAddUser] = useState(false)

  const stats = [
    { label: 'Total Users', value: users.length, icon: '👥', color: 'primary' },
    { label: 'Total Loans', value: loans.length, icon: '💰', color: 'secondary' },
    { label: 'Transactions', value: transactions.length, icon: '📊', color: 'primary' },
    { label: 'Active Loans', value: loans.filter(l => l.status === 'active').length, icon: '✅', color: 'secondary' }
  ]

  const handleAddUser = (e) => {
    e.preventDefault()
    if (!newUser.name || !newUser.email) return

    const user = {
      id: users.length + 1,
      ...newUser
    }
    setUsers([...users, user])
    setNewUser({ name: '', email: '', role: 'borrower' })
    setShowAddUser(false)
  }

  const handleDeleteUser = (userId) => {
    setUsers(users.filter(u => u.id !== userId))
  }

  return (
    <div className="main-content">
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Manage platform operations and user accounts</p>
        </div>

        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <h3>{stat.label}</h3>
              <div className="value">{stat.value}</div>
              <span>{stat.icon}</span>
            </div>
          ))}
        </div>

        <div className="dashboard-tabs">
          <button
            className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <TrendingUp size={20} /> Overview
          </button>
          <button
            className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <Users size={20} /> User Management
          </button>
          <button
            className={`tab-button ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <Lock size={20} /> Security
          </button>
          <button
            className={`tab-button ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            <FileText size={20} /> Reports
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="dashboard-section">
            <h2 className="section-title">Platform Overview</h2>
            <div className="cards-grid">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">User Distribution</h3>
                </div>
                <div className="card-content">
                  <p>Borrowers: {users.filter(u => u.role === 'borrower').length}</p>
                  <p>Lenders: {users.filter(u => u.role === 'lender').length}</p>
                  <p>Analysts: {users.filter(u => u.role === 'analyst').length}</p>
                  <p>Admins: {users.filter(u => u.role === 'admin').length}</p>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Loan Status</h3>
                </div>
                <div className="card-content">
                  <p>Active: {loans.filter(l => l.status === 'active').length}</p>
                  <p>Completed: {loans.filter(l => l.status === 'completed').length}</p>
                  <p>Pending: {loans.filter(l => l.status === 'pending').length}</p>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Transaction Summary</h3>
                </div>
                <div className="card-content">
                  <p>Total Transactions: {transactions.length}</p>
                  <p>Payments: {transactions.filter(t => t.type === 'payment').length}</p>
                  <p>Disbursements: {transactions.filter(t => t.type === 'disbursement').length}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="dashboard-section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 className="section-title">User Management</h2>
              <button className="btn btn-primary" onClick={() => setShowAddUser(!showAddUser)}>
                <Plus size={18} /> Add User
              </button>
            </div>

            {showAddUser && (
              <div className="form-section">
                <h3 className="form-section-title">Add New User</h3>
                <form onSubmit={handleAddUser}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input
                        type="text"
                        value={newUser.name}
                        onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                        placeholder="Enter name"
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        value={newUser.email}
                        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                        placeholder="Enter email"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Role</label>
                    <select
                      value={newUser.role}
                      onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                    >
                      <option value="borrower">Borrower</option>
                      <option value="lender">Lender</option>
                      <option value="analyst">Analyst</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div className="btn-group">
                    <button type="submit" className="btn btn-primary">Add User</button>
                    <button type="button" className="btn btn-outline" onClick={() => setShowAddUser(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            )}

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id}>
                      <td>#{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className="badge-default" style={{ padding: '4px 12px', borderRadius: '20px' }}>
                          {user.role}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeleteUser(user.id)}
                        >
                          <Trash2 size={16} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="dashboard-section">
            <h2 className="section-title">Security & Data Protection</h2>
            <div className="cards-grid">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Data Encryption</h3>
                </div>
                <div className="card-content">
                  <p>✅ All sensitive data is encrypted using industry-standard protocols</p>
                  <p>✅ SSL/TLS encryption for data in transit</p>
                  <p>✅ AES-256 encryption for data at rest</p>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Access Control</h3>
                </div>
                <div className="card-content">
                  <p>✅ Role-based access control (RBAC) implemented</p>
                  <p>✅ Multi-level authentication support</p>
                  <p>✅ Session management and timeout policies</p>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Audit & Logging</h3>
                </div>
                <div className="card-content">
                  <p>✅ All transactions logged with timestamps</p>
                  <p>✅ User activity tracking enabled</p>
                  <p>✅ Comprehensive audit trail maintained</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="dashboard-section">
            <h2 className="section-title">System Reports</h2>
            <div className="cards-grid">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Generate Reports</h3>
                </div>
                <div className="card-content">
                  <button className="btn btn-primary btn-block" style={{ marginBottom: '10px' }}>
                    📊 Daily Summary Report
                  </button>
                  <button className="btn btn-primary btn-block" style={{ marginBottom: '10px' }}>
                    📈 Monthly Analytics
                  </button>
                  <button className="btn btn-primary btn-block">
                    🔍 Audit Trail Report
                  </button>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">System Health</h3>
                </div>
                <div className="card-content">
                  <p>Uptime: <strong>99.9%</strong></p>
                  <p>Server Status: <strong>✅ Operational</strong></p>
                  <p>Database: <strong>✅ Healthy</strong></p>
                  <p>API Response Time: <strong>&lt; 100ms</strong></p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
