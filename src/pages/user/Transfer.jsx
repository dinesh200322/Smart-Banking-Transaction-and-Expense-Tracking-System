import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, CheckCircle2, ShieldCheck, AlertTriangle, ArrowRight, CornerDownRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useBank } from '../../context/BankContext';
import { validateAmount, validateAccountNumber, validateIFSC } from '../../utils/validators';
import Card from '../../components/common/Card';
import InputField from '../../components/common/InputField';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

const Transfer = () => {
  const { currentUser } = useAuth();
  const { performTransfer, users } = useBank();
  const navigate = useNavigate();

  // Inputs
  const [receiverAccount, setReceiverAccount] = useState('');
  const [receiverIFSC, setReceiverIFSC] = useState('SDBK0001024');
  const [receiverName, setReceiverName] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('Funds Transfer');

  // Input Error Hooks
  const [accountError, setAccountError] = useState('');
  const [ifscError, setIfscError] = useState('');
  const [amountError, setAmountError] = useState('');
  const [nameError, setNameError] = useState('');

  // Flow control
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [txDetails, setTxDetails] = useState(null);

  if (!currentUser) return null;

  // Auto detect user name if receiver is internal
  const handleAccountChange = (e) => {
    const value = e.target.value;
    setReceiverAccount(value);
    setAccountError('');

    // If matches internal user, auto fill name
    const match = users.find(u => u.accountNumber === value);
    if (match) {
      setReceiverName(match.name);
      setReceiverIFSC(match.ifsc || 'SDBK0001024');
    }
  };

  const handleValidation = () => {
    let isValid = true;

    if (!receiverAccount) {
      setAccountError('Recipient account number is required');
      isValid = false;
    } else if (!validateAccountNumber(receiverAccount)) {
      setAccountError('Enter a valid account number (9 to 18 digits)');
      isValid = false;
    } else if (receiverAccount === currentUser.accountNumber) {
      setAccountError('You cannot transfer money to your own account number');
      isValid = false;
    } else {
      setAccountError('');
    }

    if (!receiverIFSC) {
      setIfscError('IFSC code is required');
      isValid = false;
    } else if (!validateIFSC(receiverIFSC)) {
      setIfscError('Enter a valid IFSC (e.g. SDBK0001024)');
      isValid = false;
    } else {
      setIfscError('');
    }

    if (!receiverName.trim()) {
      setNameError('Recipient name is required');
      isValid = false;
    } else {
      setNameError('');
    }

    if (!amount) {
      setAmountError('Transfer amount is required');
      isValid = false;
    } else if (!validateAmount(amount)) {
      setAmountError('Enter a valid positive number');
      isValid = false;
    } else if (parseFloat(amount) > currentUser.balance) {
      setAmountError(`Insufficient funds. Your current balance is $${currentUser.balance.toFixed(2)}`);
      isValid = false;
    } else {
      setAmountError('');
    }

    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!handleValidation()) return;

    setProcessing(true);

    // Simulate transfer gateway delay
    setTimeout(() => {
      const response = performTransfer(receiverAccount, receiverIFSC, amount, description);
      setProcessing(false);

      if (response.success) {
        setTxDetails(response.transaction);
        setSuccess(true);
      } else {
        alert('Transfer failed: ' + response.message);
      }
    }, 2000);
  };

  if (processing) {
    return <Loader fullPage text="Initiating secured wire transfer and clearing routes..." />;
  }

  // Pre-seed search assistance link
  const sampleInternalUsers = users.filter(u => u.id !== currentUser.id);

  return (
    <div className="animate-fade-in" style={{ maxWidth: '650px', margin: '0 auto' }}>
      {/* Title */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Transfer Funds
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Send money instantly to internal AuraBank user accounts or external checks.
        </p>
      </div>

      {success ? (
        // Success Receipt
        <Card variant="default" style={{ padding: '3rem 2rem', textAlign: 'center' }} className="animate-scale-up">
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
            Transfer Initiated!
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
            Your transaction has been securely cleared. The receipt details are below.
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
              <span style={{ color: 'var(--text-secondary)' }}>Reference Number:</span>
              <strong style={{ fontFamily: 'monospace' }}>{txDetails?.id}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Amount Sent:</span>
              <strong className="text-danger">-${txDetails?.amount.toFixed(2)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Recipient Name:</span>
              <strong>{txDetails?.receiverName}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Recipient Account:</span>
              <strong>{txDetails?.receiverAccount}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>IFSC Routing Code:</span>
              <strong style={{ fontFamily: 'monospace' }}>{txDetails?.receiverIFSC}</strong>
            </div>
            {txDetails?.isSuspicious && (
              <div style={{
                marginTop: '10px',
                padding: '8px 12px',
                backgroundColor: 'var(--warning-bg)',
                borderRadius: '4px',
                color: 'var(--warning)',
                fontWeight: 600,
                fontSize: '0.75rem',
                display: 'flex',
                gap: '6px',
                alignItems: 'center'
              }}>
                <AlertTriangle size={14} />
                <span>Flagged for administrative review (limit exceeded).</span>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button className="btn btn-outline" onClick={() => { setSuccess(false); setReceiverAccount(''); setReceiverName(''); setAmount(''); }}>
              New Transfer
            </button>
            <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
              Go to Dashboard
            </button>
          </div>
        </Card>
      ) : (
        // Form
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
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Active Balance:</span>
            </div>
            <strong style={{ fontSize: '1.1rem', color: 'var(--primary)' }}>
              ${currentUser.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </strong>
          </div>

          {/* Quick Mock Recipients Assist list */}
          <div style={{ marginBottom: '1.5rem', fontSize: '0.8rem' }}>
            <span style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: '8px', fontWeight: 500 }}>
              💡 QUICK SELECT RECIPIENT:
            </span>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {sampleInternalUsers.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  className="btn btn-outline"
                  style={{ padding: '6px 12px', fontSize: '0.75rem', borderRadius: '20px' }}
                  onClick={() => {
                    setReceiverAccount(u.accountNumber);
                    setReceiverName(u.name);
                    setReceiverIFSC(u.ifsc || 'SDBK0001024');
                    setAccountError('');
                    setIfscError('');
                    setNameError('');
                  }}
                >
                  {u.name} ({u.accountNumber.slice(-4)})
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <InputField
              id="receiverAccount"
              label="Recipient Account Number"
              type="text"
              placeholder="Enter 9 to 18 digits account number"
              value={receiverAccount}
              onChange={handleAccountChange}
              error={accountError}
              required
            />

            <div className="form-row">
              <InputField
                id="receiverName"
                label="Recipient Full Name"
                type="text"
                placeholder="Enter complete name"
                value={receiverName}
                onChange={(e) => { setReceiverName(e.target.value); setNameError(''); }}
                error={nameError}
                required
              />

              <InputField
                id="receiverIFSC"
                label="IFSC Code"
                type="text"
                placeholder="e.g. SDBK0001024"
                value={receiverIFSC}
                onChange={(e) => { setReceiverIFSC(e.target.value.toUpperCase()); setIfscError(''); }}
                error={ifscError}
                required
              />
            </div>

            <InputField
              id="amount"
              label="Transfer Amount ($)"
              type="number"
              placeholder="e.g. 1500"
              value={amount}
              onChange={(e) => { setAmount(e.target.value); setAmountError(''); }}
              error={amountError}
              required
            />

            <InputField
              id="description"
              label="Transfer Description / Notes"
              type="text"
              placeholder="e.g. Rent payment, bill, consultant service"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            {/* Check warnings on limits */}
            {amount && parseFloat(amount) >= 10000 && (
              <div style={{
                display: 'flex',
                gap: '8px',
                padding: '12px',
                backgroundColor: 'var(--warning-bg)',
                color: 'var(--warning)',
                fontSize: '0.75rem',
                borderRadius: 'var(--border-radius-sm)',
                marginBottom: '1.5rem',
                fontWeight: 600,
                alignItems: 'center'
              }}>
                <AlertTriangle size={18} style={{ flexShrink: 0 }} />
                <span>Notice: Transfers exceeding $10,000 are automatically flagged for Suspicious Review in the Admin workspace.</span>
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-outline" onClick={() => navigate('/dashboard')}>
                Cancel
              </button>
              <Button type="submit" variant="primary" icon={<Send size={16} />}>
                Send Money Now
              </Button>
            </div>
          </form>
        </Card>
      )}
    </div>
  );
};

export default Transfer;
