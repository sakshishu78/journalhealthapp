import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../navbar/Navbar';

const helplines = [
  {
    name: 'iCall',
    org: 'TISS — Tata Institute of Social Sciences',
    number: '9152987821',
    hours: 'Mon–Sat, 8am–10pm',
    desc: 'Free psychological counselling and mental health support by trained professionals. Available in English and Hindi.',
    tags: ['Counselling', 'Free', 'Hindi & English'],
    color: '#38bdf8', bg: 'rgba(56,189,248,0.08)', border: 'rgba(56,189,248,0.18)',
  },
  {
    name: 'Vandrevala Foundation',
    org: 'Vandrevala Foundation',
    number: '1860-2662-345',
    alt: '1800-2333-330',
    hours: '24/7 — Always available',
    desc: 'Round the clock free mental health helpline. Confidential support for depression, anxiety, suicidal thoughts and crisis situations.',
    tags: ['24/7', 'Free', 'Confidential', 'Crisis'],
    color: '#a78bfa', bg: 'rgba(167,139,250,0.08)', border: 'rgba(167,139,250,0.18)',
  },
  {
    name: 'NIMHANS',
    org: 'National Institute of Mental Health and Neuro Sciences',
    number: '080-46110007',
    hours: '24/7 helpline',
    desc: "India's premier mental health institute. Offers teleconsultation, crisis support, and referrals to mental health professionals across India.",
    tags: ['24/7', 'Teleconsultation', 'Expert Support'],
    color: '#34d399', bg: 'rgba(52,211,153,0.08)', border: 'rgba(52,211,153,0.18)',
  },
  {
    name: 'Snehi',
    org: 'Snehi Foundation',
    number: '044-24640050',
    hours: '24/7 — Always available',
    desc: 'Emotional support and suicide prevention helpline. Trained volunteers provide compassionate, non-judgmental listening.',
    tags: ['24/7', 'Suicide Prevention', 'Free'],
    color: '#fb923c', bg: 'rgba(251,146,60,0.08)', border: 'rgba(251,146,60,0.18)',
  },
  {
    name: 'Aasra',
    org: 'Aasra Foundation',
    number: '9820466627',
    hours: '24/7 — Always available',
    desc: 'Crisis intervention and suicide prevention. Safe, confidential space for people feeling hopeless, lonely or in despair.',
    tags: ['24/7', 'Crisis', 'Suicide Prevention'],
    color: '#f472b6', bg: 'rgba(244,114,182,0.08)', border: 'rgba(244,114,182,0.18)',
  },
  {
    name: 'iCall Online',
    org: 'TISS iCall — Online Counselling',
    number: 'icallhelpline.org',
    isWeb: true,
    hours: 'Book appointments online',
    desc: 'Online counselling platform by TISS. Book sessions with professional therapists. Sliding scale fees — affordable for students.',
    tags: ['Online', 'Booking', 'Affordable'],
    color: '#60a5fa', bg: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.18)',
  },
];

const tips = [
  { icon: '💬', title: 'Talk to someone', desc: "Reaching out is a sign of strength, not weakness. Call any helpline above — they are trained to listen without judgment." },
  { icon: '🚶', title: 'Step outside', desc: 'A short 5 minute walk can significantly reduce anxiety and stress hormones. Fresh air and movement help immediately.' },
  { icon: '📝', title: 'Write it down', desc: "Use the journal in this app to write what you're feeling. Getting thoughts out of your head reduces their intensity." },
  { icon: '💧', title: 'Drink water', desc: 'Dehydration worsens anxiety and low mood. Drink a full glass of water slowly — it gives your body and mind a reset moment.' },
];

// ── Breathing Exercise Component ─────────────────────────────────────────────
const PHASES = [
  { label: 'Inhale',    duration: 4, color: '#38bdf8', scale: 1.35 },
  { label: 'Hold',      duration: 4, color: '#a78bfa', scale: 1.35 },
  { label: 'Exhale',    duration: 6, color: '#34d399', scale: 1.0  },
  { label: 'Hold',      duration: 2, color: '#fb923c', scale: 1.0  },
];
const TOTAL_CYCLE = PHASES.reduce((s, p) => s + p.duration, 0);

const BreathingExercise = () => {
  const [running, setRunning]     = useState(false);
  const [phase, setPhase]         = useState(0);
  const [timeLeft, setTimeLeft]   = useState(PHASES[0].duration);
  const [cycles, setCycles]       = useState(0);
  const intervalRef               = useRef(null);
  const phaseRef                  = useRef(0);
  const timeRef                   = useRef(PHASES[0].duration);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        timeRef.current -= 1;
        if (timeRef.current <= 0) {
          const nextPhase = (phaseRef.current + 1) % PHASES.length;
          if (nextPhase === 0) setCycles(c => c + 1);
          phaseRef.current = nextPhase;
          timeRef.current  = PHASES[nextPhase].duration;
          setPhase(nextPhase);
        }
        setTimeLeft(timeRef.current);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const handleStart = () => {
    phaseRef.current = 0;
    timeRef.current  = PHASES[0].duration;
    setPhase(0);
    setTimeLeft(PHASES[0].duration);
    setCycles(0);
    setRunning(true);
  };

  const handleStop = () => {
    setRunning(false);
    phaseRef.current = 0;
    timeRef.current  = PHASES[0].duration;
    setPhase(0);
    setTimeLeft(PHASES[0].duration);
  };

  const current   = PHASES[phase];
  const progress  = ((current.duration - timeLeft) / current.duration) * 100;

  const bs = {
    wrap:       { background:'#0e1420', border:'1px solid rgba(255,255,255,0.07)', borderRadius:20, padding:'28px 28px', marginBottom:32 },
    header:     { display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:6, flexWrap:'wrap', gap:10 },
    title:      { fontSize:16, fontWeight:600, color:'#f1f5f9' },
    subtitle:   { fontSize:13, color:'#64748b', marginBottom:24 },
    center:     { display:'flex', flexDirection:'column', alignItems:'center', gap:20 },
    circleWrap: { position:'relative', width:180, height:180, display:'flex', alignItems:'center', justifyContent:'center' },
    circleBg:   { position:'absolute', inset:0, borderRadius:'50%', background:'#131928', border:'2px solid rgba(255,255,255,0.06)' },
    circleRing: { position:'absolute', inset:-4, borderRadius:'50%', border:`3px solid ${current.color}`, opacity:0.25, transition:'border-color 0.6s' },
    circleInner:{ position:'absolute', width:130, height:130, borderRadius:'50%', background: running ? `radial-gradient(circle, ${current.color}22 0%, ${current.color}08 100%)` : 'radial-gradient(circle,rgba(255,255,255,0.03) 0%,transparent 100%)', border:`2px solid ${running ? current.color : 'rgba(255,255,255,0.08)'}`, transition:'all 0.6s ease', transform:`scale(${running ? current.scale : 1})`, display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:4 },
    phaseLabel: { fontSize:13, fontWeight:600, color: running ? current.color : '#64748b', transition:'color 0.4s', letterSpacing:'0.05em', textTransform:'uppercase' },
    phaseTimer: { fontSize:28, fontWeight:700, color:'#f1f5f9', lineHeight:1 },
    progressBar:{ width:'100%', height:4, background:'rgba(255,255,255,0.06)', borderRadius:99, overflow:'hidden' },
    progressFill:{ height:'100%', borderRadius:99, background: running ? `linear-gradient(90deg, ${current.color}, ${current.color}aa)` : 'rgba(255,255,255,0.1)', width: running ? `${progress}%` : '0%', transition:'width 1s linear, background 0.6s' },
    phasesRow:  { display:'flex', gap:8, flexWrap:'wrap', justifyContent:'center' },
    phasePill:  (i) => ({ padding:'5px 12px', borderRadius:99, fontSize:11, fontWeight:500, background: phase===i && running ? `${PHASES[i].color}22` : 'rgba(255,255,255,0.04)', border:`1px solid ${phase===i && running ? PHASES[i].color : 'rgba(255,255,255,0.07)'}`, color: phase===i && running ? PHASES[i].color : '#475569', transition:'all 0.4s' }),
    btnRow:     { display:'flex', gap:10 },
    startBtn:   { background:'linear-gradient(135deg,#38bdf8,#6366f1)', border:'none', borderRadius:10, padding:'12px 32px', fontSize:14, fontWeight:600, color:'#fff', cursor:'pointer', fontFamily:"'DM Sans','Segoe UI',sans-serif", boxShadow:'0 4px 16px rgba(99,102,241,0.25)' },
    stopBtn:    { background:'transparent', border:'1px solid rgba(248,113,113,0.3)', borderRadius:10, padding:'12px 24px', fontSize:14, fontWeight:500, color:'#f87171', cursor:'pointer', fontFamily:"'DM Sans','Segoe UI',sans-serif" },
    cyclesBadge:{ background:'rgba(56,189,248,0.08)', border:'1px solid rgba(56,189,248,0.15)', borderRadius:99, padding:'4px 12px', fontSize:12, fontWeight:500, color:'#38bdf8' },
  };

  return (
    <div style={bs.wrap}>
      <div style={bs.header}>
        <div>
          <div style={bs.title}>Breathing exercise</div>
          <div style={bs.subtitle}>Box breathing — inhale 4s · hold 4s · exhale 6s · hold 2s</div>
        </div>
        {cycles > 0 && <div style={bs.cyclesBadge}>{cycles} cycle{cycles > 1 ? 's' : ''} completed</div>}
      </div>

      <div style={bs.center}>
        {/* Circle */}
        <div style={bs.circleWrap}>
          <div style={bs.circleBg}/>
          <div style={bs.circleRing}/>
          <div style={bs.circleInner}>
            <span style={bs.phaseLabel}>{running ? current.label : 'Ready'}</span>
            {running && <span style={bs.phaseTimer}>{timeLeft}</span>}
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ width:'100%', maxWidth:280 }}>
          <div style={bs.progressBar}><div style={bs.progressFill}/></div>
        </div>

        {/* Phase pills */}
        <div style={bs.phasesRow}>
          {PHASES.map((p, i) => (
            <div key={i} style={bs.phasePill(i)}>
              {p.label} {p.duration}s
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div style={bs.btnRow}>
          {!running
            ? <button style={bs.startBtn} onClick={handleStart}>Start breathing</button>
            : <button style={bs.stopBtn}  onClick={handleStop}>Stop</button>
          }
        </div>

        {cycles >= 3 && (
          <div style={{ fontSize:13, color:'#34d399', textAlign:'center', background:'rgba(52,211,153,0.08)', border:'1px solid rgba(52,211,153,0.15)', borderRadius:10, padding:'10px 16px' }}>
            Great work! You completed {cycles} breathing cycles. Take a moment to notice how you feel.
          </div>
        )}
      </div>
    </div>
  );
};

// ── Main Component ────────────────────────────────────────────────────────────
const CrisisHelp = () => {
  const [copied, setCopied] = useState('');
  const [activeTab, setActiveTab] = useState('helplines');

  const copyNumber = (num, name) => {
    navigator.clipboard.writeText(num.replace(/-/g, ''));
    setCopied(name);
    setTimeout(() => setCopied(''), 2000);
  };

  const s = {
    page:       { minHeight:'100vh', background:'#080c14', fontFamily:"'DM Sans','Segoe UI',sans-serif", paddingBottom:80 },
    blob1:      { position:'fixed', borderRadius:'50%', pointerEvents:'none', width:600, height:600, background:'radial-gradient(circle,rgba(56,189,248,0.06) 0%,transparent 70%)', top:-150, right:-150, zIndex:0 },
    blob2:      { position:'fixed', borderRadius:'50%', pointerEvents:'none', width:500, height:500, background:'radial-gradient(circle,rgba(99,102,241,0.06) 0%,transparent 70%)', bottom:-100, left:-100, zIndex:0 },
    container:  { maxWidth:860, margin:'0 auto', padding:'100px 20px 0', position:'relative', zIndex:1 },
    alertBanner:{ background:'rgba(248,113,113,0.08)', border:'1px solid rgba(248,113,113,0.2)', borderRadius:16, padding:'16px 20px', marginBottom:28, display:'flex', alignItems:'flex-start', gap:14 },
    alertIcon:  { fontSize:20, flexShrink:0, marginTop:2 },
    alertText:  { fontSize:13, color:'#fca5a5', lineHeight:1.65 },
    alertBold:  { fontWeight:600, display:'block', marginBottom:4, fontSize:14 },
    pill:       { display:'inline-flex', alignItems:'center', gap:8, background:'rgba(248,113,113,0.08)', border:'1px solid rgba(248,113,113,0.18)', borderRadius:99, padding:'5px 14px', marginBottom:14 },
    pillDot:    { width:6, height:6, borderRadius:'50%', background:'#f87171', boxShadow:'0 0 6px rgba(248,113,113,0.8)' },
    pillText:   { fontSize:11, fontWeight:500, color:'#f87171', letterSpacing:'0.06em', textTransform:'uppercase' },
    pageTitle:  { fontSize:30, fontWeight:600, color:'#f1f5f9', letterSpacing:'-0.5px', marginBottom:8 },
    pageSub:    { fontSize:14, color:'#64748b', marginBottom:28, lineHeight:1.65, maxWidth:560 },
    tabs:       { display:'flex', gap:4, background:'#0e1420', border:'1px solid rgba(255,255,255,0.07)', borderRadius:12, padding:4, marginBottom:24 },
    tab:        { flex:1, padding:'9px 0', borderRadius:8, fontSize:13, fontWeight:500, cursor:'pointer', border:'none', fontFamily:"'DM Sans','Segoe UI',sans-serif", transition:'background .2s, color .2s', textAlign:'center' },
    tabActive:  { background:'linear-gradient(135deg,#38bdf8,#6366f1)', color:'#fff', boxShadow:'0 2px 8px rgba(99,102,241,0.3)' },
    tabInactive:{ background:'transparent', color:'#64748b' },
    sectionLbl: { fontSize:11, fontWeight:500, color:'#64748b', letterSpacing:'0.06em', textTransform:'uppercase', marginBottom:14 },
    grid:       { display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:32 },
    card:       { borderRadius:18, padding:'22px 22px', boxShadow:'0 8px 32px rgba(0,0,0,0.25)', transition:'transform .2s', cursor:'default' },
    cardTop:    { display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:12 },
    cardName:   { fontSize:16, fontWeight:600, color:'#f1f5f9', marginBottom:3 },
    cardOrg:    { fontSize:11, color:'#64748b', lineHeight:1.4 },
    cardHours:  { fontSize:11, fontWeight:500, padding:'3px 10px', borderRadius:99, border:'1px solid rgba(255,255,255,0.1)', color:'#94a3b8', whiteSpace:'nowrap', flexShrink:0 },
    cardDesc:   { fontSize:13, color:'#94a3b8', lineHeight:1.65, marginBottom:14 },
    tags:       { display:'flex', flexWrap:'wrap', gap:6, marginBottom:16 },
    tag:        { fontSize:10, fontWeight:500, padding:'2px 8px', borderRadius:99, background:'rgba(255,255,255,0.06)', color:'#64748b', border:'1px solid rgba(255,255,255,0.06)' },
    numRow:     { display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' },
    numBox:     { display:'flex', alignItems:'center', gap:8, background:'#080c14', borderRadius:10, padding:'10px 14px', flex:1 },
    numText:    { fontSize:15, fontWeight:600, color:'#f1f5f9', letterSpacing:'0.03em', fontFamily:'monospace' },
    callBtn:    { padding:'10px 16px', borderRadius:10, border:'none', fontSize:12, fontWeight:600, color:'#fff', cursor:'pointer', fontFamily:"'DM Sans','Segoe UI',sans-serif", textDecoration:'none', display:'inline-flex', alignItems:'center', gap:6 },
    copyBtn:    { padding:'10px 14px', borderRadius:10, border:'1px solid rgba(255,255,255,0.1)', background:'transparent', fontSize:12, color:'#94a3b8', cursor:'pointer', fontFamily:"'DM Sans','Segoe UI',sans-serif" },
    tipsGrid:   { display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:32 },
    tipCard:    { background:'#0e1420', border:'1px solid rgba(255,255,255,0.07)', borderRadius:16, padding:'18px 20px' },
    tipIcon:    { fontSize:24, marginBottom:10, display:'block' },
    tipTitle:   { fontSize:13, fontWeight:600, color:'#f1f5f9', marginBottom:6 },
    tipDesc:    { fontSize:12, color:'#64748b', lineHeight:1.65 },
    emergBox:   { background:'rgba(248,113,113,0.06)', border:'1px solid rgba(248,113,113,0.15)', borderRadius:16, padding:'20px 24px', textAlign:'center' },
    emergTitle: { fontSize:16, fontWeight:600, color:'#fca5a5', marginBottom:8 },
    emergDesc:  { fontSize:13, color:'#94a3b8', marginBottom:16, lineHeight:1.65 },
    emergNums:  { display:'flex', justifyContent:'center', gap:12, flexWrap:'wrap' },
    emergNum:   { background:'rgba(248,113,113,0.1)', border:'1px solid rgba(248,113,113,0.2)', borderRadius:10, padding:'10px 20px', fontSize:15, fontWeight:700, color:'#fca5a5', letterSpacing:'0.05em', fontFamily:'monospace' },
  };

  return (
    <>
      <style>{`
        .crisis-card:hover { transform: translateY(-2px) !important; }
        .call-btn:hover    { opacity: 0.88 !important; }
        .copy-btn:hover    { border-color: rgba(255,255,255,0.2) !important; color: #f1f5f9 !important; }
        @media(max-width:640px) {
          .crisis-grid { grid-template-columns: 1fr !important; }
          .tips-grid   { grid-template-columns: 1fr !important; }
          .emerg-nums  { flex-direction: column !important; align-items: center !important; }
        }
      `}</style>

      <div style={s.page}>
        <div style={s.blob1}/><div style={s.blob2}/>
        <Navbar />

        <div style={s.container}>

          {/* Emergency banner */}
          <div style={s.alertBanner}>
            <span style={s.alertIcon}>🚨</span>
            <div style={s.alertText}>
              <span style={s.alertBold}>In immediate danger? Call emergency services right away.</span>
              Dial <strong>112</strong> (national emergency) or <strong>100</strong> (police) if you or someone else is in immediate physical danger.
            </div>
          </div>

          {/* Header */}
          <div style={s.pill}><div style={s.pillDot}/><span style={s.pillText}>You are not alone</span></div>
          <div style={s.pageTitle}>Crisis support</div>
          <div style={s.pageSub}>
            If you are going through a difficult time, these free helplines are available to listen without judgment.
            Reaching out is a brave and important step.
          </div>

          {/* Tabs */}
          <div style={s.tabs}>
            {[
              { key:'helplines', label:'📞 Helplines' },
              { key:'breathe',   label:'🌬️ Breathing Exercise' },
              { key:'tips',      label:'💡 Calm Down Tips' },
            ].map(t => (
              <button
                key={t.key}
                style={{ ...s.tab, ...(activeTab===t.key ? s.tabActive : s.tabInactive) }}
                onClick={() => setActiveTab(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* TAB: Helplines */}
          {activeTab === 'helplines' && (
            <>
              <div style={s.sectionLbl}>Indian mental health helplines</div>
              <div style={s.grid} className="crisis-grid">
                {helplines.map((h, i) => (
                  <div key={i} style={{ ...s.card, background:h.bg, border:`1px solid ${h.border}` }} className="crisis-card">
                    <div style={s.cardTop}>
                      <div>
                        <div style={{ ...s.cardName, color:h.color }}>{h.name}</div>
                        <div style={s.cardOrg}>{h.org}</div>
                      </div>
                      <div style={s.cardHours}>{h.hours}</div>
                    </div>
                    <div style={s.cardDesc}>{h.desc}</div>
                    <div style={s.tags}>
                      {h.tags.map((t,j) => <span key={j} style={s.tag}>{t}</span>)}
                    </div>
                    <div style={s.numRow}>
                      <div style={{ ...s.numBox, border:`1px solid ${h.border}` }}>
                        <span style={{ fontSize:14 }}>{h.isWeb ? '🌐' : '📞'}</span>
                        <span style={{ ...s.numText, color:h.color }}>{h.number}</span>
                      </div>
                      {!h.isWeb ? (
                        <>
                          <a href={`tel:${h.number.replace(/-/g,'')}`} style={{ ...s.callBtn, background:h.color }} className="call-btn">Call</a>
                          <button style={s.copyBtn} className="copy-btn" onClick={() => copyNumber(h.number, h.name)}>
                            {copied === h.name ? '✓ Copied' : 'Copy'}
                          </button>
                        </>
                      ) : (
                        <a href={`https://${h.number}`} target="_blank" rel="noreferrer" style={{ ...s.callBtn, background:h.color }} className="call-btn">Visit</a>
                      )}
                    </div>
                    {h.alt && <div style={{ fontSize:11, color:'#475569', marginTop:8 }}>Alt: <span style={{ color:h.color, fontFamily:'monospace' }}>{h.alt}</span></div>}
                  </div>
                ))}
              </div>

              {/* Emergency numbers */}
              <div style={s.emergBox}>
                <div style={s.emergTitle}>🚨 Emergency numbers India</div>
                <div style={s.emergDesc}>If you or someone you know is in immediate danger — call these numbers right away.</div>
                <div style={s.emergNums} className="emerg-nums">
                  {[{label:'112',desc:'National Emergency'},{label:'100',desc:'Police'},{label:'108',desc:'Ambulance'},{label:'1098',desc:'Child Helpline'}].map((e,i) => (
                    <div key={i} style={{ textAlign:'center' }}>
                      <a href={`tel:${e.label}`} style={{ ...s.emergNum, display:'block', textDecoration:'none' }}>{e.label}</a>
                      <div style={{ fontSize:10, color:'#64748b', marginTop:4 }}>{e.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* TAB: Breathing */}
          {activeTab === 'breathe' && (
            <>
              <div style={s.sectionLbl}>Guided breathing — calms anxiety in minutes</div>
              <BreathingExercise />
              <div style={{ background:'#0e1420', border:'1px solid rgba(255,255,255,0.07)', borderRadius:16, padding:'18px 20px' }}>
                <div style={{ fontSize:13, fontWeight:600, color:'#f1f5f9', marginBottom:8 }}>Why box breathing works</div>
                <div style={{ fontSize:13, color:'#64748b', lineHeight:1.75 }}>
                  Box breathing activates your parasympathetic nervous system — the body's natural calm response.
                  By controlling your breath you directly reduce cortisol (stress hormone) levels.
                  Even 3 minutes of this exercise can significantly reduce anxiety, lower heart rate, and bring mental clarity.
                  Used by Navy SEALs, therapists, and athletes worldwide.
                </div>
              </div>
            </>
          )}

          {/* TAB: Tips */}
          {activeTab === 'tips' && (
            <>
              <div style={s.sectionLbl}>Things that help right now</div>
              <div style={s.tipsGrid} className="tips-grid">
                {tips.map((t, i) => (
                  <div key={i} style={s.tipCard}>
                    <span style={s.tipIcon}>{t.icon}</span>
                    <div style={s.tipTitle}>{t.title}</div>
                    <div style={s.tipDesc}>{t.desc}</div>
                  </div>
                ))}
              </div>
              {/* Breathing shortcut */}
              <div style={{ background:'rgba(56,189,248,0.06)', border:'1px solid rgba(56,189,248,0.15)', borderRadius:16, padding:'20px 24px', textAlign:'center' }}>
                <div style={{ fontSize:15, fontWeight:600, color:'#38bdf8', marginBottom:8 }}>Try the breathing exercise</div>
                <div style={{ fontSize:13, color:'#64748b', marginBottom:16 }}>Our guided box breathing tool can calm anxiety in just 3 minutes.</div>
                <button
                  style={{ background:'linear-gradient(135deg,#38bdf8,#6366f1)', border:'none', borderRadius:10, padding:'12px 28px', fontSize:14, fontWeight:600, color:'#fff', cursor:'pointer', fontFamily:"'DM Sans','Segoe UI',sans-serif" }}
                  onClick={() => setActiveTab('breathe')}
                >
                  Start breathing exercise →
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </>
  );
};

export default CrisisHelp;