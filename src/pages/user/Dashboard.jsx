import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, ArrowUpRightFromSquare, Plus, CreditCard, Send, PlusCircle, ArrowDownCircle, ArrowUpCircle, BellRing, Landmark, CircleDollarSign } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useBank } from '../../context/BankContext';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

const UserDashboard = () => {
  const { currentUser } = useAuth();
  const { transactions, expenses } = useBank();
  const navigate = useNavigate();

  if (!currentUser) return null;

  // Filter items matching current user
  const userTransactions = transactions.filter(
    (tx) => tx.senderAccount === currentUser.accountNumber || tx.receiverAccount === currentUser.accountNumber
  );

  const userExpenses = expenses.filter((exp) => exp.userId === currentUser.id);

  // Math Calculations for Dashboard Summary
  const totalBalance = currentUser.balance;
  
  // Calculate total monthly income (sum of deposits or transfers received)
  const monthlyIncome = userTransactions
    .filter((tx) => tx.type === 'deposit' || (tx.type === 'transfer' && tx.receiverAccount === currentUser.accountNumber))
    .reduce((sum, tx) => sum + tx.amount, 0);

  // Calculate total monthly expense (sum of withdrawals, transfers sent, and logged expenses)
  const loggedExpensesSum = userExpenses.reduce((sum, e) => sum + e.amount, 0);
  const outgoingTransfersSum = userTransactions
    .filter((tx) => tx.type === 'withdraw' || (tx.type === 'transfer' && tx.senderAccount === currentUser.accountNumber))
    .reduce((sum, tx) => sum + tx.amount, 0);
  
  const totalExpenses = loggedExpensesSum + outgoingTransfersSum;
  const simulatedSavings = Math.max(0, monthlyIncome - totalExpenses);

  // Slice last 4 transactions for recent transactions section
  const recentTransactions = userTransactions.slice(0, 4);

  // Group Expenses for SVG Pie Chart
  const categoriesMap = {};
  userExpenses.forEach((exp) => {
    categoriesMap[exp.category] = (categoriesMap[exp.category] || 0) + exp.amount;
  });

  const categoryColors = {
    Food: '#10B981',        // Success
    Utilities: '#EF4444',   // Danger
    Entertainment: '#F59E0B',// Warning
    Rent: '#2563EB',         // Primary
    Shopping: '#06B6D4',     // Accent
    Others: '#8B5CF6'        // Purple
  };

  const chartData = Object.entries(categoriesMap).map(([category, amount]) => ({
    category,
    amount,
    color: categoryColors[category] || '#64748B'
  }));

  // Render SVG Pie Chart dynamically
  const renderPieChart = () => {
    if (chartData.length === 0) {
      return <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>No expense data logged yet. Add details in the Expenses page.</div>;
    }

    const total = chartData.reduce((sum, d) => sum + d.amount, 0);
    let accumulatedAngle = 0;
    const center = 100;
    const radius = 70;

    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <svg width="180" height="180" viewBox="0 0 200 200">
          <circle cx={center} cy={center} r={radius} fill="none" stroke="var(--border)" strokeWidth="1" />
          {chartData.map((data, idx) => {
            const angle = (data.amount / total) * 360;
            
            // Handle edge case of 100% single category
            if (angle === 360) {
              return (
                <circle
                  key={idx}
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="none"
                  stroke={data.color}
                  strokeWidth="20"
                />
              );
            }

            // Slice arc calculations
            const radStart = ((accumulatedAngle - 90) * Math.PI) / 180;
            accumulatedAngle += angle;
            const radEnd = ((accumulatedAngle - 90) * Math.PI) / 180;

            const x1 = center + radius * Math.cos(radStart);
            const y1 = center + radius * Math.sin(radStart);
            const x2 = center + radius * Math.cos(radEnd);
            const y2 = center + radius * Math.sin(radEnd);

            const largeArcFlag = angle > 180 ? 1 : 0;
            const pathData = `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

            return (
              <path
                key={idx}
                d={pathData}
                fill={data.color}
                stroke="var(--card-bg)"
                strokeWidth="2"
                style={{ transition: 'transform 0.2s', transformOrigin: '100px 100px' }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
              >
                <title>{data.category}: ${data.amount.toFixed(2)} ({((data.amount / total) * 100).toFixed(1)}%)</title>
              </path>
            );
          })}
          {/* Inner ring to make it a donut chart */}
          <circle cx={center} cy={center} r="45" fill="var(--card-bg)" />
          <text x={center} y={center - 5} textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="500">EXPENSES</text>
          <text x={center} y={center + 15} textAnchor="middle" fill="var(--text-primary)" fontSize="14" fontWeight="700">${total.toFixed(0)}</text>
        </svg>

        {/* Legend */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '120px' }}>
          {chartData.map((data, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: data.color, display: 'inline-block' }}></span>
              <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{data.category}</span>
              <span style={{ color: 'var(--text-muted)' }}>({((data.amount / total) * 100).toFixed(0)}%)</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const upcomingBills = [
    { title: 'Electricity Utility Bill', due: 'July 18, 2026', amount: 1500.00, company: 'State Grid Corporation' },
    { title: 'Apartment Rent Auto-Debit', due: 'July 25, 2026', amount: 12000.00, company: 'Realty Management' },
    { title: 'Premium Internet Subscription', due: 'August 02, 2026', amount: 650.00, company: 'GigaFiber Inc' }
  ];

  return (
    <div className="animate-fade-in">
      {/* Welcome Card & Layout Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Welcome back, {currentUser.name}!
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Check your balances, recent ledgers, and manage transactions seamlessly.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-outline" onClick={() => navigate('/transactions')}>View Statement</button>
          <button className="btn btn-primary" onClick={() => navigate('/transfer')}>
            <Send size={16} /> Send Money
          </button>
        </div>
      </div>

      {/* Numerical Metrics Summary row */}
      <div className="dashboard-grid">
        {/* Visa Balance Card */}
        <div className="col-4">
          <Card variant="bank">
            <div className="card-bank-header">
              <div>
                <span style={{ fontSize: '0.75rem', opacity: 0.8, letterSpacing: '1px' }}>TOTAL BALANCE</span>
                <h2 style={{ fontSize: '2rem', fontWeight: 700, marginTop: '2px', fontFamily: 'Poppins' }}>
                  ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h2>
              </div>
              <Landmark size={24} />
            </div>
            <div className="card-bank-number">
              {currentUser.accountNumber.replace(/(\d{4})/g, '$1  ').trim()}
            </div>
            <div className="card-bank-footer">
              <div>
                <div className="card-bank-holder">IFSC CODE</div>
                <div className="card-bank-holder-name">SDBK0001024</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="badge bg-success-light" style={{ color: '#FFFFFF', backgroundColor: 'rgba(255,255,255,0.18)', textTransform: 'none', border: '1px solid rgba(255,255,255,0.15)' }}>
                  Active Savings
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Income Card */}
        <div className="col-4">
          <Card variant="default" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500 }}>MONTHLY INCOME</span>
                <span style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--success-bg)', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyCenter: 'center', justifyContent: 'center' }}>
                  <ArrowDownRight size={20} />
                </span>
              </div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Poppins' }}>
                ${monthlyIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </h2>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '10px' }}>
              Includes deposits & incoming wire transfers.
            </p>
          </Card>
        </div>

        {/* Expenses Card */}
        <div className="col-4">
          <Card variant="default" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500 }}>MONTHLY EXPENSE</span>
                <span style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--danger-bg)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ArrowUpRight size={20} />
                </span>
              </div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Poppins' }}>
                ${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </h2>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '10px' }}>
              Includes debit log & transfers outgoing.
            </p>
          </Card>
        </div>
      </div>

      {/* Charts & Lists Grid */}
      <div className="dashboard-grid">
        {/* Recent Transactions List */}
        <div className="col-8">
          <Card variant="default" style={{ height: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                Recent Activity
              </h3>
              <Link to="/transactions" style={{ fontSize: '0.85rem', fontWeight: 600 }}>See All History</Link>
            </div>
            
            <div className="recent-transactions-list">
              {recentTransactions.length === 0 ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  No transaction activity logged on this account yet.
                </div>
              ) : (
                recentTransactions.map((tx) => {
                  const isIncoming = tx.type === 'deposit' || tx.receiverAccount === currentUser.accountNumber;
                  return (
                    <div key={tx.id} className="recent-transaction-item">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div
                          className="transaction-icon-wrapper"
                          style={{
                            backgroundColor: isIncoming ? 'var(--success-bg)' : 'var(--danger-bg)',
                            color: isIncoming ? 'var(--success)' : 'var(--danger)'
                          }}
                        >
                          {isIncoming ? <ArrowDownCircle size={18} /> : <ArrowUpCircle size={18} />}
                        </div>
                        <div>
                          <div className="transaction-title">{tx.description}</div>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                            {new Date(tx.date).toLocaleDateString()} • {tx.type.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div
                        className="transaction-amount"
                        style={{ color: isIncoming ? 'var(--success)' : 'var(--danger)' }}
                      >
                        {isIncoming ? '+' : '-'}${tx.amount.toFixed(2)}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </Card>
        </div>

        {/* Mini Pie Chart expense summary */}
        <div className="col-4">
          <Card variant="default" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              Expenses Categories
            </h3>
            <div style={{ display: 'flex', flexGrow: 1, alignItems: 'center', justifyContent: 'center' }}>
              {renderPieChart()}
            </div>
            <Link to="/expenses" className="btn btn-outline" style={{ width: '100%', marginTop: '1.5rem', padding: '8px' }}>
              Manage Expenses
            </Link>
          </Card>
        </div>
      </div>

      {/* Quick Actions & Upcoming Bills Row */}
      <div className="dashboard-grid">
        {/* Quick Actions Shortcuts */}
        <div className="col-4">
          <Card variant="default">
            <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              Quick Actions
            </h3>
            <div className="quick-actions-grid">
              <div className="quick-action-item" onClick={() => navigate('/deposit')}>
                <span className="quick-action-icon"><ArrowDownCircle size={20} /></span>
                <span>Deposit</span>
              </div>
              <div className="quick-action-item" onClick={() => navigate('/withdraw')}>
                <span className="quick-action-icon"><ArrowUpCircle size={20} /></span>
                <span>Withdraw</span>
              </div>
              <div className="quick-action-item" onClick={() => navigate('/transfer')}>
                <span className="quick-action-icon"><Send size={20} /></span>
                <span>Transfer</span>
              </div>
              <div className="quick-action-item" onClick={() => navigate('/expenses')}>
                <span className="quick-action-icon"><PlusCircle size={20} /></span>
                <span>Add Cost</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Upcoming Bills Auto Debit warnings */}
        <div className="col-8">
          <Card variant="default">
            <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
              Upcoming Autodebits & Bills
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {upcomingBills.map((bill, index) => (
                <div key={index} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', border: '1px solid var(--border)', borderRadius: 'var(--border-radius-sm)' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <span style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'var(--background)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <BellRing size={18} />
                    </span>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{bill.title}</h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Due on {bill.due} • {bill.company}</p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>${bill.amount.toFixed(2)}</div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--warning)', fontWeight: 600 }}>AUTO PAYMENT</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
