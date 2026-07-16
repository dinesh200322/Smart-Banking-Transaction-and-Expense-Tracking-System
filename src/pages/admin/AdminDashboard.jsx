import React, { useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Users, Landmark, History, ShieldAlert, BadgeCent, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useBank } from '../../context/BankContext';
import Card from '../../components/common/Card';

const AdminDashboard = () => {
  const { users, transactions } = useBank();
  const navigate = useNavigate();

  // Metrics calculations
  const totalUsersCount = users.length;
  const activeAccountsCount = users.filter(u => u.status === 'active').length;
  const totalTransactionsCount = transactions.length;
  const suspiciousCount = transactions.filter(t => t.isSuspicious).length;

  // Mock revenue calculation: 0.1% fee on transfers or flat $5 per deposit
  const totalSystemCapital = useMemo(() => {
    return users.reduce((sum, u) => sum + u.balance, 0);
  }, [users]);

  // Last 3 users and last 3 transactions for summary tables
  const latestUsers = useMemo(() => {
    return [...users].reverse().slice(0, 3);
  }, [users]);

  const latestTransactions = useMemo(() => {
    return [...transactions].slice(0, 3);
  }, [transactions]);

  // SVG Line Chart for Monthly System Transactions
  const renderMonthlyChart = () => {
    const data = [120, 240, 180, 310, 480, totalTransactionsCount * 12]; // Simulated growth
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const height = 120;
    const width = 280;
    const padding = 15;
    const maxVal = Math.max(...data) || 100;

    // Draw line coordinates
    const points = data.map((val, idx) => {
      const x = padding + (idx * (width - 2 * padding)) / (data.length - 1);
      const y = height - padding - ((val / maxVal) * (height - 2 * padding));
      return { x, y };
    });

    const pathData = `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ');

    return (
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', maxHeight: '130px' }}>
        {/* Underlay Gradient */}
        <defs>
          <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.25" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        
        {/* Grid Line */}
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="var(--border)" strokeWidth="1" />
        
        {/* Gradient fill beneath line */}
        <path
          d={`${pathData} L ${points[points.length-1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`}
          fill="url(#chart-grad)"
        />

        {/* Path line */}
        <path d={pathData} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />

        {/* Circles on dots */}
        {points.map((p, idx) => (
          <circle key={idx} cx={p.x} cy={p.y} r="3.5" fill="var(--card-bg)" stroke="var(--primary)" strokeWidth="2" />
        ))}
      </svg>
    );
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Admin Dashboard
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Overview of system integrations, accounts balances, security status audit logs, and registers.
        </p>
      </div>

      {/* KPI stats Grid */}
      <div className="dashboard-grid">
        {/* Total Users */}
        <div className="col-3">
          <Card variant="stat" onClick={() => navigate('/admin/users')}>
            <span className="card-stat-icon" style={{ backgroundColor: 'rgba(37,99,235,0.08)', color: 'var(--primary)' }}>
              <Users size={20} />
            </span>
            <div className="card-stat-info">
              <span className="card-stat-title">TOTAL USERS</span>
              <h2 className="card-stat-value">{totalUsersCount}</h2>
            </div>
          </Card>
        </div>

        {/* Active Accounts */}
        <div className="col-3">
          <Card variant="stat" onClick={() => navigate('/admin/accounts')}>
            <span className="card-stat-icon" style={{ backgroundColor: 'rgba(16,185,129,0.08)', color: 'var(--success)' }}>
              <Landmark size={20} />
            </span>
            <div className="card-stat-info">
              <span className="card-stat-title">ACTIVE ACCOUNTS</span>
              <h2 className="card-stat-value">{activeAccountsCount}</h2>
            </div>
          </Card>
        </div>

        {/* Total Transactions */}
        <div className="col-3">
          <Card variant="stat" onClick={() => navigate('/admin/transactions')}>
            <span className="card-stat-icon" style={{ backgroundColor: 'rgba(6,182,212,0.08)', color: 'var(--accent)' }}>
              <History size={20} />
            </span>
            <div className="card-stat-info">
              <span className="card-stat-title">TOTAL TRANSFERS</span>
              <h2 className="card-stat-value">{totalTransactionsCount}</h2>
            </div>
          </Card>
        </div>

        {/* Suspicious Alerts */}
        <div className="col-3">
          <Card
            variant="stat"
            onClick={() => navigate('/admin/suspicious')}
            style={{
              backgroundColor: suspiciousCount > 0 ? 'var(--danger-bg)' : 'var(--card-bg)',
              border: suspiciousCount > 0 ? '1px solid var(--danger)' : '1px solid var(--border)'
            }}
          >
            <span
              className="card-stat-icon"
              style={{
                backgroundColor: suspiciousCount > 0 ? 'rgba(239,68,68,0.12)' : 'var(--border)',
                color: suspiciousCount > 0 ? 'var(--danger)' : 'var(--text-secondary)'
              }}
            >
              <ShieldAlert size={20} />
            </span>
            <div className="card-stat-info">
              <span className="card-stat-title" style={{ color: suspiciousCount > 0 ? 'var(--danger)' : 'var(--text-secondary)' }}>
                SUSPICIOUS FLAGS
              </span>
              <h2 className="card-stat-value" style={{ color: suspiciousCount > 0 ? 'var(--danger)' : 'var(--text-primary)' }}>
                {suspiciousCount}
              </h2>
            </div>
          </Card>
        </div>
      </div>

      {/* Charts section */}
      <div className="dashboard-grid">
        {/* System capital & visual chart */}
        <div className="col-8">
          <Card variant="default">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>TOTAL CUSTODY CAPITAL</span>
                <h3 style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'Poppins', color: 'var(--text-primary)' }}>
                  ${totalSystemCapital.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </h3>
              </div>
              <span className="badge bg-success-light">SECURED LIQUIDITY</span>
            </div>

            {/* Simulated bar chart under the capital display */}
            <div style={{ display: 'flex', gap: '8px', height: '100px', alignItems: 'flex-end', paddingTop: '10px' }}>
              {users.map((u, i) => {
                const ratio = totalSystemCapital > 0 ? (u.balance / totalSystemCapital) * 100 : 0;
                return (
                  <div key={u.id} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                    <div
                      style={{
                        width: '100%',
                        backgroundColor: i === 0 ? 'var(--primary)' : i === 1 ? 'var(--accent)' : 'var(--warning)',
                        height: `${Math.max(10, ratio * 2)}px`,
                        borderRadius: '3px'
                      }}
                      title={`${u.name}: $${u.balance}`}
                    ></div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis', maxWidth: '80px' }}>
                      {u.name.split(' ')[0]}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Small monthly line graph */}
        <div className="col-4">
          <Card variant="default" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>TXS SYSTEM CAPACITY</span>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: '2px' }}>Monthly Scaling</h4>
            </div>
            
            <div style={{ margin: '1rem 0' }}>
              {renderMonthlyChart()}
            </div>

            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>* Scaled activity timeline metrics</span>
          </Card>
        </div>
      </div>

      {/* Summary Tables Grid */}
      <div className="dashboard-grid">
        {/* Latest Users Table */}
        <div className="col-6">
          <Card variant="default">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                Latest User Registrations
              </h3>
              <Link to="/admin/users" style={{ fontSize: '0.8rem', fontWeight: 600 }}>Manage Users</Link>
            </div>

            <div className="table-container" style={{ border: 'none' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Account</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {latestUsers.map((u) => (
                    <tr key={u.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <img src={u.avatar} alt={u.name} style={{ width: '28px', height: '28px', borderRadius: '50%' }} />
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontWeight: 500 }}>{u.name}</span>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{u.email}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{u.accountNumber}</span>
                      </td>
                      <td>
                        <span className={`badge ${u.status === 'active' ? 'bg-success-light' : 'bg-danger-light'}`}>
                          {u.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Latest Transactions Table */}
        <div className="col-6">
          <Card variant="default">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                Latest Global Transfers
              </h3>
              <Link to="/admin/transactions" style={{ fontSize: '0.8rem', fontWeight: 600 }}>See All Ledger</Link>
            </div>

            <div className="table-container" style={{ border: 'none' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Ref ID</th>
                    <th>Sender & Receiver</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {latestTransactions.map((tx) => (
                    <tr key={tx.id}>
                      <td>
                        <span style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{tx.id}</span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontWeight: 500 }}>{tx.senderName}</span>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>To: {tx.receiverName}</span>
                        </div>
                      </td>
                      <td>
                        <strong style={{ fontFamily: 'monospace' }}>
                          ${tx.amount.toFixed(2)}
                        </strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
