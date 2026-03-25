import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Dialog, Transition } from '@headlessui/react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import Navbar from '../navbar/Navbar';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const GROQ_KEY = process.env.REACT_APP_API_KEY;

const moodLabels = ['😄', '😊', '😐', '😔', '😢'];
const moodNames  = ['Great', 'Good', 'Okay', 'Low', 'Sad'];
const moodColors = [
  'rgba(52,211,153,0.7)',
  'rgba(56,189,248,0.7)',
  'rgba(99,102,241,0.7)',
  'rgba(251,146,60,0.7)',
  'rgba(248,113,113,0.7)',
];
const moodScores = { '😄': 5, '😊': 4, '😐': 3, '😔': 2, '😢': 1 };

const MoodTrack = () => {
  const [selectedDate, setSelectedDate]   = useState('');
  const [isModalOpen, setIsModalOpen]     = useState(false);
  const [tempMood, setTempMood]           = useState(null);
  const [note, setNote]                   = useState('');
  const [moodData, setMoodData]           = useState([]);
  const [aiInsight, setAiInsight]         = useState('');
  const [insightLoading, setInsightLoading] = useState(false);
  const [activeTab, setActiveTab]         = useState('log');

  const username = localStorage.getItem('tokenUser');

  useEffect(() => {
    axios.get(`http://localhost:8000/api/moods/${username}`)
      .then(r => setMoodData(r.data))
      .catch(e => console.error(e));
  }, [username]);

  const getStreak = () => {
    if (!moodData.length) return 0;
    const dates = [...new Set(moodData.map(e => e.date))].sort().reverse();
    let streak = 0;
    let current = new Date();
    current.setHours(0,0,0,0);

    for (let d of dates) {
      const entryDate = new Date(d);
      entryDate.setHours(0,0,0,0);
      const diff = (current - entryDate) / (1000 * 60 * 60 * 24);

      if (diff <= 1) {
        streak++;
        current = entryDate;
      } else {
        break;
      }
    }
    return streak;
  };

  const getWeeklySummary = () => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const weekData = moodData.filter(e => new Date(e.date) >= oneWeekAgo);
    if (!weekData.length) return null;

    const counts = {};
    moodLabels.forEach(m => counts[m] = 0);
    weekData.forEach(e => {
      if (counts[e.mood] !== undefined) counts[e.mood]++;
    });

    const topMood = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
    const avgScore = weekData.reduce((s, e) => s + (moodScores[e.mood] || 3), 0) / weekData.length;

    return {
      topMood,
      avgScore: avgScore.toFixed(1),
      count: weekData.length,
      counts
    };
  };

  const fetchAIInsight = async () => {
    setInsightLoading(true);
    const summary = getWeeklySummary();

    if (!summary) {
      setAiInsight('Log at least one mood this week to get insights.');
      setInsightLoading(false);
      return;
    }

    const moodSummary = moodLabels
      .map((m, i) => `${moodNames[i]}: ${summary.counts[m]} times`)
      .join(', ');

    try {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            {
              role: 'system',
              content: 'You are a compassionate mental health coach. Give a short, warm, practical insight in 3-4 sentences max.'
            },
            {
              role: 'user',
              content: `My mood this week: ${moodSummary}. Average score: ${summary.avgScore}/5. Give me a brief insight and one actionable tip.`
            },
          ],
          max_tokens: 200,
          temperature: 0.7,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message);

      setAiInsight(data.choices[0].message.content.replace(/\*\*(.*?)\*\*/g, '$1'));
    } catch (e) {
      setAiInsight('Could not fetch insight right now. Try again later.');
    } finally {
      setInsightLoading(false);
    }
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    setIsModalOpen(true);
  };

  const handleMoodSelect = (emoji) => {
    setTempMood(emoji);
  };

  const handleSaveMood = () => {
    if (!tempMood) return;

    axios.post(`http://localhost:8000/api/moods/${username}`, {
      date: selectedDate,
      mood: tempMood,
      note: note
    })
    .then(r => {
      setMoodData(prev => [...prev, r.data]);
      setIsModalOpen(false);
      setTempMood(null);
      setNote('');
    })
    .catch(e => console.error(e));
  };

  const handleDeleteMood = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this mood entry?');
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8000/api/moods/${id}`);
      setMoodData(prev => prev.filter(item => item._id !== id));
    } catch (error) {
      console.error('Error deleting mood:', error);
      alert('Could not delete mood entry');
    }
  };

  const moodCounts = moodLabels.map(m => moodData.filter(e => e.mood === m).length);

  const chartData = {
    labels: moodLabels,
    datasets: [
      {
        label: 'Mood Frequency',
        data: moodCounts,
        backgroundColor: moodColors,
        borderColor: moodColors.map(c => c.replace('0.7', '1')),
        borderWidth: 1,
        borderRadius: 8,
      }
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0e1420',
        titleColor: '#f1f5f9',
        bodyColor: '#94a3b8',
        borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 10,
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { color: '#64748b', font: { size: 18 } }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { color: '#64748b', stepSize: 1 },
        beginAtZero: true
      },
    },
  };

  const streak  = getStreak();
  const weekly  = getWeeklySummary();
  const history = [...moodData].sort((a, b) => new Date(b.date) - new Date(a.date));

  const s = {
    page:        { minHeight:'100vh', background:'#080c14', fontFamily:"'DM Sans','Segoe UI',sans-serif", paddingBottom:60 },
    blob1:       { position:'fixed', borderRadius:'50%', pointerEvents:'none', width:600, height:600, background:'radial-gradient(circle,rgba(56,189,248,0.06) 0%,transparent 70%)', top:-150, right:-150, zIndex:0 },
    blob2:       { position:'fixed', borderRadius:'50%', pointerEvents:'none', width:500, height:500, background:'radial-gradient(circle,rgba(99,102,241,0.06) 0%,transparent 70%)', bottom:-100, left:-100, zIndex:0 },
    container:   { maxWidth:800, margin:'0 auto', padding:'100px 20px 0', position:'relative', zIndex:1 },
    pill:        { display:'inline-flex', alignItems:'center', gap:8, background:'rgba(56,189,248,0.08)', border:'1px solid rgba(56,189,248,0.15)', borderRadius:99, padding:'5px 14px', marginBottom:14 },
    pillDot:     { width:6, height:6, borderRadius:'50%', background:'#38bdf8', boxShadow:'0 0 6px rgba(56,189,248,0.8)' },
    pillText:    { fontSize:11, fontWeight:500, color:'#38bdf8', letterSpacing:'0.06em', textTransform:'uppercase' },
    pageTitle:   { fontSize:28, fontWeight:600, color:'#f1f5f9', letterSpacing:'-0.5px', marginBottom:4 },
    pageSub:     { fontSize:14, color:'#64748b', marginBottom:28 },
    statsRow:    { display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:12, marginBottom:20 },
    statCard:    { background:'#0e1420', border:'1px solid rgba(255,255,255,0.07)', borderRadius:16, padding:'18px 20px', boxShadow:'0 4px 16px rgba(0,0,0,0.2)' },
    statNum:     { fontSize:28, fontWeight:600, color:'#f1f5f9', letterSpacing:'-0.5px' },
    statLabel:   { fontSize:11, color:'#64748b', marginTop:2 },
    statAccent:  { fontSize:12, fontWeight:500, color:'#38bdf8' },
    tabs:        { display:'flex', gap:4, background:'#0e1420', border:'1px solid rgba(255,255,255,0.07)', borderRadius:12, padding:4, marginBottom:16 },
    tab:         { flex:1, padding:'9px 0', borderRadius:8, fontSize:13, fontWeight:500, cursor:'pointer', border:'none', fontFamily:"'DM Sans','Segoe UI',sans-serif", transition:'background .2s, color .2s', textAlign:'center' },
    tabActive:   { background:'linear-gradient(135deg,#38bdf8,#6366f1)', color:'#fff', boxShadow:'0 2px 8px rgba(99,102,241,0.3)' },
    tabInactive: { background:'transparent', color:'#64748b' },
    card:        { background:'#0e1420', border:'1px solid rgba(255,255,255,0.07)', borderRadius:20, padding:'24px 28px', marginBottom:14, boxShadow:'0 8px 32px rgba(0,0,0,0.3)' },
    cardLabel:   { fontSize:11, fontWeight:500, color:'#38bdf8', letterSpacing:'0.06em', textTransform:'uppercase', marginBottom:12 },
    dateInput:   { background:'#131928', border:'1px solid rgba(255,255,255,0.08)', borderRadius:10, padding:'12px 16px', fontSize:14, color:'#f1f5f9', fontFamily:"'DM Sans','Segoe UI',sans-serif", outline:'none', width:'100%', boxSizing:'border-box', colorScheme:'dark' },
    chartWrap:   { height:280 },
    insightBox:  { background:'rgba(56,189,248,0.05)', border:'1px solid rgba(56,189,248,0.12)', borderRadius:14, padding:'18px 20px', marginTop:16 },
    insightText: { fontSize:14, color:'#94a3b8', lineHeight:1.75 },
    insightBtn:  { background:'linear-gradient(135deg,#38bdf8,#6366f1)', border:'none', borderRadius:10, padding:'11px 24px', fontSize:13, fontWeight:600, color:'#fff', cursor:'pointer', fontFamily:"'DM Sans','Segoe UI',sans-serif", display:'flex', alignItems:'center', gap:8, marginTop:16 },
    historyItem: { display:'flex', alignItems:'flex-start', gap:14, padding:'14px 0', borderBottom:'1px solid rgba(255,255,255,0.05)', justifyContent:'space-between' },
    histEmoji:   { fontSize:24, width:44, height:44, background:'#131928', border:'1px solid rgba(255,255,255,0.07)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 },
    histRight:   { flex:1 },
    histDate:    { fontSize:12, color:'#64748b', marginBottom:3 },
    histMood:    { fontSize:13, fontWeight:500, color:'#94a3b8', marginBottom:4 },
    histNote:    { fontSize:13, color:'#64748b', fontStyle:'italic' },
    deleteBtn:   { background:'rgba(248,113,113,0.08)', border:'1px solid rgba(248,113,113,0.2)', color:'#f87171', borderRadius:8, padding:'8px 12px', cursor:'pointer', fontSize:12, fontWeight:600, marginLeft:12, flexShrink:0 },
    empty:       { textAlign:'center', padding:'40px 20px', color:'#334155', fontSize:14 },
    overlay:     { position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', backdropFilter:'blur(4px)', zIndex:40 },
    modalWrap:   { position:'fixed', inset:0, display:'flex', alignItems:'center', justifyContent:'center', zIndex:50, padding:20 },
    modal:       { background:'#0e1420', border:'1px solid rgba(255,255,255,0.08)', borderRadius:20, padding:'32px 28px', width:'100%', maxWidth:460, boxShadow:'0 24px 80px rgba(0,0,0,0.6)' },
    modalTitle:  { fontSize:18, fontWeight:600, color:'#f1f5f9', marginBottom:6, display:'flex', alignItems:'center', gap:8 },
    modalDot:    { width:8, height:8, borderRadius:'50%', background:'linear-gradient(135deg,#38bdf8,#6366f1)' },
    modalSub:    { fontSize:13, color:'#64748b', marginBottom:24 },
    emojiRow:    { display:'flex', justifyContent:'space-between', gap:8, marginBottom:20 },
    emojiBtn:    { display:'flex', flexDirection:'column', alignItems:'center', gap:6, background:'#131928', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14, padding:'14px 10px', cursor:'pointer', flex:1, transition:'border-color .2s, background .2s' },
    emojiBtnSel: { borderColor:'rgba(99,102,241,0.5)', background:'rgba(99,102,241,0.1)' },
    emojiChar:   { fontSize:26 },
    emojiName:   { fontSize:10, color:'#64748b', fontWeight:500 },
    noteInput:   { background:'#131928', border:'1px solid rgba(255,255,255,0.08)', borderRadius:10, padding:'11px 14px', fontSize:13, color:'#f1f5f9', fontFamily:"'DM Sans','Segoe UI',sans-serif", outline:'none', width:'100%', boxSizing:'border-box', resize:'none', marginBottom:16 },
    noteLabel:   { fontSize:11, fontWeight:500, color:'#94a3b8', letterSpacing:'0.05em', textTransform:'uppercase', marginBottom:6, display:'block' },
    saveBtn:     { width:'100%', background:'linear-gradient(135deg,#38bdf8,#6366f1)', border:'none', borderRadius:10, padding:'13px', fontSize:14, fontWeight:600, color:'#fff', cursor:'pointer', fontFamily:"'DM Sans','Segoe UI',sans-serif", marginBottom:10, display:'flex', justifyContent:'center' },
    cancelBtn:   { width:'100%', background:'transparent', border:'1px solid rgba(255,255,255,0.07)', borderRadius:10, padding:'11px', fontSize:13, color:'#64748b', cursor:'pointer', fontFamily:"'DM Sans','Segoe UI',sans-serif", display:'flex', justifyContent:'center' },
  };

  return (
    <>
      <style>{`
        input[type="date"]::-webkit-calendar-picker-indicator{filter:invert(0.5);cursor:pointer}
        .emoji-opt:hover{border-color:rgba(56,189,248,0.35)!important;background:rgba(56,189,248,0.06)!important}
        .insight-btn:hover{opacity:.88}
        .delete-btn:hover{background:rgba(248,113,113,0.16)!important}
      `}</style>

      <div style={s.page}>
        <div style={s.blob1}/><div style={s.blob2}/>
        <Navbar />

        <div style={s.container}>
          <div style={s.pill}>
            <div style={s.pillDot}/>
            <span style={s.pillText}>Daily tracking</span>
          </div>

          <div style={s.pageTitle}>Mood tracker</div>
          <div style={s.pageSub}>Log your mood daily, add notes, and get AI-powered weekly insights.</div>

          <div style={s.statsRow}>
            <div style={s.statCard}>
              <div style={s.statNum}>{streak}</div>
              <div style={s.statLabel}>Day streak 🔥</div>
              <div style={s.statAccent}>{streak > 0 ? 'Keep it up!' : 'Start today'}</div>
            </div>
            <div style={s.statCard}>
              <div style={s.statNum}>{moodData.length}</div>
              <div style={s.statLabel}>Total entries</div>
              <div style={s.statAccent}>All time</div>
            </div>
            <div style={s.statCard}>
              <div style={s.statNum}>{weekly ? weekly.topMood : '—'}</div>
              <div style={s.statLabel}>Top mood this week</div>
              <div style={s.statAccent}>{weekly ? `${weekly.count} entries` : 'No data yet'}</div>
            </div>
          </div>

          <div style={s.tabs}>
            {['log','history','insights'].map(t => (
              <button
                key={t}
                style={{...s.tab, ...(activeTab === t ? s.tabActive : s.tabInactive)}}
                onClick={() => setActiveTab(t)}
              >
                {t === 'log' ? '📅 Log Mood' : t === 'history' ? '📋 History' : '✨ AI Insights'}
              </button>
            ))}
          </div>

          {activeTab === 'log' && (
            <div style={s.card}>
              <div style={s.cardLabel}>Select a date to log</div>
              <input
                type="date"
                style={s.dateInput}
                value={selectedDate}
                onChange={handleDateChange}
                onFocus={e => e.target.style.borderColor='rgba(56,189,248,0.4)'}
                onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'}
              />

              <div style={{fontSize:12,color:'#334155',marginTop:8,textAlign:'center'}}>
                Pick a date then select your mood
              </div>

              <div style={{...s.cardLabel, marginTop:24}}>Mood frequency chart</div>
              <div style={s.chartWrap}>
                <Bar data={chartData} options={chartOptions} />
              </div>

              <div style={{display:'flex',justifyContent:'center',gap:8,marginTop:16,flexWrap:'wrap'}}>
                {moodLabels.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      display:'flex',
                      alignItems:'center',
                      gap:5,
                      background:'#131928',
                      border:'1px solid rgba(255,255,255,0.06)',
                      borderRadius:99,
                      padding:'4px 10px'
                    }}
                  >
                    <span style={{fontSize:13}}>{m}</span>
                    <span style={{fontSize:11,color:'#64748b'}}>{moodNames[i]}</span>
                    <span style={{fontSize:11,fontWeight:600,color:'#94a3b8'}}>{moodCounts[i]}x</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div style={s.card}>
              <div style={s.cardLabel}>Past mood entries</div>
              {history.length === 0 ? (
                <div style={s.empty}>No entries yet — log your first mood!</div>
              ) : (
                history.map((entry, i) => (
                  <div key={entry._id || i} style={s.historyItem}>
                    <div style={{display:'flex', gap:14, flex:1}}>
                      <div style={s.histEmoji}>{entry.mood}</div>
                      <div style={s.histRight}>
                        <div style={s.histDate}>
                          {new Date(entry.date).toLocaleDateString('en-IN', {
                            weekday:'long',
                            year:'numeric',
                            month:'long',
                            day:'numeric'
                          })}
                        </div>
                        <div style={s.histMood}>
                          {moodNames[moodLabels.indexOf(entry.mood)] || 'Unknown'}
                        </div>
                        {entry.note && <div style={s.histNote}>"{entry.note}"</div>}
                      </div>
                    </div>

                    <button
                      style={s.deleteBtn}
                      className="delete-btn"
                      onClick={() => handleDeleteMood(entry._id)}
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'insights' && (
            <div style={s.card}>
              <div style={s.cardLabel}>AI weekly insight</div>

              {weekly ? (
                <>
                  <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:16}}>
                    {moodLabels.map((m, i) => (
                      <div
                        key={i}
                        style={{
                          display:'flex',
                          alignItems:'center',
                          gap:10,
                          background:'#131928',
                          border:'1px solid rgba(255,255,255,0.06)',
                          borderRadius:10,
                          padding:'10px 14px'
                        }}
                      >
                        <span style={{fontSize:20}}>{m}</span>
                        <div>
                          <div style={{fontSize:12,color:'#94a3b8',fontWeight:500}}>{moodNames[i]}</div>
                          <div style={{fontSize:11,color:'#64748b'}}>{weekly.counts[m]} times this week</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div style={{fontSize:13,color:'#64748b',marginBottom:12}}>
                    Average mood score this week:
                    <span style={{color:'#38bdf8',fontWeight:600}}> {weekly.avgScore}/5</span>
                  </div>
                </>
              ) : (
                <div style={s.empty}>Log moods this week to unlock AI insights.</div>
              )}

              <button
                style={s.insightBtn}
                className="insight-btn"
                onClick={fetchAIInsight}
                disabled={insightLoading}
              >
                {insightLoading ? '⏳ Analyzing...' : '✨ Get AI Insight'}
              </button>

              {aiInsight && (
                <div style={s.insightBox}>
                  <div style={{fontSize:11,fontWeight:500,color:'#38bdf8',letterSpacing:'0.06em',textTransform:'uppercase',marginBottom:8}}>
                    AI Analysis
                  </div>
                  <div style={s.insightText}>{aiInsight}</div>
                </div>
              )}
            </div>
          )}
        </div>

        <Transition appear show={isModalOpen} as={React.Fragment}>
          <Dialog as="div" onClose={() => setIsModalOpen(false)}>
            <Transition.Child
              as={React.Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <div style={s.overlay}/>
            </Transition.Child>

            <div style={s.modalWrap}>
              <Transition.Child
                as={React.Fragment}
                enter="ease-out duration-200"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-150"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel style={s.modal}>
                  <Dialog.Title style={s.modalTitle}>
                    <div style={s.modalDot}/>
                    How are you feeling?
                  </Dialog.Title>

                  <div style={s.modalSub}>Select your mood for {selectedDate}</div>

                  <div style={s.emojiRow}>
                    {moodLabels.map((emoji, i) => (
                      <button
                        key={i}
                        style={{...s.emojiBtn, ...(tempMood === emoji ? s.emojiBtnSel : {})}}
                        className="emoji-opt"
                        onClick={() => handleMoodSelect(emoji)}
                      >
                        <span style={s.emojiChar}>{emoji}</span>
                        <span style={s.emojiName}>{moodNames[i]}</span>
                      </button>
                    ))}
                  </div>

                  <label style={s.noteLabel}>
                    Add a note <span style={{color:'#334155',textTransform:'none',letterSpacing:0}}>(optional)</span>
                  </label>

                  <textarea
                    style={s.noteInput}
                    rows={3}
                    placeholder="What's on your mind? Why do you feel this way..."
                    value={note}
                    onChange={e => setNote(e.target.value)}
                    onFocus={e => e.target.style.borderColor='rgba(56,189,248,0.4)'}
                    onBlur={e => e.target.style.borderColor='rgba(255,255,255,0.08)'}
                  />

                  <button
                    style={{...s.saveBtn, opacity: tempMood ? 1 : 0.4}}
                    onClick={handleSaveMood}
                    disabled={!tempMood}
                  >
                    Save Mood
                  </button>

                  <button
                    style={s.cancelBtn}
                    onClick={() => {
                      setIsModalOpen(false);
                      setTempMood(null);
                      setNote('');
                    }}
                  >
                    Cancel
                  </button>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </Dialog>
        </Transition>
      </div>
    </>
  );
};

export default MoodTrack;