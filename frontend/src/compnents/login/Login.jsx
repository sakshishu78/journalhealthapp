import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8000/login', { username, password });
      console.log(response);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('tokenUser', response.data.user.username);
      navigate('/');
    } catch (err) {
      setError('Invalid username or password');
    }
  };

  const closeModal = () => setError('');

  // ── Styles ──────────────────────────────────────────────
  const s = {
    page: {
      minHeight: '100vh',
      background: '#080c14',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      position: 'relative',
      overflow: 'hidden',
    },
    blob1: {
      position: 'fixed', borderRadius: '50%', pointerEvents: 'none',
      width: 600, height: 600,
      background: 'radial-gradient(circle, rgba(56,189,248,0.07) 0%, transparent 70%)',
      top: -150, right: -150,
    },
    blob2: {
      position: 'fixed', borderRadius: '50%', pointerEvents: 'none',
      width: 500, height: 500,
      background: 'radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)',
      bottom: -100, left: -100,
    },
    card: {
      background: '#0e1420',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: 20,
      padding: '44px 40px',
      width: '100%',
      maxWidth: 420,
      boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
      position: 'relative',
      zIndex: 1,
    },
    logo: {
      display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32,
    },
    logoDot: {
      width: 30, height: 30,
      background: 'linear-gradient(135deg, #38bdf8, #6366f1)',
      borderRadius: 8,
    },
    logoText: {
      fontSize: 18, fontWeight: 500, color: '#f1f5f9',
      fontFamily: 'Georgia, serif',
    },
    heading: {
      fontSize: 26, fontWeight: 600, color: '#f1f5f9',
      letterSpacing: '-0.5px', marginBottom: 6,
    },
    subheading: {
      fontSize: 14, color: '#64748b', marginBottom: 32,
    },
    field: {
      display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16,
    },
    label: {
      fontSize: 11, fontWeight: 500, color: '#94a3b8',
      letterSpacing: '0.05em', textTransform: 'uppercase',
    },
    input: {
      background: '#131928',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 10,
      padding: '12px 14px',
      fontSize: 14,
      color: '#f1f5f9',
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      outline: 'none',
      width: '100%',
      boxSizing: 'border-box',
      transition: 'border-color 0.2s',
    },
    actions: {
      display: 'flex', gap: 12, marginTop: 24, marginBottom: 20,
    },
    cancelBtn: {
      flex: 1,
      background: 'transparent',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 10,
      padding: '12px 0',
      fontSize: 14, fontWeight: 500,
      color: '#94a3b8',
      cursor: 'pointer',
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      transition: 'border-color 0.2s',
    },
    submitBtn: {
      flex: 2,
      background: 'linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)',
      border: 'none',
      borderRadius: 10,
      padding: '12px 0',
      fontSize: 14, fontWeight: 600,
      color: '#fff',
      cursor: 'pointer',
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      boxShadow: '0 6px 20px rgba(99,102,241,0.25)',
      transition: 'opacity 0.2s',
    },
    footer: {
      textAlign: 'center', fontSize: 13, color: '#475569', marginTop: 4,
    },
    footerLink: {
      color: '#38bdf8', fontWeight: 500, cursor: 'pointer',
      textDecoration: 'none',
    },
    divider: {
      height: 1,
      background: 'rgba(255,255,255,0.06)',
      margin: '4px 0 16px',
    },
    // Modal
    overlay: {
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 50, backdropFilter: 'blur(4px)',
    },
    modal: {
      background: '#0e1420',
      border: '1px solid rgba(248,113,113,0.2)',
      borderRadius: 16,
      padding: '36px 32px',
      maxWidth: 380, width: '90%',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', gap: 12,
      boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
    },
    modalIcon: {
      width: 44, height: 44,
      background: 'rgba(248,113,113,0.1)',
      borderRadius: '50%',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
    modalTitle: { fontSize: 16, fontWeight: 600, color: '#f1f5f9' },
    modalMsg:   { fontSize: 13, color: '#94a3b8', textAlign: 'center' },
    modalBtn: {
      background: 'rgba(248,113,113,0.15)',
      border: '1px solid rgba(248,113,113,0.3)',
      borderRadius: 8, padding: '8px 28px',
      fontSize: 13, fontWeight: 500, color: '#f87171',
      cursor: 'pointer',
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      marginTop: 4,
    },
  };

  return (
    <div style={s.page}>
      {/* Blobs */}
      <div style={s.blob1} />
      <div style={s.blob2} />

      {/* Error Modal */}
      {error && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <div style={s.modalIcon}>
              <svg width="22" height="22" viewBox="0 0 20 20" fill="#f87171">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-8V7a1 1 0 112 0v3a1 1 0 01-2 0zm0 4a1 1 0 112 0 1 1 0 01-2 0z" clipRule="evenodd" />
              </svg>
            </div>
            <div style={s.modalTitle}>Invalid credentials</div>
            <div style={s.modalMsg}>{error}</div>
            <button onClick={closeModal} style={s.modalBtn}>Close</button>
          </div>
        </div>
      )}

      {/* Card */}
      <div style={s.card}>

        {/* Logo */}
        <div style={s.logo}>
          <div style={s.logoDot} />
          <span style={s.logoText}>MindJournal</span>
        </div>

        <div style={s.heading}>Welcome back</div>
        <div style={s.subheading}>Sign in to continue your wellness journey</div>

        <form onSubmit={handleSubmit}>

          {/* Username */}
          <div style={s.field}>
            <label style={s.label}>Username</label>
            <input
              style={s.input}
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
              onFocus={e => e.target.style.borderColor = 'rgba(56,189,248,0.4)'}
              onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
            />
          </div>

          {/* Password */}
          <div style={s.field}>
            <label style={s.label}>Password</label>
            <input
              style={s.input}
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              onFocus={e => e.target.style.borderColor = 'rgba(56,189,248,0.4)'}
              onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
            />
          </div>

          {/* Buttons */}
          <div style={s.actions}>
            <button
              type="button"
              style={s.cancelBtn}
              onClick={() => { setUsername(''); setPassword(''); }}
              onMouseEnter={e => e.target.style.borderColor = 'rgba(255,255,255,0.18)'}
              onMouseLeave={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={s.submitBtn}
              onMouseEnter={e => e.target.style.opacity = '0.88'}
              onMouseLeave={e => e.target.style.opacity = '1'}
            >
              Sign in
            </button>
          </div>

        </form>

        <div style={s.divider} />

        {/* Footer links */}
        <p style={s.footer}>
          Not a member?{' '}
          <a href="/signup" style={s.footerLink}>Sign up now</a>
        </p>
        <p style={{ ...s.footer, marginTop: 8 }}>
          <a href="/" style={s.footerLink}>← Go back to homepage</a>
        </p>

      </div>
    </div>
  );
};

export default Login;