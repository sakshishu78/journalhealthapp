import React from 'react';

const Home1 = () => {
  const s = {
    page: {
      minHeight: '100vh',
      background: '#080c14',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      padding: '80px 24px',
    },
    blob1: {
      position: 'absolute',
      width: 700,
      height: 700,
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(56,189,248,0.09) 0%, transparent 70%)',
      top: -200,
      left: -200,
      pointerEvents: 'none',
    },
    blob2: {
      position: 'absolute',
      width: 600,
      height: 600,
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(99,102,241,0.09) 0%, transparent 70%)',
      bottom: -150,
      right: -150,
      pointerEvents: 'none',
    },
    blob3: {
      position: 'absolute',
      width: 400,
      height: 400,
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 70%)',
      top: '40%',
      left: '60%',
      pointerEvents: 'none',
    },
    content: {
      position: 'relative',
      zIndex: 1,
      maxWidth: 720,
      width: '100%',
      textAlign: 'center',
      animation: 'fadeUp 0.7s ease forwards',
    },
    pill: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      background: 'rgba(56,189,248,0.08)',
      border: '1px solid rgba(56,189,248,0.15)',
      borderRadius: 99,
      padding: '6px 16px',
      marginBottom: 32,
    },
    pillDot: {
      width: 6,
      height: 6,
      borderRadius: '50%',
      background: '#38bdf8',
      boxShadow: '0 0 6px rgba(56,189,248,0.8)',
    },
    pillText: {
      fontSize: 12,
      fontWeight: 500,
      color: '#38bdf8',
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
    },
    heading: {
      fontSize: 58,
      fontWeight: 600,
      color: '#f1f5f9',
      letterSpacing: '-1.5px',
      lineHeight: 1.1,
      marginBottom: 24,
      fontFamily: 'Georgia, serif',
    },
    headingAccent: {
      background: 'linear-gradient(135deg, #38bdf8, #6366f1)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    },
    desc: {
      fontSize: 17,
      color: '#64748b',
      lineHeight: 1.75,
      maxWidth: 560,
      margin: '0 auto 44px',
      fontWeight: 400,
    },
    actions: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
      flexWrap: 'wrap',
    },
    primaryBtn: {
      background: 'linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)',
      border: 'none',
      borderRadius: 12,
      padding: '14px 32px',
      fontSize: 15,
      fontWeight: 600,
      color: '#fff',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      boxShadow: '0 8px 28px rgba(99,102,241,0.3)',
      transition: 'opacity 0.2s, transform 0.15s',
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    },
    secondaryBtn: {
      background: 'transparent',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 12,
      padding: '14px 32px',
      fontSize: 15,
      fontWeight: 500,
      color: '#94a3b8',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      transition: 'border-color 0.2s, color 0.2s',
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    },
    statsRow: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 40,
      marginTop: 64,
      paddingTop: 40,
      borderTop: '1px solid rgba(255,255,255,0.05)',
      flexWrap: 'wrap',
    },
    stat: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 4,
    },
    statNum: {
      fontSize: 28,
      fontWeight: 600,
      color: '#f1f5f9',
      letterSpacing: '-0.5px',
    },
    statLabel: {
      fontSize: 12,
      color: '#475569',
      letterSpacing: '0.04em',
    },
    statDivider: {
      width: 1,
      height: 40,
      background: 'rgba(255,255,255,0.06)',
    },
  };

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .home-primary-btn:hover {
          opacity: 0.88 !important;
          transform: translateY(-2px) !important;
        }
        .home-secondary-btn:hover {
          border-color: rgba(255,255,255,0.2) !important;
          color: #f1f5f9 !important;
        }
      `}</style>

      <div style={s.page}>
        {/* Background blobs */}
        <div style={s.blob1} />
        <div style={s.blob2} />
        <div style={s.blob3} />

        {/* Main content */}
        <div style={s.content}>

          {/* Pill badge */}
          <div style={s.pill}>
            <div style={s.pillDot} />
            <span style={s.pillText}>Mental wellness platform</span>
          </div>

          {/* Heading */}
          <h1 style={s.heading}>
            Welcome to{' '}
            <span style={s.headingAccent}>Mindfulness.</span>
          </h1>

          {/* Description */}
          <p style={s.desc}>
            Anonymously chat, track your mood, and receive personalized support
            through quizzes and an AI assistant. Prioritize your emotional
            well-being discreetly with our compassionate community.
          </p>

          {/* CTA Buttons */}
          <div style={s.actions}>
            <a
              href="/signup"
              style={s.primaryBtn}
              className="home-primary-btn"
            >
              Get started free →
            </a>
          </div>

          {/* Stats */}
          <div style={s.statsRow}>
            <div style={s.stat}>
              <span style={s.statNum}>100%</span>
              <span style={s.statLabel}>Anonymous</span>
            </div>
            <div style={s.statDivider} />
            <div style={s.stat}>
              <span style={s.statNum}>24/7</span>
              <span style={s.statLabel}>AI support</span>
            </div>
            <div style={s.statDivider} />
            <div style={s.stat}>
              <span style={s.statNum}>Free</span>
              <span style={s.statLabel}>Always</span>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Home1;