import React, { useState, useMemo } from 'react';
import { Search, Filter, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useBank } from '../../context/BankContext';
import Card from '../../components/common/Card';
import Table from '../../components/common/Table';

const AdminTransactions = () => {
  const { transactions } = useBank();
  
  // Search state hooks
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 7;

  // Apply filters
  const filteredTransactions = useMemo(() => {
    let list = [...transactions];

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (tx) =>
          tx.id.toLowerCase().includes(q) ||
          tx.senderName.toLowerCase().includes(q) ||
          tx.receiverName.toLowerCase().includes(q) ||
          tx.senderAccount.includes(q) ||
          tx.receiverAccount.includes(q) ||
          tx.description.toLowerCase().includes(q)
      );
    }

    if (filterType !== 'all') {
      if (filterType === 'suspicious') {
        list = list.filter((tx) => tx.isSuspicious);
      } else {
        list = list.filter((tx) => tx.type === filterType);
      }
    }

    return list;
  }, [transactions, searchTerm, filterType]);

  const totalItems = filteredTransactions.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const activePage = currentPage > totalPages ? totalPages : currentPage;

  const paginatedTransactions = useMemo(() => {
    const start = (activePage - 1) * itemsPerPage;
    return filteredTransactions.slice(start, start + itemsPerPage);
  }, [filteredTransactions, activePage, itemsPerPage]);

  const headers = ['Ref ID', 'Type', 'Sender Account', 'Receiver Account', 'Amount', 'Date', 'Security Status'];

  return (
    <div className="animate-fade-in">
      {/* Title */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Global Ledgers Monitor
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Inspect all deposits, withdrawals, and inter-bank transfers happening inside AuraBank infrastructure.
        </p>
      </div>

      {/* Toolbar filters */}
      <Card variant="default" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flexGrow: 1, minWidth: '240px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }}>
              <Search size={18} />
            </span>
            <input
              type="text"
              placeholder="Search reference, names, accounts, tags..."
              className="form-control"
              style={{ paddingLeft: '40px' }}
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            />
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Filter:</span>
            <select
              className="form-control select-control"
              style={{ width: '150px', padding: '8px 12px' }}
              value={filterType}
              onChange={(e) => { setFilterType(e.target.value); setCurrentPage(1); }}
            >
              <option value="all">All Transactions</option>
              <option value="deposit">Deposits Only</option>
              <option value="withdraw">Withdrawals Only</option>
              <option value="transfer">Transfers Only</option>
              <option value="suspicious">⚠️ Suspicious Only</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Ledger Table */}
      <Table
        headers={headers}
        data={paginatedTransactions}
        pagination={{
          currentPage: activePage,
          totalPages,
          totalItems,
          onPageChange: (p) => setCurrentPage(p)
        }}
        renderRow={(tx) => (
          <tr key={tx.id} style={{ backgroundColor: tx.isSuspicious ? 'var(--danger-bg)' : 'transparent' }}>
            <td>
              <span style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: '0.8rem' }}>{tx.id}</span>
            </td>
            <td>
              <span className="badge" style={{ backgroundColor: 'var(--background)', color: 'var(--text-primary)' }}>
                {tx.type.toUpperCase()}
              </span>
            </td>
            <td>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: 500 }}>{tx.senderName}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>{tx.senderAccount}</span>
              </div>
            </td>
            <td>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: 500 }}>{tx.receiverName}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>{tx.receiverAccount}</span>
              </div>
            </td>
            <td>
              <strong style={{ fontFamily: 'monospace', fontSize: '0.95rem' }}>
                ${tx.amount.toFixed(2)}
              </strong>
            </td>
            <td>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {new Date(tx.date).toLocaleDateString()}
              </span>
            </td>
            <td>
              {tx.isSuspicious ? (
                <span className="badge bg-danger-light" style={{ display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
                  <AlertTriangle size={12} /> SUSPICIOUS
                </span>
              ) : (
                <span className="badge bg-success-light" style={{ display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
                  <ShieldCheck size={12} /> CLEARED
                </span>
              )}
            </td>
          </tr>
        )}
      />
    </div>
  );
};

export default AdminTransactions;
