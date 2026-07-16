import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Smartphone, Zap, BarChart3, Star, ArrowRight, CheckCircle2, Landmark } from 'lucide-react';
import Footer from '../components/layout/Footer';

const Home = () => {
  const features = [
    {
      icon: <Shield size={24} className="text-success" />,
      title: 'Military-Grade Security',
      desc: 'Your money and data are protected with state-of-the-art end-to-end encryption, multi-factor auth, and automated fraud flags.'
    },
    {
      icon: <Zap size={24} className="text-info" />,
      title: 'Lightning Fast Transfers',
      desc: 'Send funds instantly across accounts or external banks. Complete transactions securely in seconds.'
    },
    {
      icon: <BarChart3 size={24} className="text-warning" />,
      title: 'Detailed Expense Tracker',
      desc: 'Log expenses, categorize your spending, and view beautiful monthly analytics to hit your saving goals faster.'
    },
    {
      icon: <Smartphone size={24} className="text-primary" />,
      title: 'Fully Responsive Platform',
      desc: 'Manage your portfolio, transfer money, and download logs seamlessly across your phone, tablet, or laptop.'
    }
  ];

  const stats = [
    { value: '50K+', label: 'Active Users' },
    { value: '$120M+', label: 'Monthly Transactions' },
    { value: '99.99%', label: 'Platform Uptime' },
    { value: '4.9/5', label: 'App Store Rating' }
  ];

  const testimonials = [
    {
      name: 'Sarah Jenkins',
      role: 'Tech Consultant',
      quote: 'AuraBank completely transformed how I budget. The integrated expense tracker and beautiful visualizations are premium quality.',
      stars: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
    },
    {
      name: 'Michael Chen',
      role: 'Small Business Owner',
      quote: 'The admin dashboard security flags and swift transfer processes are exceptional. It feels modern, clean, and completely reliable.',
      stars: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--background)' }}>
      {/* Home Navbar Header */}
      <header className="navbar" style={{ padding: '0 4rem' }}>
        <div className="navbar-left">
          <div className="navbar-brand" style={{ fontSize: '1.5rem' }}>
            <Landmark size={28} style={{ color: 'var(--primary)' }} />
            <span>AuraBank</span>
          </div>
        </div>
        <div className="navbar-right">
          <Link to="/login" className="btn btn-outline" style={{ padding: '8px 16px' }}>Sign In</Link>
          <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px' }}>Get Started</Link>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        padding: '6rem 4rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '40px',
        background: 'radial-gradient(circle at 90% 10%, rgba(37, 99, 235, 0.08) 0%, transparent 40%)'
      }}>
        <div style={{ flex: '1', minWidth: '320px', maxWidth: '600px' }} className="animate-slide-up">
          <div className="badge bg-success-light" style={{ marginBottom: '1.5rem', fontWeight: 600 }}>
            ✨ NEXT-GENERATION BANKING HAS ARRIVED
          </div>
          <h1 style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '3.5rem',
            fontWeight: 700,
            lineHeight: 1.15,
            color: 'var(--text-primary)',
            marginBottom: '1.5rem'
          }}>
            Smart Banking <br />
            <span style={{ color: 'var(--primary)' }}>Simplified.</span>
          </h1>
          <p style={{
            fontSize: '1.15rem',
            color: 'var(--text-secondary)',
            marginBottom: '2.5rem',
            lineHeight: 1.6
          }}>
            A premium financial control center. Keep your balances healthy, log expenses automatically, flag suspicious activities, and visual reports all in one location.
          </p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary" style={{ padding: '12px 24px', fontSize: '1rem' }}>
              Open Free Account <ArrowRight size={18} />
            </Link>
            <Link to="/login" className="btn btn-outline" style={{ padding: '12px 24px', fontSize: '1rem' }}>
              Access Dashboard
            </Link>
          </div>
        </div>

        {/* Floating Credit Card Mockup Graphic */}
        <div style={{ flex: '1', minWidth: '320px', display: 'flex', justifyContent: 'center' }} className="animate-float">
          <div className="card card-bank" style={{ width: '100%', maxWidth: '400px', height: '240px', padding: '2rem' }}>
            <div className="card-bank-header">
              <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '1px' }}>AuraBank</span>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, opacity: 0.8 }}>PLATINUM</span>
            </div>
            <div className="card-bank-chip"></div>
            <div className="card-bank-number">••••  ••••  ••••  9580</div>
            <div className="card-bank-footer">
              <div>
                <div className="card-bank-holder">CARD HOLDER</div>
                <div className="card-bank-holder-name">DINESH KUMAR</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="card-bank-holder">EXPIRES</div>
                <div style={{ fontWeight: 500, fontSize: '0.9rem', marginTop: '2px' }}>08/30</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section style={{ padding: '5rem 4rem', backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '2.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>
            Engineered for modern finance
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            We combine high-speed payment systems with beautiful expense trackers to give you absolute command over your net worth.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
          {features.map((feat, index) => (
            <div key={index} className="card card-hover" style={{ padding: '2rem' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '12px',
                backgroundColor: 'var(--background)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem'
              }}>
                {feat.icon}
              </div>
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.2rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.75rem' }}>
                {feat.title}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Statistics counters */}
      <section style={{
        padding: '5rem 4rem',
        background: 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)',
        color: '#FFFFFF'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', textAlign: 'center' }}>
          {stats.map((st, i) => (
            <div key={i} className="animate-slide-up">
              <h2 style={{ fontSize: '3rem', fontWeight: 700, fontFamily: 'Poppins, sans-serif', marginBottom: '8px' }}>
                {st.value}
              </h2>
              <p style={{ fontSize: '1rem', opacity: 0.85, fontWeight: 500 }}>
                {st.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '6rem 4rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '2.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>
            Loved by builders and thinkers
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Read real-life testimonials from clients who upgraded their spending tracking system.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', maxWidth: '1000px', margin: '0 auto' }}>
          {testimonials.map((t, idx) => (
            <div key={idx} className="card glass-effect" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '1rem', color: 'var(--warning)' }}>
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p style={{ fontStyle: 'italic', color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  "{t.quote}"
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <img src={t.avatar} alt={t.name} style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <h4 style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{t.name}</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section style={{
        padding: '5rem 4rem',
        textAlign: 'center',
        background: 'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.05) 0%, transparent 70%)',
        borderTop: '1px solid var(--border)'
      }}>
        <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>
          Ready to experience modern banking?
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 2.5rem auto' }}>
          Create an account and receive a simulated welcome balance of $10,000 to test transfers, deposit sheets, and report analytics.
        </p>
        <Link to="/register" className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '1rem' }}>
          Open Your Account Now
        </Link>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
