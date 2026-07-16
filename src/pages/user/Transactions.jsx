import React, { useState, useMemo } from 'react';
import { Search, Filter, ArrowUpDown, Download, ArrowDownCircle, ArrowUpCircle, FileText } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useBank } from '../../context/BankContext';
import Card from '../../components/common/Card';
import InputField from '../../components/common/InputField';
import Table from '../../components/common/Table';

const Transactions = () => {
  const { currentUser } = useAuth();
  const { transactions } = useBank();

  // Filter and pagination hooks
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  if (!currentUser) return null;

  // Filter transactions matching current user
  const userTransactions = useMemo(() => {
    return transactions.filter(
      (tx) => tx.senderAccount === currentUser.accountNumber || tx.receiverAccount === currentUser.accountNumber
    );
  }, [transactions, currentUser]);

  // Apply Search, Filter, and Sort logic
  const processedTransactions = useMemo(() => {
    let list = [...userTransactions];

    // 1. Search
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (tx) =>
          tx.description.toLowerCase().includes(q) ||
          tx.senderName.toLowerCase().includes(q) ||
          tx.receiverName.toLowerCase().includes(q) ||
          tx.receiverAccount.includes(q) ||
          tx.id.toLowerCase().includes(q)
      );
    }

    // 2. Type Filter
    if (filterType !== 'all') {
      if (filterType === 'deposit') {
        list = list.filter((tx) => tx.type === 'deposit');
      } else if (filterType === 'withdraw') {
        list = list.filter((tx) => tx.type === 'withdraw');
      } else if (filterType === 'transfer') {
        list = list.filter((tx) => tx.type === 'transfer');
      }
    }

    // 3. Sorting
    list.sort((a, b) => {
      if (sortBy === 'date-desc') {
        return new Date(b.date) - new Date(a.date);
      } else if (sortBy === 'date-asc') {
        return new Date(a.date) - new Date(b.date);
      } else if (sortBy === 'amount-desc') {
        return b.amount - a.amount;
      } else if (sortBy === 'amount-asc') {
        return a.amount - b.amount;
      }
      return 0;
    });

    return list;
  }, [userTransactions, searchTerm, filterType, sortBy]);

  // Pagination bounds
  const totalItems = processedTransactions.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  
  // Safe page range check
  const activePage = currentPage > totalPages ? totalPages : currentPage;
  
  const paginatedTransactions = useMemo(() => {
    const startIndex = (activePage - 1) * itemsPerPage;
    return processedTransactions.slice(startIndex, startIndex + itemsPerPage);
  }, [processedTransactions, activePage, itemsPerPage]);

  const handlePageChange = (pageNum) => {
    if (pageNum >= 1 && pageNum <= totalPages) {
      setCurrentPage(pageNum);
    }
  };

  // Simulated CSV Export
  const handleExportCSV = () => {
    if (userTransactions.length === 0) {
      alert("No transaction records to export.");
      return;
    }

    const headersList = ['ID', 'Type', 'Amount', 'Sender', 'Receiver', 'Account', 'Description', 'Status', 'Date'];
    const rows = userTransactions.map((t) => [
      t.id,
      t.type,
      t.amount,
      t.senderName,
      t.receiverName,
      t.receiverAccount,
      t.description,
      t.status,
      t.date
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headersList.join(','), ...rows.map((e) => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `aurabank_statement_${currentUser.id}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Columns title headers for the Table component
  const headers = ['Ref ID', 'Type', 'Description', 'Date', 'Amount', 'Status'];

  return (
    <div className="animate-fade-in">
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Transaction History
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Check your full accounts ledger. Search payments, apply filters, and download spreadsheets.
          </p>
        </div>
        <button className="btn btn-outline" onClick={handleExportCSV}>
          <Download size={16} /> Export Statement (CSV)
        </button>
      </div>

      {/* Toolbar Filters Row */}
      <Card variant="default" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Search box */}
          <div style={{ flexGrow: 1, minWidth: '240px', position: 'relative' }}>
            <span style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }}>
              <Search size={18} />
            </span>
            <input
              type="text"
              placeholder="Search description, recipient, reference ID..."
              className="form-control"
              style={{ paddingLeft: '40px' }}
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            />
          </div>

          {/* Type filter */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500, display: 'flex', gap: '4px', alignItems: 'center' }}>
              <Filter size={16} /> Type:
            </span>
            <select
              className="form-control select-control"
              style={{ width: '130px', padding: '8px 12px' }}
              value={filterType}
              onChange={(e) => { setFilterType(e.target.value); setCurrentPage(1); }}
            >
              <option value="all">All Types</option>
              <option value="deposit">Deposits</option>
              <option value="withdraw">Withdrawals</option>
              <option value="transfer">Transfers</option>
            </select>
          </div>

          {/* Sort selection */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500, display: 'flex', gap: '4px', alignItems: 'center' }}>
              <ArrowUpDown size={16} /> Sort By:
            </span>
            <select
              className="form-control select-control"
              style={{ width: '150px', padding: '8px 12px' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="date-desc">Newest Date</option>
              <option value="date-asc">Oldest Date</option>
              <option value="amount-desc">Highest Amount</option>
              <option value="amount-asc">Lowest Amount</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Main Table widget */}
      <Table
        headers={headers}
        data={paginatedTransactions}
        pagination={{
          currentPage: activePage,
          totalPages,
          totalItems,
          onPageChange: handlePageChange
        }}
        renderRow={(tx, index) => {
          const isIncoming = tx.type === 'deposit' || tx.receiverAccount === currentUser.accountNumber;
          return (
            <tr key={tx.id} className="transaction-row">
              <td>
                <span style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: '0.8rem' }}>{tx.id}</span>
              </td>
              <td>
                <span
                  className="badge"
                  style={{
                    backgroundColor: tx.type === 'deposit' ? 'var(--success-bg)' : tx.type === 'withdraw' ? 'var(--danger-bg)' : 'rgba(37,99,235,0.08)',
                    color: tx.type === 'deposit' ? 'var(--success)' : tx.type === 'withdraw' ? 'var(--danger)' : 'var(--primary)'
                  }}
                >
                  {tx.type}
                </span>
              </td>
              <td>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{tx.description}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    {tx.type === 'transfer' ? `To: ${tx.receiverName} (${tx.receiverAccount})` : `ATM/Cash Desk`}
                  </span>
                </div>
              </td>
              <td>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {new Date(tx.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
              </td>
              <td>
                <strong
                  style={{
                    color: isIncoming ? 'var(--success)' : 'var(--danger)',
                    fontFamily: 'monospace',
                    fontSize: '0.95rem'
                  }}
                >
                  {isIncoming ? '+' : '-'}${tx.amount.toFixed(2)}
                </strong>
              </td>
              <td>
                <span className="badge bg-success-light">{tx.status}</span>
              </td>
            </tr>
          );
        }}
      />
    </div>
  );
};

export default Transactions;
