import React, { useState, useMemo } from 'react';
import { Landmark, Search, Lock, Unlock, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useBank } from '../../context/BankContext';
import Card from '../../components/common/Card';
import Table from '../../components/common/Table';

const Accounts = () => {
  const { users, adminUpdateUser } = useBank();
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter lists
  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return users;
    const q = searchTerm.toLowerCase();
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.accountNumber.includes(q) ||
        u.email.toLowerCase().includes(q)
    );
  }, [users, searchTerm]);

  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const activePage = currentPage > totalPages ? totalPages : currentPage;

  const paginatedUsers = useMemo(() => {
    const start = (activePage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, activePage, itemsPerPage]);

  const toggleAccountStatus = (userId, currentStatus) => {
    const nextStatus = currentStatus === 'active' ? 'locked' : 'active';
    const message = `Are you sure you want to change this account access to ${nextStatus.toUpperCase()}?`;
    if (window.confirm(message)) {
      adminUpdateUser(userId, { status: nextStatus });
    }
  };

  const headers = ['Account Holder', 'Account Number', 'IFSC Code', 'Custody Balance', 'Status', 'Security Action'];

  return (
    <div className="animate-fade-in">
      {/* Title */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Bank Accounts Audit
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Monitor user savings ledger, verify routing branch IFSC indices, and lock accounts immediately on threat detection.
        </p>
      </div>

      {/* Toolbar */}
      <Card variant="default" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
          <span style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }}>
            <Search size={18} />
          </span>
          <input
            type="text"
            placeholder="Search account holder, numbers..."
            className="form-control"
            style={{ paddingLeft: '40px' }}
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          />
        </div>
      </Card>

      {/* Table */}
      <Table
        headers={headers}
        data={paginatedUsers}
        pagination={{
          currentPage: activePage,
          totalPages,
          totalItems,
          onPageChange: (p) => setCurrentPage(p)
        }}
        renderRow={(user) => (
          <tr key={user.id}>
            <td>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src={user.avatar} alt={user.name} style={{ width: '28px', height: '28px', borderRadius: '50%' }} />
                <span style={{ fontWeight: 600 }}>{user.name}</span>
              </div>
            </td>
            <td>
              <span style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: '0.85rem' }}>{user.accountNumber}</span>
            </td>
            <td>
              <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {user.ifsc || 'SDBK0001024'}
              </span>
            </td>
            <td>
              <strong style={{ fontFamily: 'monospace' }}>
                ${user.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </strong>
            </td>
            <td>
              <span className={`badge ${user.status === 'active' ? 'bg-success-light' : 'bg-danger-light'}`}>
                {user.status}
              </span>
            </td>
            <td>
              <button
                className={`btn ${user.status === 'active' ? 'btn-outline text-danger' : 'btn-primary'}`}
                style={{ padding: '6px 12px', fontSize: '0.75rem', display: 'inline-flex', gap: '6px', alignItems: 'center' }}
                onClick={() => toggleAccountStatus(user.id, user.status)}
              >
                {user.status === 'active' ? (
                  <>
                    <Lock size={12} /> Lock Account
                  </>
                ) : (
                  <>
                    <Unlock size={12} /> Unlock Account
                  </>
                )}
              </button>
            </td>
          </tr>
        )}
      />
    </div>
  );
};

export default Accounts;
