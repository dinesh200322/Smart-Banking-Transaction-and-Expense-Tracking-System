import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Home, ArrowLeft } from 'lucide-react';

/**
 * 404 Error Screen
 */
const NotFound = () => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      backgroundColor: 'var(--background)',
      color: 'var(--text-primary)',
      textAlign: 'center'
    }} className="animate-scale-up">
      <div style={{
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        backgroundColor: 'var(--danger-bg)',
        color: 'var(--danger)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.5rem',
        fontSize: '2rem'
      }}>
        <ShieldAlert size={36} />
      </div>
      
      <h1 style={{
        fontFamily: 'Poppins, sans-serif',
        fontSize: '2.5rem',
        fontWeight: 700,
        marginBottom: '0.75rem'
      }}>
        404 - Page Not Found
      </h1>
      
      <p style={{
        color: 'var(--text-secondary)',
        maxWidth: '450px',
        lineHeight: 1.6,
        marginBottom: '2rem'
      }}>
        The page you are trying to access does not exist, has been removed, or requires credentials that you currently lack.
      </p>

      <div style={{ display: 'flex', gap: '12px' }}>
        <Link to="/" className="btn btn-outline">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        <Link to="/login" className="btn btn-primary">
          <Home size={16} /> Access Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
