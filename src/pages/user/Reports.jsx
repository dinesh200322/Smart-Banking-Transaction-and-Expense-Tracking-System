import React, { useMemo } from 'react';
import { Download, FileSpreadsheet, FileText, CheckCircle2, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useBank } from '../../context/BankContext';
import Card from '../../components/common/Card';

const Reports = () => {
  const { currentUser } = useAuth();
  const { transactions, expenses } = useBank();

  if (!currentUser) return null;

  // Filter items matching active user
  const userTransactions = useMemo(() => {
    return transactions.filter(
      (tx) => tx.senderAccount === currentUser.accountNumber || tx.receiverAccount === currentUser.accountNumber
    );
  }, [transactions, currentUser]);

  const userExpenses = useMemo(() => {
    return expenses.filter((e) => e.userId === currentUser.id);
  }, [expenses, currentUser]);

  // Aggregate stats
  const totalIncome = useMemo(() => {
    return userTransactions
      .filter((tx) => tx.type === 'deposit' || (tx.type === 'transfer' && tx.receiverAccount === currentUser.accountNumber))
      .reduce((sum, tx) => sum + tx.amount, 0);
  }, [userTransactions, currentUser]);

  const totalExpense = useMemo(() => {
    const loggedSum = userExpenses.reduce((sum, e) => sum + e.amount, 0);
    const wireOutSum = userTransactions
      .filter((tx) => tx.type === 'withdraw' || (tx.type === 'transfer' && tx.senderAccount === currentUser.accountNumber))
      .reduce((sum, tx) => sum + tx.amount, 0);
    return loggedSum + wireOutSum;
  }, [userTransactions, userExpenses, currentUser]);

  const totalSavings = Math.max(0, totalIncome - totalExpense);
  const savingsRate = totalIncome > 0 ? (totalSavings / totalIncome) * 100 : 0;

  // Mock download functions
  const handleDownloadPDF = () => {
    alert('Structuring report data... Generated PDF Statement AuraBank_Statement.pdf downloaded successfully!');
  };

  const handleDownloadExcel = () => {
    alert('Creating grid cells... Compiled Excel Sheet AuraBank_Transactions_Matrix.xlsx downloaded successfully!');
  };

  // Mock 6-month historical data for bar chart
  const monthlyData = [
    { month: 'Feb', income: 15000, expense: 12000 },
    { month: 'Mar', income: 28000, expense: 18000 },
    { month: 'Apr', income: 24000, expense: 21000 },
    { month: 'May', income: 32000, expense: 22000 },
    { month: 'Jun', income: 45000, expense: 31000 },
    { month: 'Jul', income: totalIncome, expense: totalExpense } // Current month loaded from state
  ];

  // Render SVG vertical side-by-side bar chart
  const renderBarChart = () => {
    const chartHeight = 180;
    const chartWidth = 500;
    const maxVal = Math.max(...monthlyData.map((d) => Math.max(d.income, d.expense))) || 10000;
    const paddingLeft = 45;
    const paddingTop = 20;

    return (
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight + 40}`} style={{ width: '100%', height: 'auto', maxHeight: '250px' }}>
        {/* Y Axis line */}
        <line x1={paddingLeft} y1={paddingTop} x2={paddingLeft} y2={chartHeight} stroke="var(--border)" strokeWidth="1.5" />
        
        {/* X Axis line */}
        <line x1={paddingLeft} y1={chartHeight} x2={chartWidth - 20} y2={chartHeight} stroke="var(--border)" strokeWidth="1.5" />

        {/* Draw grid lines and labels */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
          const y = chartHeight - ratio * (chartHeight - paddingTop);
          const gridLabel = (ratio * maxVal).toFixed(0);
          return (
            <g key={index}>
              <line x1={paddingLeft} y1={y} x2={chartWidth - 20} y2={y} stroke="var(--border)" strokeWidth="0.5" strokeDasharray="3 3" />
              <text x={paddingLeft - 8} y={y + 4} fill="var(--text-secondary)" fontSize="9" textAnchor="end">
                ${gridLabel}
              </text>
            </g>
          );
        })}

        {/* Draw bars */}
        {monthlyData.map((d, index) => {
          const colWidth = (chartWidth - paddingLeft - 40) / monthlyData.length;
          const xCenter = paddingLeft + 15 + index * colWidth;

          // Bar heights ratios
          const incHeight = ((d.income / maxVal) * (chartHeight - paddingTop)) || 2;
          const expHeight = ((d.expense / maxVal) * (chartHeight - paddingTop)) || 2;

          const barWidth = 14;

          return (
            <g key={index}>
              {/* Income Bar (Green) */}
              <rect
                x={xCenter - barWidth - 2}
                y={chartHeight - incHeight}
                width={barWidth}
                height={incHeight}
                fill="var(--success)"
                rx="3"
                style={{ transition: 'all 0.5s ease' }}
              >
                <title>{d.month} Income: ${d.income.toFixed(0)}</title>
              </rect>

              {/* Expense Bar (Red) */}
              <rect
                x={xCenter + 2}
                y={chartHeight - expHeight}
                width={barWidth}
                height={expHeight}
                fill="var(--danger)"
                rx="3"
                style={{ transition: 'all 0.5s ease' }}
              >
                <title>{d.month} Expense: ${d.expense.toFixed(0)}</title>
              </rect>

              {/* Month Label */}
              <text x={xCenter} y={chartHeight + 18} fill="var(--text-secondary)" fontSize="10" textAnchor="middle" fontWeight="500">
                {d.month}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Financial Reports
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Inspect cash flow timelines, check savings metrics, and download spreadsheets statements.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-outline" onClick={handleDownloadExcel}>
            <FileSpreadsheet size={16} /> Export Excel
          </button>
          <button className="btn btn-primary" onClick={handleDownloadPDF}>
            <Download size={16} /> Download PDF
          </button>
        </div>
      </div>

      {/* Reports Metrics Summary cards */}
      <div className="dashboard-grid">
        <div className="col-4">
          <Card variant="default">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>AGGREGATE CREDITS</span>
              <TrendingUp size={20} className="text-success" />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Poppins', color: 'var(--text-primary)' }}>
              ${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </h3>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>All incoming deposits & wires</span>
          </Card>
        </div>

        <div className="col-4">
          <Card variant="default">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>AGGREGATE DEBITS</span>
              <TrendingDown size={20} className="text-danger" />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Poppins', color: 'var(--text-primary)' }}>
              ${totalExpense.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </h3>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>All withdrawals, transfers & logged costs</span>
          </Card>
        </div>

        <div className="col-4">
          <Card variant="default">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>SAVED MARGIN</span>
              <Wallet size={20} className="text-info" />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Poppins', color: 'var(--text-primary)' }}>
              ${totalSavings.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </h3>
            <span style={{ fontSize: '0.7rem', color: 'var(--success)', fontWeight: 600 }}>
              Savings Rate: {savingsRate.toFixed(1)}%
            </span>
          </Card>
        </div>
      </div>

      {/* Monthly comparative bar chart */}
      <div className="dashboard-grid">
        <div className="col-12">
          <Card variant="default">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Income vs Expense Matrix
                </h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Monthly ledger comparisons (Feb 2026 - Jul 2026)</span>
              </div>
              <div style={{ display: 'flex', gap: '16px', fontSize: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '3px', backgroundColor: 'var(--success)' }}></span>
                  <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Income Credits</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '3px', backgroundColor: 'var(--danger)' }}></span>
                  <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Expense Debits</span>
                </div>
              </div>
            </div>

            <div style={{ padding: '1rem 0' }}>
              {renderBarChart()}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Reports;
