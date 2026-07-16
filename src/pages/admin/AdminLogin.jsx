import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Shield, ShieldAlert, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { validateEmail } from '../../utils/validators';
import InputField from '../../components/common/InputField';
import Button from '../../components/common/Button';

const AdminLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@bank.com');
  const [password, setPassword] = useState('admin123');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');
    setEmailError('');
    setPasswordError('');

    let isValid = true;
    if (!email) {
      setEmailError('Admin email is required');
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Enter a valid email format');
      isValid = false;
    }

    if (!password) {
      setPasswordError('Admin password is required');
      isValid = false;
    }

    if (!isValid) return;

    setLoading(true);

    setTimeout(() => {
      const response = login(email, password, 'admin');
      setLoading(false);

      if (response.success) {
        navigate('/admin/dashboard');
      } else {
        setSubmitError(response.message || 'Incorrect Admin credentials.');
      }
    }, 1000);
  };

  return (
    <div className="auth-container animate-fade-in" style={{ justifyContent: 'center', alignItems: 'center' }}>
      <div className="auth-form-wrapper" style={{ width: '100%' }}>
        <div className="auth-form-box" style={{ borderTop: '4px solid var(--danger)' }}>
          <div className="auth-header">
            <div className="auth-logo-wrapper" style={{ color: 'var(--danger)' }}>
              <Shield size={32} />
              <span>AuraBank Admin</span>
            </div>
            <h1 className="auth-title">Administrative Login</h1>
            <p className="auth-subtitle">Verify security access keys to view audit systems</p>
          </div>

          {submitError && (
            <div className="badge bg-danger-light animate-slide-up" style={{ width: '100%', display: 'flex', gap: '8px', padding: '12px', borderRadius: '8px', marginBottom: '1.5rem', textTransform: 'none', fontSize: '0.85rem' }}>
              <ShieldAlert size={18} style={{ flexShrink: 0 }} />
              <span>{submitError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <InputField
              id="email"
              label="Admin Email Address"
              type="email"
              placeholder="e.g. admin@bank.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail size={18} />}
              error={emailError}
              required
            />

            <InputField
              id="password"
              label="Secret Password Key"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock size={18} />}
              error={passwordError}
              required
            />

            <Button
              type="submit"
              variant="danger"
              loading={loading}
              style={{ width: '100%', padding: '12px', fontSize: '1rem', borderRadius: '8px', marginTop: '1rem' }}
            >
              Sign In to Terminal <ArrowRight size={18} />
            </Button>
          </form>

          <p className="auth-footer-text">
            Not an administrator?{' '}
            <Link to="/login" style={{ color: 'var(--danger)' }}>Back to User Portal</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
