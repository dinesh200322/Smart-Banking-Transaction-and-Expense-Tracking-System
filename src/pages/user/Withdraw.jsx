import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Landmark, AlertTriangle, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useBank } from '../../context/BankContext';
import { validateAmount } from '../../utils/validators';
import Card from '../../components/common/Card';
import InputField from '../../components/common/InputField';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';

const Withdraw = () => {
  const { currentUser } = useAuth();
  const { performWithdraw } = useBank();
  const navigate = useNavigate();

  // Form states
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('ATM Cash Out');
  const [amountError, setAmountError] = useState('');
  
  // Modal & Flow states
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [txDetails, setTxDetails] = useState(null);

  if (!currentUser) return null;

  const handleOpenConfirm = (e) => {
    e.preventDefault();
    setAmountError('');

    if (!amount) {
      setAmountError('Withdrawal amount is required');
      return;
    }

    if (!validateAmount(amount)) {
      setAmountError('Enter a valid positive number');
      return;
    }

    if (parseFloat(amount) > currentUser.balance) {
      setAmountError(`Insufficient funds. Your current balance is $${currentUser.balance.toFixed(2)}`);
      return;
    }

    setShowConfirmModal(true);
  };

  const handleConfirmWithdraw = () => {
    setShowConfirmModal(false);
    setProcessing(true);

    // Simulate network delay
    setTimeout(() => {
      const response = performWithdraw(amount, description);
      setProcessing(false);

      if (response.success) {
        setTxDetails(response.transaction);
        setSuccess(true);
      } else {
        alert('Transaction failed: ' + response.message);
      }
    }, 1500);
  };

  if (processing) {
    return <Loader fullPage text="Verifying balance sheets and dispensing secure funds..." />;
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      {/* Page Title Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Withdraw Cash
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Instantly withdraw money online into connected checkbooks or local drawers.
        </p>
      </div>

      {success ? (
        // Success panel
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
            Withdrawal Successful
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
            Your account has been debited. The transaction ledger has been updated.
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
            <div style={{ display: 'flex', justify: 'space-between', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Receipt Number:</span>
              <strong style={{ fontFamily: 'monospace' }}>{txDetails?.id}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Amount Debited:</span>
              <strong className="text-danger">-${txDetails?.amount.toFixed(2)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>New Account Balance:</span>
              <strong>${currentUser.balance.toFixed(2)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Status:</span>
              <span className="badge bg-success-light" style={{ fontSize: '0.7rem' }}>DISPENSED</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button className="btn btn-outline" onClick={() => { setSuccess(false); setAmount(''); }}>
              Withdraw More
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
              Back to Dashboard
            </button>
          </div>
        </Card>
      ) : (
        // Form panel
        <Card variant="default">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
            backgroundColor: 'var(--background)',
            padding: '12px 16px',
            borderRadius: 'var(--border-radius-sm)',
            border: '1px solid var(--border)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Landmark size={20} className="text-info" />
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Available to Withdraw:</span>
            </div>
            <strong style={{ fontSize: '1.1rem', color: 'var(--primary)', fontFamily: 'Poppins' }}>
              ${currentUser.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </strong>
          </div>

          <form onSubmit={handleOpenConfirm}>
            <InputField
              id="amount"
              label="Withdrawal Amount ($)"
              type="number"
              placeholder="e.g. 2000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              error={amountError}
              required
            />

            <InputField
              id="description"
              label="Withdrawal Description / Notes"
              type="text"
              placeholder="e.g. ATM cash, monthly personal expenses"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 12px',
              backgroundColor: 'var(--warning-bg)',
              borderRadius: 'var(--border-radius-sm)',
              fontSize: '0.75rem',
              color: 'var(--warning)',
              marginBottom: '1.5rem',
              fontWeight: 500
            }}>
              <AlertTriangle size={16} style={{ flexShrink: 0 }} />
              <span>Withdrawals instantly lower your active account balance list. Check limits.</span>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-outline" onClick={() => navigate('/dashboard')}>
                Cancel
              </button>
              <Button type="submit" variant="primary">
                Verify Withdrawal
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Confirmation Modal overlay */}
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Confirm Cash Out Request"
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setShowConfirmModal(false)}>
              Decline
            </button>
            <button className="btn btn-danger" onClick={handleConfirmWithdraw}>
              Approve & Dispense
            </button>
          </>
        }
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            backgroundColor: 'var(--danger-bg)',
            color: 'var(--danger)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}>
            <Landmark size={28} />
          </div>
          
          <h3 style={{ fontFamily: 'Poppins', fontWeight: 700, fontSize: '1.2rem', marginBottom: '8px' }}>
            Are you sure?
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            You are requesting a cash withdrawal of <strong className="text-danger">${parseFloat(amount).toFixed(2)}</strong> from account <strong>{currentUser.accountNumber}</strong>. This action is irreversible.
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default Withdraw;
