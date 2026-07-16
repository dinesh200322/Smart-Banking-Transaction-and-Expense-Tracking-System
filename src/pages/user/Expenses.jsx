import React, { useState, useMemo } from 'react';
import { Plus, Trash2, Calendar, Landmark, BookOpen, AlertCircle, ShoppingBag } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useBank } from '../../context/BankContext';
import { validateAmount } from '../../utils/validators';
import Card from '../../components/common/Card';
import InputField from '../../components/common/InputField';
import Button from '../../components/common/Button';

const Expenses = () => {
  const { currentUser } = useAuth();
  const { expenses, logExpense, deleteExpense } = useBank();

  // Inputs
  const [category, setCategory] = useState('Food');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  // Errors
  const [amountError, setAmountError] = useState('');
  const [notesError, setNotesError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!currentUser) return null;

  // Filter items matching active user
  const userExpenses = useMemo(() => {
    return expenses.filter((e) => e.userId === currentUser.id);
  }, [expenses, currentUser]);

  const totalSpent = useMemo(() => {
    return userExpenses.reduce((sum, e) => sum + e.amount, 0);
  }, [userExpenses]);

  // Aggregate Category breakdown
  const categorySummary = useMemo(() => {
    const map = {};
    userExpenses.forEach((exp) => {
      map[exp.category] = (map[exp.category] || 0) + exp.amount;
    });
    return map;
  }, [userExpenses]);

  const categoryColors = {
    Food: '#10B981',        // Green
    Utilities: '#EF4444',   // Red
    Entertainment: '#F59E0B',// Orange/Yellow
    Rent: '#2563EB',         // Blue
    Shopping: '#06B6D4',     // Cyan
    Others: '#8B5CF6'        // Purple
  };

  const chartData = useMemo(() => {
    return Object.entries(categorySummary).map(([cat, amt]) => ({
      name: cat,
      value: amt,
      color: categoryColors[cat] || '#94A3B8'
    }));
  }, [categorySummary]);

  const handleAddExpense = (e) => {
    e.preventDefault();
    setAmountError('');
    setNotesError('');

    if (!amount) {
      setAmountError('Expense amount is required');
      return;
    }

    if (!validateAmount(amount)) {
      setAmountError('Enter a valid positive amount');
      return;
    }

    if (notes.trim().length > 60) {
      setNotesError('Notes must be less than 60 characters');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const response = logExpense(category, amount, date, notes);
      setLoading(false);

      if (response.success) {
        setAmount('');
        setNotes('');
        setDate(new Date().toISOString().split('T')[0]);
      } else {
        alert('Failed to log expense: ' + response.message);
      }
    }, 800);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this expense log?')) {
      deleteExpense(id);
    }
  };

  // Render donut SVG chart
  const renderSVGDonut = () => {
    if (chartData.length === 0) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', padding: '2rem' }}>
          <AlertCircle size={24} />
          <span>No expenditure logged. Fill in the form to seed details.</span>
        </div>
      );
    }

    const total = chartData.reduce((sum, d) => sum + d.value, 0);
    let accumulatedAngle = 0;
    const center = 100;
    const radius = 65;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
        <svg width="200" height="200" viewBox="0 0 200 200">
          <circle cx={center} cy={center} r={radius} fill="none" stroke="var(--border)" strokeWidth="1" />
          {chartData.map((data, idx) => {
            const angle = (data.value / total) * 360;
            
            if (angle === 360) {
              return (
                <circle
                  key={idx}
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="none"
                  stroke={data.color}
                  strokeWidth="24"
                />
              );
            }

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
                strokeWidth="2.5"
              />
            );
          })}
          {/* Inner ring */}
          <circle cx={center} cy={center} r="42" fill="var(--card-bg)" />
          <text x={center} y={center - 4} textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontWeight="500">TOTAL</text>
          <text x={center} y={center + 14} textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="700">${total.toFixed(0)}</text>
        </svg>

        {/* Legend listing */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 20px', width: '100%' }}>
          {chartData.map((data, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: data.color, display: 'inline-block' }}></span>
              <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{data.name}</span>
              <span style={{ color: 'var(--text-muted)', marginLeft: 'auto' }}>${data.value.toFixed(0)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="animate-fade-in">
      {/* Title */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Manage Expenses
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Record daily outlays, track budgets, and inspect financial categories.
        </p>
      </div>

      <div className="dashboard-grid">
        {/* Add Expense Form Box */}
        <div className="col-4">
          <Card variant="default">
            <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.5rem', display: 'flex', gap: '8px', alignItems: 'center' }}>
              <ShoppingBag size={18} className="text-primary" /> Log New Cost
            </h3>

            <form onSubmit={handleAddExpense}>
              <div className="form-group">
                <label className="form-label" htmlFor="category">Cost Category</label>
                <select
                  id="category"
                  className="form-control select-control"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Food">Food & Dining</option>
                  <option value="Utilities">Utilities & Bills</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Rent">Flat Rent</option>
                  <option value="Shopping">Shopping & Outfits</option>
                  <option value="Others">Others</option>
                </select>
              </div>

              <InputField
                id="amount"
                label="Amount Spent ($)"
                type="number"
                placeholder="e.g. 120"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                error={amountError}
                required
              />

              <InputField
                id="date"
                label="Date of Transaction"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />

              <InputField
                id="notes"
                label="Expense Note / Details"
                type="text"
                placeholder="e.g. Weekly grocery shopping"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                error={notesError}
              />

              <Button type="submit" variant="primary" loading={loading} style={{ width: '100%', marginTop: '1rem' }}>
                <Plus size={16} /> Save Expense Log
              </Button>
            </form>
          </Card>
        </div>

        {/* Expenses List & Analytics Donut Chart */}
        <div className="col-8">
          <div className="dashboard-grid" style={{ gap: '20px' }}>
            {/* Aggregate summary and SVG charts */}
            <div className="col-6">
              <Card variant="default" style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                <div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>TOTAL EXPENDITURE</span>
                  <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Poppins', marginTop: '2px' }}>
                    ${totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </h2>
                </div>
                <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '1rem' }}>
                  {renderSVGDonut()}
                </div>
              </Card>
            </div>

            {/* List entries */}
            <div className="col-6">
              <Card variant="default" style={{ height: '100%', maxHeight: '420px', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.05rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1rem' }}>
                  Cost History Logs
                </h3>

                <div style={{ flexGrow: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', paddingRight: '4px' }}>
                  {userExpenses.length === 0 ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      No expenses logged yet.
                    </div>
                  ) : (
                    userExpenses.map((exp) => (
                      <div key={exp.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px', border: '1px solid var(--border)', borderRadius: 'var(--border-radius-sm)', transition: 'background-color var(--transition-fast)' }} className="recent-transaction-item">
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <span
                            style={{
                              width: '10px',
                              height: '10px',
                              borderRadius: '50%',
                              backgroundColor: categoryColors[exp.category] || '#64748B',
                              flexShrink: 0
                            }}
                          ></span>
                          <div>
                            <span style={{ fontWeight: 600, fontSize: '0.85rem', display: 'block', color: 'var(--text-primary)' }}>
                              {exp.notes || exp.category}
                            </span>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                              {exp.date} • {exp.category}
                            </span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <strong style={{ fontSize: '0.9rem', color: 'var(--danger)', fontFamily: 'monospace' }}>
                            -${exp.amount.toFixed(2)}
                          </strong>
                          <button
                            onClick={() => handleDelete(exp.id)}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: 'var(--text-muted)',
                              cursor: 'pointer',
                              padding: '4px',
                              borderRadius: '4px',
                              display: 'flex',
                              alignItems: 'center'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--danger)'}
                            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                            title="Delete log"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Expenses;
