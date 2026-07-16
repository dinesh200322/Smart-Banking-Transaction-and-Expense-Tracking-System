import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Landmark, ArrowRight, ShieldCheck, CheckCircle2, ChevronRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useBank } from '../../context/BankContext';
import { validateAmount } from '../../utils/validators';
import Card from '../../components/common/Card';
import InputField from '../../components/common/InputField';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

const Deposit = () => {
  const { currentUser } = useAuth();
  const { performDeposit } = useBank();
  const navigate = useNavigate();

  // States
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('card');
  const [description, setDescription] = useState('Online Instant Deposit');
  
  const [amountError, setAmountError] = useState('');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [txDetails, setTxDetails] = useState(null);

  if (!currentUser) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setAmountError('');

    if (!amount) {
      setAmountError('Deposit amount is required');
      return;
    }

    if (!validateAmount(amount)) {
      setAmountError('Enter a valid positive number greater than 0');
      return;
    }

    setProcessing(true);

    // Simulate secure network transaction delay
    setTimeout(() => {
      const response = performDeposit(amount, description);
      setProcessing(false);

      if (response.success) {
        setTxDetails(response.transaction);
        setSuccess(true);
      } else {
        alert('Deposit failed: ' + response.message);
      }
    }, 1800);
  };

  if (processing) {
    return <Loader fullPage text="Initiating secure gateway and authorizing funds..." />;
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Deposit Money
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Credit funds instantly using cards, net banking, or mock wire transfer.
        </p>
      </div>

      {success ? (
        // Success Overlay Screen
        <Card variant="default" style={{ textAlign: 'center', padding: '3rem 2rem' }} className="animate-scale-up">
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            backgroundColor: 'var(--success-bg)',
            color: 'var(--success)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem'
          }}>
            <CheckCircle2 size={40} className="animate-bounce" />
          </div>

          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            Deposit Successful!
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
            Your account has been credited. The funds are available immediately.
          </p>

          <div style={{
            backgroundColor: 'var(--background)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--border-radius-sm)',
            padding: '1.25rem',
            textAlign: 'left',
            fontSize: '0.85rem',
            marginBottom: '2.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Transaction ID:</span>
              <strong style={{ fontFamily: 'monospace' }}>{txDetails?.id}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Amount Credited:</span>
              <strong className="text-success">${txDetails?.amount.toFixed(2)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Recipient Account:</span>
              <strong>{txDetails?.receiverAccount}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Cleared Status:</span>
              <span className="badge bg-success-light" style={{ fontSize: '0.7rem' }}>COMPLETED</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button className="btn btn-outline" onClick={() => { setSuccess(false); setAmount(''); }}>
              Deposit More
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
              Go to Dashboard
            </button>
          </div>
        </Card>
      ) : (
        // Form Screen
        <Card variant="default">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
            <Landmark size={24} style={{ color: 'var(--primary)' }} />
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500 }}>DEPOSITING TO ACCOUNT</span>
              <h4 style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                Savings Account • {currentUser.accountNumber.replace(/(\d{4})/g, '$1 ').trim()}
              </h4>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <InputField
              id="amount"
              label="Deposit Amount ($)"
              type="number"
              placeholder="e.g. 5000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              error={amountError}
              required
            />

            <div className="form-group">
              <label className="form-label">Transfer Method</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '4px' }}>
                <div
                  style={{
                    padding: '12px',
                    border: `2px solid ${method === 'card' ? 'var(--primary)' : 'var(--border)'}`,
                    borderRadius: 'var(--border-radius-sm)',
                    cursor: 'pointer',
                    backgroundColor: method === 'card' ? 'rgba(37, 99, 235, 0.04)' : 'var(--card-bg)'
                  }}
                  onClick={() => setMethod('card')}
                >
                  <strong style={{ display: 'block', fontSize: '0.85rem' }}>Credit/Debit Card</strong>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Instant clearance</span>
                </div>
                <div
                  style={{
                    padding: '12px',
                    border: `2px solid ${method === 'wire' ? 'var(--primary)' : 'var(--border)'}`,
                    borderRadius: 'var(--border-radius-sm)',
                    cursor: 'pointer',
                    backgroundColor: method === 'wire' ? 'rgba(37, 99, 235, 0.04)' : 'var(--card-bg)'
                  }}
                  onClick={() => setMethod('wire')}
                >
                  <strong style={{ display: 'block', fontSize: '0.85rem' }}>Net Banking</strong>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Instant clearance</span>
                </div>
              </div>
            </div>

            <InputField
              id="description"
              label="Transaction Description (Optional)"
              type="text"
              placeholder="e.g. Funding check, branch credit"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 12px',
              backgroundColor: 'var(--success-bg)',
              borderRadius: 'var(--border-radius-sm)',
              fontSize: '0.75rem',
              color: 'var(--success)',
              marginBottom: '1.5rem',
              fontWeight: 500
            }}>
              <ShieldCheck size={16} />
              <span>Secured by AuraBank anti-fraud threat protection policies.</span>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-outline" onClick={() => navigate('/dashboard')}>
                Cancel
              </button>
              <Button type="submit" variant="primary">
                Confirm Deposit <ChevronRight size={18} />
              </Button>
            </div>
          </form>
        </Card>
      )}
    </div>
  );
};

export default Deposit;
