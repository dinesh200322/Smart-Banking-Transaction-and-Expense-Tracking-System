import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, ArrowDownCircle, ArrowUpCircle, Send,
  TrendingDown, History, BarChart3, User, LogOut, ShieldAlert,
  Users, Landmark, FileSpreadsheet, X, HelpCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

/**
 * Navigation Sidebar
 * @param {Object} props
 * @param {boolean} props.collapsed - Sidebar width collapse state
 * @param {boolean} props.mobileOpen - Sidebar mobile drawer open state
 * @param {Function} props.onCloseMobile - Trigger to close mobile drawer
 */
const Sidebar = ({ collapsed, mobileOpen, onCloseMobile }) => {
  const { currentUser, logout } = useAuth();
  if (!currentUser) return null;

  const userNavigation = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Deposit', path: '/deposit', icon: <ArrowDownCircle size={20} /> },
    { name: 'Withdraw', path: '/withdraw', icon: <ArrowUpCircle size={20} /> },
    { name: 'Transfer', path: '/transfer', icon: <Send size={20} /> },
    { name: 'Expenses', path: '/expenses', icon: <TrendingDown size={20} /> },
    { name: 'Transactions', path: '/transactions', icon: <History size={20} /> },
    { name: 'Reports', path: '/reports', icon: <BarChart3 size={20} /> },
    { name: 'Profile', path: '/profile', icon: <User size={20} /> }
  ];

  const adminNavigation = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Users CRUD', path: '/admin/users', icon: <Users size={20} /> },
    { name: 'Accounts', path: '/admin/accounts', icon: <Landmark size={20} /> },
    { name: 'Transactions', path: '/admin/transactions', icon: <History size={20} /> },
    { name: 'Suspicious Alerts', path: '/admin/suspicious', icon: <ShieldAlert size={20} /> },
    { name: 'Audit Log', path: '/admin/audit', icon: <FileSpreadsheet size={20} /> }
  ];

  const navigation = currentUser.role === 'admin' ? adminNavigation : userNavigation;

  return (
    <>
      {/* Mobile Drawer Overlay */}
      <div
        className={`sidebar-overlay ${mobileOpen ? 'visible' : ''}`}
        onClick={onCloseMobile}
      ></div>

      <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <svg
              className="sidebar-logo"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ color: 'var(--primary)' }}
            >
              <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
              <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
              <line x1="6" y1="6" x2="6.01" y2="6" />
              <line x1="6" y1="18" x2="6.01" y2="18" />
            </svg>
            <span className="sidebar-brand-text">AuraBank</span>
          </div>
          {mobileOpen && (
            <button
              onClick={onCloseMobile}
              style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>
          )}
        </div>

        <div className="sidebar-menu-wrapper">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-menu-item ${isActive ? 'active' : ''}`
              }
              onClick={onCloseMobile}
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </div>

        <div className="sidebar-footer">
          <button
            onClick={logout}
            className="sidebar-menu-item"
            style={{
              width: '100%',
              background: 'none',
              border: 'none',
              textAlign: 'left',
              color: 'var(--danger)',
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer'
            }}
          >
            <LogOut size={20} />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
