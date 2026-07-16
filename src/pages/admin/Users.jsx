import React, { useState, useMemo } from 'react';
import { Plus, Edit2, Trash2, Search, Landmark, ShieldCheck, Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react';
import { useBank } from '../../context/BankContext';
import Card from '../../components/common/Card';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import InputField from '../../components/common/InputField';
import Button from '../../components/common/Button';

const UsersCrud = () => {
  const { users, adminAddUser, adminUpdateUser, adminDeleteUser } = useBank();

  // Search & lists hooks
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modal controls
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [modalType, setModalType] = useState('add'); // add, edit
  const [selectedUser, setSelectedUser] = useState(null);

  // Form Hooks
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [balance, setBalance] = useState('');
  const [status, setStatus] = useState('active');

  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  // Filter lists
  const filteredUsers = useMemo(() => {
    if (!searchTerm.trim()) return users;
    const q = searchTerm.toLowerCase();
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.phone.includes(q) ||
        u.accountNumber.includes(q)
    );
  }, [users, searchTerm]);

  // Pagination bounds
  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const activePage = currentPage > totalPages ? totalPages : currentPage;

  const paginatedUsers = useMemo(() => {
    const start = (activePage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, activePage, itemsPerPage]);

  const handleOpenAdd = () => {
    setModalType('add');
    setSelectedUser(null);
    setName('');
    setEmail('');
    setPhone('');
    setBalance('10000');
    setStatus('active');
    setFormError('');
    setIsOpenModal(true);
  };

  const handleOpenEdit = (user) => {
    setModalType('edit');
    setSelectedUser(user);
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
    setBalance(String(user.balance));
    setStatus(user.status);
    setFormError('');
    setIsOpenModal(true);
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user from AuraBank databases?')) {
      adminDeleteUser(userId);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim() || !email || !phone || !balance) {
      setFormError('All fields marked * are required');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      
      if (modalType === 'add') {
        const response = adminAddUser({ name, email, phone, balance, status });
        if (response.success) {
          setIsOpenModal(false);
        } else {
          setFormError(response.message || 'Email already exists');
        }
      } else {
        const response = adminUpdateUser(selectedUser.id, { name, email, phone, balance: parseFloat(balance), status });
        if (response.success) {
          setIsOpenModal(false);
        } else {
          setFormError('Update failed.');
        }
      }
    }, 800);
  };

  const headers = ['Client Profile', 'Account Number', 'Balance', 'Status', 'Actions'];

  return (
    <div className="animate-fade-in">
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            User Accounts CRUD
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Register new clients, edit profile fields, modify starting balances, lock or unlock account access.
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={16} /> Add New User
        </button>
      </div>

      {/* Search Filter Toolbar */}
      <Card variant="default" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
          <span style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }}>
            <Search size={18} />
          </span>
          <input
            type="text"
            placeholder="Search users by name, email, phone, account..."
            className="form-control"
            style={{ paddingLeft: '40px' }}
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          />
        </div>
      </Card>

      {/* Main Table */}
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src={user.avatar} alt={user.name} style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{user.name}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{user.email} • {user.phone}</span>
                </div>
              </div>
            </td>
            <td>
              <span style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: '0.85rem' }}>{user.accountNumber}</span>
            </td>
            <td>
              <strong style={{ fontFamily: 'monospace', fontSize: '0.9rem' }}>
                ${user.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </strong>
            </td>
            <td>
              <span className={`badge ${user.status === 'active' ? 'bg-success-light' : 'bg-danger-light'}`}>
                {user.status}
              </span>
            </td>
            <td>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  className="btn btn-outline"
                  style={{ padding: '6px 10px', display: 'flex', gap: '4px', fontSize: '0.75rem' }}
                  onClick={() => handleOpenEdit(user)}
                >
                  <Edit2 size={12} /> Edit
                </button>
                <button
                  className="btn btn-outline text-danger"
                  style={{ padding: '6px 10px', display: 'flex', gap: '4px', fontSize: '0.75rem' }}
                  onClick={() => handleDeleteUser(user.id)}
                >
                  <Trash2 size={12} /> Delete
                </button>
              </div>
            </td>
          </tr>
        )}
      />

      {/* CRUD Overlay Form Modal */}
      <Modal
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
        title={modalType === 'add' ? 'Create New User' : 'Update User Information'}
        footer={
          <>
            <button className="btn btn-outline" onClick={() => setIsOpenModal(false)}>Cancel</button>
            <Button variant={modalType === 'add' ? 'primary' : 'warning'} loading={loading} onClick={handleSubmit}>
              {modalType === 'add' ? 'Register Client' : 'Apply Updates'}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit}>
          {formError && (
            <div className="badge bg-danger-light" style={{ width: '100%', padding: '10px', borderRadius: '6px', marginBottom: '1rem', textTransform: 'none', fontSize: '0.8rem' }}>
              {formError}
            </div>
          )}

          <InputField
            id="name"
            label="Client Full Name"
            type="text"
            placeholder="e.g. Dinesh Kumar"
            value={name}
            onChange={(e) => setName(e.target.value)}
            icon={<Landmark size={18} />}
            required
          />

          <InputField
            id="email"
            label="Email Address"
            type="email"
            placeholder="name@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<Mail size={18} />}
            required
          />

          <InputField
            id="phone"
            label="Mobile Number"
            type="text"
            placeholder="10-digit mobile phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            icon={<Phone size={18} />}
            required
          />

          <div className="form-row">
            <InputField
              id="balance"
              label="Starting Balance ($)"
              type="number"
              value={balance}
              onChange={(e) => setBalance(e.target.value)}
              required
            />

            <div className="form-group">
              <label className="form-label" htmlFor="status">Profile Status</label>
              <select
                id="status"
                className="form-control select-control"
                style={{ height: '45px' }}
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="active">Active (Cleared Access)</option>
                <option value="locked">Locked (Access Suspended)</option>
              </select>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default UsersCrud;
