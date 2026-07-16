import React, { useState } from 'react';
import { User, ShieldCheck, Key, Phone, Mail, Edit3, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { validatePhone, validateEmail, validatePassword } from '../../utils/validators';
import Card from '../../components/common/Card';
import InputField from '../../components/common/InputField';
import Button from '../../components/common/Button';

const Profile = () => {
  const { currentUser, updateProfile, changePassword } = useAuth();

  // Profile forms hooks
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  
  // Password forms hooks
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Info prompts
  const [profileSuccess, setProfileSuccess] = useState('');
  const [profileError, setProfileError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  if (!currentUser) return null;

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setProfileSuccess('');
    setProfileError('');

    if (!name.trim()) {
      setProfileError('Full Name is required');
      return;
    }

    if (!validateEmail(email)) {
      setProfileError('Enter a valid email address');
      return;
    }

    if (!validatePhone(phone)) {
      setProfileError('Enter a valid 10-digit mobile number');
      return;
    }

    setProfileLoading(true);

    setTimeout(() => {
      const response = updateProfile({ name, email, phone });
      setProfileLoading(false);

      if (response.success) {
        setProfileSuccess('Profile information updated successfully.');
      } else {
        setProfileError('Update failed. Please check entries.');
      }
    }, 1000);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    setPasswordSuccess('');
    setPasswordError('');

    if (!currentPassword) {
      setPasswordError('Current password is required');
      return;
    }

    if (!validatePassword(newPassword)) {
      setPasswordError('New password must be at least 6 characters with 1 letter & 1 number');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Confirm password does not match');
      return;
    }

    setPasswordLoading(true);

    setTimeout(() => {
      const response = changePassword(currentPassword, newPassword);
      setPasswordLoading(false);

      if (response.success) {
        setPasswordSuccess('Password changed successfully.');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setPasswordError(response.message || 'Incorrect current password');
      }
    }, 1000);
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '850px', margin: '0 auto' }}>
      {/* Title */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary)' }}>
          Profile Settings
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Manage your personal details, profile picture, security and log information.
        </p>
      </div>

      <div className="dashboard-grid">
        {/* Left Side Profile Card */}
        <div className="col-4">
          <Card variant="default" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ position: 'relative', marginBottom: '1rem' }}>
              <img
                src={currentUser.avatar}
                alt="Profile Avatar Large"
                style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--primary)', padding: '3px' }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: '2px',
                  right: '2px',
                  backgroundColor: 'var(--primary)',
                  color: '#FFFFFF',
                  padding: '6px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-md)',
                  display: 'flex'
                }}
                onClick={() => alert("Select a new local image to customize the mockup profile picture.")}
              >
                <Edit3 size={14} />
              </span>
            </div>

            <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              {currentUser.name}
            </h3>
            <span className="badge bg-success-light" style={{ marginTop: '4px', fontSize: '0.7rem' }}>
              {currentUser.role === 'admin' ? 'SYSTEM ADMIN' : 'BANK CLIENT'}
            </span>

            <div style={{
              width: '100%',
              marginTop: '1.5rem',
              borderTop: '1px solid var(--border)',
              paddingTop: '1.25rem',
              textAlign: 'left',
              fontSize: '0.85rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <div>
                <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.75rem' }}>ACCOUNT NUMBER</span>
                <strong style={{ fontFamily: 'monospace', color: 'var(--text-primary)' }}>
                  {currentUser.role === 'admin' ? 'SYSTEM MASTER' : currentUser.accountNumber}
                </strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.75rem' }}>IFSC ROUTING CODE</span>
                <strong style={{ fontFamily: 'monospace', color: 'var(--text-primary)' }}>
                  {currentUser.role === 'admin' ? 'N/A' : 'SDBK0001024'}
                </strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.75rem' }}>MEMBER SINCE</span>
                <strong style={{ color: 'var(--text-primary)' }}>
                  {new Date(currentUser.createdAt || Date.now()).toLocaleDateString()}
                </strong>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Side Settings Tabs */}
        <div className="col-8">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Profile Info Form */}
            <Card variant="default">
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.25rem', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <User size={18} className="text-primary" /> Account Information
              </h3>

              {profileSuccess && (
                <div className="badge bg-success-light animate-slide-up" style={{ width: '100%', display: 'flex', gap: '8px', padding: '10px', borderRadius: '8px', marginBottom: '1.25rem', textTransform: 'none', fontSize: '0.8rem' }}>
                  <CheckCircle2 size={16} style={{ flexShrink: 0 }} />
                  <span>{profileSuccess}</span>
                </div>
              )}

              {profileError && (
                <div className="badge bg-danger-light animate-slide-up" style={{ width: '100%', display: 'flex', gap: '8px', padding: '10px', borderRadius: '8px', marginBottom: '1.25rem', textTransform: 'none', fontSize: '0.8rem' }}>
                  <ShieldAlert size={16} style={{ flexShrink: 0 }} />
                  <span>{profileError}</span>
                </div>
              )}

              <form onSubmit={handleUpdateProfile}>
                <InputField
                  id="name"
                  label="Full Name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  icon={<User size={18} />}
                  required
                />

                <div className="form-row">
                  <InputField
                    id="email"
                    label="Email Address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    icon={<Mail size={18} />}
                    required
                  />

                  <InputField
                    id="phone"
                    label="Mobile Number"
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    icon={<Phone size={18} />}
                    required
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                  <Button type="submit" variant="primary" loading={profileLoading}>
                    Save Profile Changes
                  </Button>
                </div>
              </form>
            </Card>

            {/* Password Form */}
            <Card variant="default">
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '1.25rem', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Key size={18} className="text-warning" /> Security Settings (Change Password)
              </h3>

              {passwordSuccess && (
                <div className="badge bg-success-light animate-slide-up" style={{ width: '100%', display: 'flex', gap: '8px', padding: '10px', borderRadius: '8px', marginBottom: '1.25rem', textTransform: 'none', fontSize: '0.8rem' }}>
                  <CheckCircle2 size={16} style={{ flexShrink: 0 }} />
                  <span>{passwordSuccess}</span>
                </div>
              )}

              {passwordError && (
                <div className="badge bg-danger-light animate-slide-up" style={{ width: '100%', display: 'flex', gap: '8px', padding: '10px', borderRadius: '8px', marginBottom: '1.25rem', textTransform: 'none', fontSize: '0.8rem' }}>
                  <ShieldAlert size={16} style={{ flexShrink: 0 }} />
                  <span>{passwordError}</span>
                </div>
              )}

              <form onSubmit={handleChangePassword}>
                <InputField
                  id="currentPassword"
                  label="Current Password"
                  type="password"
                  placeholder="••••••••"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  icon={<Key size={18} />}
                  required
                />

                <div className="form-row">
                  <InputField
                    id="newPassword"
                    label="New Password"
                    type="password"
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    icon={<ShieldCheck size={18} />}
                    required
                  />

                  <InputField
                    id="confirmPassword"
                    label="Confirm New Password"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    icon={<ShieldCheck size={18} />}
                    required
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                  <Button type="submit" variant="warning" loading={passwordLoading}>
                    Change Password
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
