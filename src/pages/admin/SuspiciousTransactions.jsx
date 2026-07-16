import React, { useMemo } from 'react';
import { ShieldAlert, AlertTriangle, ShieldCheck, Landmark, Check, ArrowRight } from 'lucide-react';
import { useBank } from '../../context/BankContext';
import Card from '../../components/common/Card';

const SuspiciousTransactions = () => {
  const { transactions, adminResolveSuspicious } = useBank();

  // Filter suspicious items
  const flaggedList = useMemo(() => {
    return transactions.filter((tx) => tx.isSuspicious);
  }, [transactions]);

  const handleResolve = (txId) => {
    if (window.confirm('Mark this transfer as safe and resolve the security flag?')) {
      adminResolveSuspicious(txId);
    }
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Suspicious Activity Monitor
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Evaluate transfer values exceeding normal limits ($10,000+) or targeting unverified external routing keys.
        </p>
      </div>

      {flaggedList.length === 0 ? (
        // Clean ledger state
        <Card variant="default" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: 'var(--success-bg)',
            color: 'var(--success)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}>
            <ShieldCheck size={32} />
          </div>
          <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            System Secure. No threats detected.
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', maxWidth: '380px', margin: '6px auto 0 auto' }}>
            All global wire exchanges inside AuraBank are currently matching standard client profiles.
          </p>
        </Card>
      ) : (
        // Flagged transactions listing cards
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="badge bg-danger-light" style={{ padding: '12px', fontSize: '0.85rem', width: '100%', display: 'flex', gap: '8px', textTransform: 'none', borderRadius: '8px' }}>
            <ShieldAlert size={18} style={{ flexShrink: 0 }} />
            <span>
              <strong>Attention Required:</strong> {flaggedList.length} global transfers have triggered anti-fraud criteria and require review.
            </span>
          </div>

          {flaggedList.map((tx) => (
            <Card
              key={tx.id}
              variant="default"
              style={{ borderLeft: '4px solid var(--danger)', padding: '1.5rem 2rem' }}
              className="animate-slide-up"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
                    <span className="badge bg-danger-light" style={{ display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
                      <AlertTriangle size={12} /> RISK SCORE: HIGH
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                      Reference ID: {tx.id}
                    </span>
                  </div>
                  
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                    Transfer of <span className="text-danger">${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  </h3>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '12px 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <div>
                      <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>SENDER</span>
                      <strong>{tx.senderName}</strong> ({tx.senderAccount})
                    </div>
                    <ArrowRight size={16} style={{ marginTop: '12px' }} />
                    <div>
                      <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>RECIPIENT</span>
                      <strong>{tx.receiverName}</strong> ({tx.receiverAccount})
                    </div>
                  </div>

                  <div style={{ fontSize: '0.8rem', color: 'var(--text-primary)', backgroundColor: 'var(--background)', padding: '8px 12px', borderRadius: '4px', border: '1px solid var(--border)' }}>
                    <strong>Flag Reason:</strong> {tx.amount >= 10000 ? 'Exceeds maximum unverified wire limit ($10,000)' : 'Suspicious transaction keyword tag'}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                    Logged: {new Date(tx.date).toLocaleDateString()}
                  </span>
                  
                  <button
                    className="btn btn-success"
                    style={{ padding: '8px 16px', fontSize: '0.8rem', display: 'inline-flex', gap: '6px', alignItems: 'center' }}
                    onClick={() => handleResolve(tx.id)}
                  >
                    <Check size={16} /> Clear & Approve
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default SuspiciousTransactions;
