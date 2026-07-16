import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, Phone, Landmark, ShieldAlert, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useBank } from '../context/BankContext';
import { validateEmail, validatePassword, validatePhone } from '../utils/validators';
import InputField from '../components/common/InputField';
import Button from '../components/common/Button';

const Register = () => {
  const { register } = useAuth();
  const { addAuditLog } = useBank();
  const navigate = useNavigate();

  // Inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Errors
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleValidation = () => {
    let isValid = true;

    if (!name.trim()) {
      setNameError('Full Name is required');
      isValid = false;
    } else {
      setNameError('');
    }

    if (!email) {
      setEmailError('Email is required');
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Enter a valid email address');
      isValid = false;
    } else {
      setEmailError('');
    }

    if (!phone) {
      setPhoneError('Mobile Number is required');
      isValid = false;
    } else if (!validatePhone(phone)) {
      setPhoneError('Enter a valid 10-digit Indian mobile number');
      isValid = false;
    } else {
      setPhoneError('');
    }

    if (!password) {
      setPasswordError('Password is required');
      isValid = false;
    } else if (!validatePassword(password)) {
      setPasswordError('Must be at least 6 characters with 1 number and 1 letter');
      isValid = false;
    } else {
      setPasswordError('');
    }

    if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match');
      isValid = false;
    } else {
      setConfirmPasswordError('');
    }

    if (!agreeTerms) {
      setSubmitError('You must agree to the Terms & Conditions');
      isValid = false;
    } else {
      setSubmitError('');
    }

    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!handleValidation()) return;

    setLoading(true);

    setTimeout(() => {
      const response = register(name, email, phone, password);
      setLoading(false);

      if (response.success) {
        // Record registration in logs
        addAuditLog(
          'User Registered',
          `New user profile created for ${name} (${email}) with welcome credit of $10,000`,
          'info',
          response.id || '',
          email
        );
        navigate('/dashboard');
      } else {
        setSubmitError(response.message || 'Registration failed.');
      }
    }, 1200);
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
          <h2 className="auth-illustration-title">Begin Your Premium Journey</h2>
          <p className="auth-illustration-subtitle">
            Open a digital account instantly and unlock high-yield credit options, category spending reports, and instant money transactions.
          </p>
          <div className="auth-illustration-graphic">
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto' }}>
              <circle cx="100" cy="100" r="80" fill="url(#grad2)" fillOpacity="0.15" />
              <path d="M50 140 C 70 90, 130 90, 150 140" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              <circle cx="100" cy="65" r="22" stroke="#FFFFFF" strokeWidth="3" />
              <path d="M140 50 A 20 20 0 0 1 160 70" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round" />
              <defs>
                <linearGradient id="grad2" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#10B981" />
                  <stop offset="1" stopColor="#2563EB" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>

      {/* Registration input form */}
      <div className="auth-form-wrapper" style={{ overflowY: 'auto', padding: '1.5rem' }}>
        <div className="auth-form-box" style={{ maxWidth: '460px', margin: '2rem 0' }}>
          <div className="auth-header" style={{ marginBottom: '1.25rem' }}>
            <div className="auth-logo-wrapper">
              <Landmark size={28} />
              <span>AuraBank</span>
            </div>
            <h1 className="auth-title">Create Account</h1>
            <p className="auth-subtitle">Get access to premium digital banking widgets</p>
          </div>

          {submitError && (
            <div className="badge bg-danger-light animate-slide-up" style={{ width: '100%', display: 'flex', gap: '8px', padding: '10px', borderRadius: '8px', marginBottom: '1.25rem', textTransform: 'none', fontSize: '0.8rem' }}>
              <ShieldAlert size={16} style={{ flexShrink: 0 }} />
              <span>{submitError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <InputField
              id="name"
              label="Full Name"
              type="text"
              placeholder="e.g. Dinesh Kumar"
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={<UserIcon size={18} />}
              error={nameError}
              required
            />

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

            <InputField
              id="phone"
              label="Mobile Number"
              type="text"
              placeholder="e.g. 9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              icon={<Phone size={18} />}
              error={phoneError}
              required
            />

            <div className="form-row">
              <InputField
                id="password"
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<Lock size={18} />}
                error={passwordError}
                required
              />
              <InputField
                id="confirmPassword"
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                icon={<Lock size={18} />}
                error={confirmPasswordError}
                required
              />
            </div>

            <div className="auth-links" style={{ marginBottom: '1.25rem' }}>
              <label className="checkbox-group">
                <input
                  type="checkbox"
                  className="checkbox-control"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                />
                <span style={{ fontSize: '0.8rem' }}>I agree to terms, disclosures & safety guidelines</span>
              </label>
            </div>

            <Button
              type="submit"
              variant="primary"
              loading={loading}
              style={{ width: '100%', padding: '12px', fontSize: '1rem', borderRadius: '8px' }}
            >
              Sign Up & Login <ArrowRight size={18} />
            </Button>
          </form>

          <p className="auth-footer-text" style={{ marginTop: '1.25rem' }}>
            Already have an account?{' '}
            <Link to="/login">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
