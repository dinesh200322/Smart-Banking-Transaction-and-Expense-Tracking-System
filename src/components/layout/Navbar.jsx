import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Menu, Sun, Moon, Bell, LogOut, User as UserIcon, Settings, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

/**
 * Top Navbar component
 * @param {Object} props
 * @param {Function} props.toggleSidebar - Toggles side nav collapsed state
 * @param {Function} props.toggleMobileSidebar - Opens side drawer on small screen sizes
 */
const Navbar = ({ toggleSidebar, toggleMobileSidebar }) => {
  const { currentUser, logout, theme, toggleTheme } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const notifications = [
    { id: 1, text: 'Deposit of $5,000 received successfully.', time: '2 hours ago' },
    { id: 2, text: 'Security Alert: Password updated.', time: '1 day ago' },
    { id: 3, text: 'Your monthly statement is ready.', time: '3 days ago' }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="menu-toggle-btn" onClick={toggleSidebar} aria-label="Toggle sidebar desktop" style={{ display: 'none' }}>
          {/* Handled dynamically by layout grid or CSS rules */}
          <Menu size={20} />
        </button>
        <button className="menu-toggle-btn mobile-only" onClick={toggleMobileSidebar} aria-label="Toggle sidebar mobile">
          <Menu size={20} />
        </button>
        
        {currentUser && (
          <div className="navbar-brand">
            <span className="brand-badge text-success">
              {currentUser.role === 'admin' ? 'ADMIN WORKSPACE' : 'PREMIUM BANKING'}
            </span>
          </div>
        )}
      </div>

      <div className="navbar-right">
        {/* Theme Toggle */}
        <button className="nav-action-btn" onClick={toggleTheme} title="Toggle Dark/Light Mode">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button className="nav-action-btn" onClick={() => { setNotifOpen(!notifOpen); setDropdownOpen(false); }} title="Notifications">
            <Bell size={20} />
            <span className="nav-notification-dot"></span>
          </button>
          
          {notifOpen && (
            <div className="dropdown-menu" style={{ right: 0, width: '280px', padding: '12px' }}>
              <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '8px', borderBottom: '1px solid var(--border)', paddingBottom: '6px' }}>
                Notifications
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {notifications.map((n) => (
                  <div key={n.id} style={{ fontSize: '0.8rem', borderBottom: '1px solid var(--background)', paddingBottom: '6px' }}>
                    <p style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{n.text}</p>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Menu */}
        {currentUser && (
          <div className="nav-profile-dropdown" onClick={() => { setDropdownOpen(!dropdownOpen); setNotifOpen(false); }}>
            <div className="nav-avatar-wrapper">
              <img
                src={currentUser.avatar}
                alt="Profile Avatar"
                className="nav-avatar"
              />
              <span className="nav-avatar-name desktop-only">{currentUser.name.split(' ')[0]}</span>
            </div>

            {dropdownOpen && (
              <div className="dropdown-menu">
                <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--border)', marginBottom: '4px' }}>
                  <p style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>{currentUser.name}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {currentUser.email}
                  </p>
                </div>
                
                {currentUser.role === 'admin' ? (
                  <>
                    <Link to="/admin/dashboard" className="dropdown-item">
                      <Shield size={16} />
                      <span>Admin Control</span>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/dashboard" className="dropdown-item">
                      <Settings size={16} />
                      <span>My Dashboard</span>
                    </Link>
                    <Link to="/profile" className="dropdown-item">
                      <UserIcon size={16} />
                      <span>My Profile</span>
                    </Link>
                  </>
                )}
                
                <button onClick={handleLogout} className="dropdown-item logout" style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}>
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
