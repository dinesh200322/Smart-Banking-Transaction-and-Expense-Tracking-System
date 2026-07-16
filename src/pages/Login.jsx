import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Landmark, ShieldAlert, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { validateEmail } from '../utils/validators';
import InputField from '../components/common/InputField';
import Button from '../components/common/Button';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // States
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleValidation = () => {
    let isValid = true;
    
    if (!email) {
      setEmailError('Email address is required');
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Enter a valid email format (e.g. name@domain.com)');
      isValid = false;
    } else {
      setEmailError('');
    }

    if (!password) {
      setPasswordError('Password is required');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      isValid = false;
    } else {
      setPasswordError('');
    }

    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!handleValidation()) return;

    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      const response = login(email, password, 'user');
      setLoading(false);
      
      if (response.success) {
        navigate('/dashboard');
      } else {
        setSubmitError(response.message || 'Incorrect credentials. Try dinesh@bank.com / dinesh123');
      }
    }, 1000);
  };

  return (
    <div className="auth-container animate-fade-in">
      {/* Side Illustration panel */}
      <div className="auth-split-illustration">
        <div className="auth-illustration-content">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '1.5rem' }}>
            <Landmark size={42} />
            <span style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'Poppins' }}>AuraBank</span>
          </div>
          <h2 className="auth-illustration-title">Welcome back, Client</h2>
          <p className="auth-illustration-subtitle">
            Sign in to check your premium balance ledger, log categories spending, download reports, or initiate secure deposits.
          </p>
          <div className="auth-illustration-graphic">
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto' }}>
              <circle cx="100" cy="100" r="80" fill="url(#grad)" fillOpacity="0.15" />
              <rect x="50" y="60" width="100" height="80" rx="12" fill="currentColor" fillOpacity="0.2" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="100" cy="100" r="16" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M70 110 H130" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#06B6D4" />
                  <stop offset="1" stopColor="#2563EB" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>

      {/* Login input form */}
      <div className="auth-form-wrapper">
        <div className="auth-form-box">
          <div className="auth-header">
            <div className="auth-logo-wrapper">
              <Landmark size={28} />
              <span>AuraBank</span>
            </div>
            <h1 className="auth-title">Welcome Back</h1>
            <p className="auth-subtitle">Sign in to manage your digital assets</p>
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
              label="Email Address"
              type="email"
              placeholder="e.g. dinesh@bank.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail size={18} />}
              error={emailError}
              required
            />

            <div style={{ position: 'relative' }}>
              <InputField
                id="password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<Lock size={18} />}
                error={passwordError}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '38px',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  zIndex: 2
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="auth-links">
              <label className="checkbox-group">
                <input
                  type="checkbox"
                  className="checkbox-control"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <a href="#forgot" className="auth-forgot" onClick={(e) => { e.preventDefault(); alert("Use matching passwords or sign up a new account."); }}>
                Forgot Password?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              loading={loading}
              style={{ width: '100%', padding: '12px', fontSize: '1rem', borderRadius: '8px' }}
            >
              Sign In <ArrowRight size={18} />
            </Button>
          </form>

          {/* Social Logins */}
          <div className="social-login-divider">or authenticate with</div>
          <div className="social-buttons">
            <button className="btn-social" onClick={() => { setEmail('dinesh@bank.com'); setPassword('dinesh123'); }}>
              <span>Dinesh User</span>
            </button>
            <button className="btn-social" onClick={() => navigate('/admin-login')}>
              <span>Admin Portal</span>
            </button>
          </div>

          <p className="auth-footer-text">
            Don't have an account?{' '}
            <Link to="/register">Register Now</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
