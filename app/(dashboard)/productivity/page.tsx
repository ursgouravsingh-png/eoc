'use client';

import { useState } from 'react';
import {
  Zap, CheckCircle2, Circle, Flame, BookOpen, Target,
  TrendingUp, Calendar, Award, Star, BarChart2, ChevronRight,
  Brain, Clock, ArrowUpRight,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';

const HABITS = [
  { id: 1, name: 'Morning Reading 30min', streak: 12, done: true, category: 'Learning', color: '#8b5cf6' },
  { id: 2, name: 'Exercise / Gym', streak: 8, done: false, category: 'Health', color: '#f43f5e' },
  { id: 3, name: 'LinkedIn Post', streak: 5, done: true, category: 'Marketing', color: '#06b6d4' },
  { id: 4, name: 'Research Paper Reading', streak: 3, done: false, category: 'Research', color: '#a855f7' },
  { id: 5, name: 'PhD Writing (500 words)', streak: 6, done: true, category: 'PhD', color: '#8b5cf6' },
  { id: 6, name: 'Customer Follow-up Calls (3)', streak: 4, done: true, partial: '2/3', category: 'CRM', color: '#10b981' },
  { id: 7, name: 'Meditation', streak: 15, done: true, category: 'Wellness', color: '#f59e0b' },
];

const LEARNING = [
  { id: 1, title: 'Advanced Food Hydrocolloids', type: 'Book', provider: 'Elsevier Press', progress: 68, status: 'In Progress', color: '#8b5cf6' },
  { id: 2, title: 'Rheology of Food Systems', type: 'Course', provider: 'AACC International', progress: 100, status: 'Completed', color: '#10b981' },
  { id: 3, title: 'Food Business Management', type: 'Course', provider: 'IIM Ahmedabad', progress: 45, status: 'In Progress', color: '#06b6d4' },
  { id: 4, title: 'ISO 22000 Practitioner Guide', type: 'Book', provider: 'BSI Group', progress: 75, status: 'In Progress', color: '#f59e0b' },
  { id: 5, title: 'Digital Marketing for B2B', type: 'Course', provider: 'Coursera', progress: 0, status: 'Planned', color: '#64748b' },
  { id: 6, title: 'Python for Data Analysis', type: 'Course', provider: 'DataCamp', progress: 0, status: 'Planned', color: '#64748b' },
  { id: 7, title: 'Supply Chain Management', type: 'Course', provider: 'MIT OpenCourseWare', progress: 0, status: 'Planned', color: '#64748b' },
];

const MILESTONES = [
  { year: '2019', title: 'Food Technology Degree', desc: 'B.Tech in Food Technology — First class with distinction', done: true, current: false, target: false },
  { year: '2021', title: 'Founded Aqua Colloids', desc: 'Launched hydrocolloid specialty business from scratch in Gujarat', done: true, current: false, target: false },
  { year: '2022', title: 'First 10 Customers', desc: 'Onboarded initial client base across food processing sector', done: true, current: false, target: false },
  { year: '2023', title: 'PhD Program Enrollment', desc: 'Enrolled in PhD (Food Technology) — part-time, research on xanthan gum', done: true, current: false, target: false },
  { year: '2024', title: 'First Research Publication Accepted', desc: 'Paper accepted by LWT - Food Science & Technology journal', done: true, current: true, target: false },
  { year: '2025', title: 'PhD Submission + ₹5Cr Revenue', desc: 'Target: Submit thesis & scale annual revenue to ₹5 Crore', done: false, current: false, target: true },
  { year: '2027', title: 'Market Leader in Hydrocolloids', desc: 'Target: Become #1 specialty hydrocolloid brand in India', done: false, current: false, target: true },
];

const ENERGY_DATA = [
  { day: 'Mon', energy: 72, focus: 68 },
  { day: 'Tue', energy: 85, focus: 80 },
  { day: 'Wed', energy: 60, focus: 55 },
  { day: 'Thu', energy: 78, focus: 75 },
  { day: 'Fri', energy: 90, focus: 88 },
  { day: 'Sat', energy: 65, focus: 70 },
  { day: 'Sun', energy: 82, focus: 78 },
];

const SCORE_BREAKDOWN = [
  { label: 'Habit Completion', score: 71, max: 30, color: '#8b5cf6' },
  { label: 'Task Progress', score: 22, max: 30, color: '#06b6d4' },
  { label: 'Learning Time', score: 15, max: 20, color: '#f59e0b' },
  { label: 'Wellbeing', score: 17, max: 20, color: '#10b981' },
];

// Generate heatmap data: last 30 days
function generateHeatmap() {
  const data = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date('2026-05-31');
    d.setDate(d.getDate() - i);
    const score = Math.floor(Math.random() * 4); // 0=none,1=low,2=mid,3=high
    data.push({ date: d.toISOString().split('T')[0], score });
  }
  return data;
}

const HEATMAP_DATA = generateHeatmap();
const HEATMAP_COLORS = ['rgba(255,255,255,0.06)', 'rgba(16,185,129,0.25)', 'rgba(16,185,129,0.55)', '#10b981'];

export default function ProductivityPage() {
  const [habitsDone, setHabitsDone] = useState<Set<number>>(
    new Set(HABITS.filter(h => h.done).map(h => h.id))
  );

  const toggleHabit = (id: number) => {
    setHabitsDone(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const doneCount = habitsDone.size;
  const totalHabits = HABITS.length;

  return (
    <div style={{ padding: '32px', minHeight: '100vh', background: '#0a0f1e' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #f59e0b, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={20} color="#fff" />
            </div>
            <h1 className="gradient-text-brand" style={{ fontSize: '28px', fontWeight: 800, margin: 0 }}>
              Productivity & Growth
            </h1>
          </div>
          <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>Track habits, learning, career milestones, and personal energy</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>Today</div>
          <div style={{ fontSize: '14px', fontWeight: 600, color: '#94a3b8' }}>Sunday, 31 May 2026</div>
        </div>
      </div>

      {/* Top Row: Score Card + Habits */}
      <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: '24px', marginBottom: '28px' }}>

        {/* Daily Score Card */}
        <div className="glass-card" style={{ padding: '28px', borderRadius: '16px', border: '1px solid rgba(245,158,11,0.2)', background: '#0d1421', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, #f59e0b, #8b5cf6)' }} />
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{ fontSize: '13px', fontWeight: 600, color: '#64748b', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Today's Productivity Score</div>
            {/* Circular progress */}
            <div style={{ position: 'relative', width: '140px', height: '140px', margin: '0 auto 16px' }}>
              <svg width="140" height="140" viewBox="0 0 140 140">
                <circle cx="70" cy="70" r="58" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
                <circle
                  cx="70" cy="70" r="58" fill="none"
                  stroke="url(#scoreGrad)" strokeWidth="12"
                  strokeDasharray={`${2 * Math.PI * 58 * 0.78} ${2 * Math.PI * 58}`}
                  strokeLinecap="round"
                  transform="rotate(-90 70 70)"
                />
                <defs>
                  <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
              </svg>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                <div style={{ fontSize: '38px', fontWeight: 900, background: 'linear-gradient(135deg, #f59e0b, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1 }}>78</div>
                <div style={{ fontSize: '13px', color: '#475569', fontWeight: 600 }}>/100</div>
              </div>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 14px', background: 'rgba(16,185,129,0.12)', borderRadius: '20px', border: '1px solid rgba(16,185,129,0.25)' }}>
              <ArrowUpRight size={12} color="#10b981" />
              <span style={{ fontSize: '12px', color: '#10b981', fontWeight: 600 }}>+5 vs yesterday</span>
            </div>
          </div>

          {/* Score breakdown */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {SCORE_BREAKDOWN.map(s => (
              <div key={s.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '11px', color: '#64748b' }}>{s.label}</span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: s.color }}>{s.score}/{s.max}</span>
                </div>
                <div style={{ height: '5px', borderRadius: '3px', background: 'rgba(255,255,255,0.06)' }}>
                  <div style={{ height: '100%', width: `${(s.score / s.max) * 100}%`, borderRadius: '3px', background: s.color, transition: 'width 0.5s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Habits */}
        <div className="glass-card" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)', background: '#0d1421', overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Flame size={18} color="#f59e0b" />
              <h2 style={{ color: '#f1f5f9', fontSize: '16px', fontWeight: 700, margin: 0 }}>Today's Habits</h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ height: '6px', width: '100px', borderRadius: '3px', background: 'rgba(255,255,255,0.08)' }}>
                <div style={{ height: '100%', width: `${(doneCount / totalHabits) * 100}%`, borderRadius: '3px', background: 'linear-gradient(90deg, #10b981, #06b6d4)', transition: 'width 0.3s' }} />
              </div>
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#10b981' }}>{doneCount}/{totalHabits}</span>
            </div>
          </div>

          <div>
            {HABITS.map((habit, idx) => {
              const done = habitsDone.has(habit.id);
              return (
                <div
                  key={habit.id}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 24px',
                    borderBottom: idx < HABITS.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                    background: done ? 'rgba(16,185,129,0.03)' : 'transparent',
                  }}
                >
                  <button
                    onClick={() => toggleHabit(habit.id)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: done ? '#10b981' : '#475569', flexShrink: 0 }}
                  >
                    {done ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                  </button>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: done ? '#64748b' : '#f1f5f9', textDecoration: done ? 'line-through' : 'none' }}>
                      {habit.name}
                      {(habit as any).partial && !done && <span style={{ marginLeft: '6px', fontSize: '12px', color: '#f59e0b', fontWeight: 700 }}>({(habit as any).partial})</span>}
                    </div>
                  </div>

                  <span style={{ padding: '2px 8px', borderRadius: '20px', fontSize: '10px', fontWeight: 600, background: `${habit.color}20`, color: habit.color, flexShrink: 0 }}>
                    {habit.category}
                  </span>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                    <Flame size={12} color="#f59e0b" />
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#f59e0b' }}>{habit.streak}d</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Heatmap + Energy Chart */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '28px' }}>

        {/* Heatmap */}
        <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)', background: '#0d1421' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Calendar size={18} color="#10b981" />
            <h2 style={{ color: '#f1f5f9', fontSize: '16px', fontWeight: 700, margin: 0 }}>Habit Completion — Last 30 Days</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: '5px' }}>
            {HEATMAP_DATA.map((d, i) => (
              <div
                key={i}
                title={`${d.date}: ${['None', 'Low', 'Medium', 'High'][d.score]}`}
                style={{
                  aspectRatio: '1', borderRadius: '4px',
                  background: HEATMAP_COLORS[d.score],
                  cursor: 'default', transition: 'transform 0.1s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.2)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
              />
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '14px', justifyContent: 'flex-end' }}>
            <span style={{ fontSize: '11px', color: '#475569' }}>Less</span>
            {HEATMAP_COLORS.map((c, i) => (
              <div key={i} style={{ width: '14px', height: '14px', borderRadius: '3px', background: c }} />
            ))}
            <span style={{ fontSize: '11px', color: '#475569' }}>More</span>
          </div>
        </div>

        {/* Energy Chart */}
        <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)', background: '#0d1421' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <BarChart2 size={18} color="#06b6d4" />
            <h2 style={{ color: '#f1f5f9', fontSize: '16px', fontWeight: 700, margin: 0 }}>Energy & Focus This Week</h2>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ENERGY_DATA} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} width={30} />
              <Tooltip
                contentStyle={{ background: '#0d1421', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#f1f5f9', fontSize: '12px' }}
                cursor={{ fill: 'rgba(255,255,255,0.03)' }}
              />
              <Bar dataKey="energy" name="Energy" fill="#06b6d4" radius={[4, 4, 0, 0]} opacity={0.85} />
              <Bar dataKey="focus" name="Focus" fill="#8b5cf6" radius={[4, 4, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#06b6d4' }} /><span style={{ fontSize: '12px', color: '#64748b' }}>Energy</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#8b5cf6' }} /><span style={{ fontSize: '12px', color: '#64748b' }}>Focus</span></div>
          </div>
        </div>
      </div>

      {/* Learning Roadmap */}
      <div className="glass-card" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)', background: '#0d1421', marginBottom: '28px', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <BookOpen size={18} color="#8b5cf6" />
          <h2 style={{ color: '#f1f5f9', fontSize: '16px', fontWeight: 700, margin: 0 }}>Learning Roadmap</h2>
          <span style={{ background: 'rgba(139,92,246,0.15)', color: '#8b5cf6', borderRadius: '20px', padding: '2px 10px', fontSize: '12px', fontWeight: 600 }}>{LEARNING.length} Items</span>
        </div>
        <div style={{ padding: '8px 0' }}>
          {LEARNING.map((item, idx) => (
            <div
              key={item.id}
              style={{
                display: 'flex', alignItems: 'center', gap: '20px', padding: '14px 24px',
                borderBottom: idx < LEARNING.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
              }}
            >
              {/* Type + Provider */}
              <div style={{ minWidth: '120px' }}>
                <div style={{ fontSize: '11px', fontWeight: 600, padding: '2px 8px', borderRadius: '20px', background: `${item.color}20`, color: item.color, display: 'inline-block', marginBottom: '3px' }}>{item.type}</div>
                <div style={{ fontSize: '11px', color: '#475569', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.provider}</div>
              </div>

              {/* Title */}
              <div style={{ flex: 1, fontSize: '14px', fontWeight: 600, color: item.status === 'Planned' ? '#475569' : '#f1f5f9' }}>{item.title}</div>

              {/* Progress Bar */}
              <div style={{ width: '160px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <span style={{ fontSize: '11px', color: '#64748b' }}>{item.progress}%</span>
                  <span style={{
                    fontSize: '10px', fontWeight: 700, padding: '1px 7px', borderRadius: '20px',
                    background: item.status === 'Completed' ? 'rgba(16,185,129,0.15)' : item.status === 'In Progress' ? `${item.color}20` : 'rgba(100,116,139,0.2)',
                    color: item.status === 'Completed' ? '#10b981' : item.status === 'In Progress' ? item.color : '#64748b',
                  }}>
                    {item.status}
                  </span>
                </div>
                <div style={{ height: '6px', borderRadius: '3px', background: 'rgba(255,255,255,0.06)' }}>
                  <div style={{ height: '100%', width: `${item.progress}%`, borderRadius: '3px', background: item.status === 'Completed' ? '#10b981' : item.status === 'In Progress' ? item.color : 'rgba(255,255,255,0.1)', transition: 'width 0.5s' }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row: Career Timeline + Weekly Review */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '24px' }}>

        {/* Career Milestones Timeline */}
        <div className="glass-card" style={{ padding: '28px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)', background: '#0d1421' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '28px' }}>
            <Award size={18} color="#f59e0b" />
            <h2 style={{ color: '#f1f5f9', fontSize: '16px', fontWeight: 700, margin: 0 }}>Career Milestones</h2>
          </div>

          <div style={{ position: 'relative', paddingLeft: '32px' }}>
            {/* Vertical line */}
            <div style={{ position: 'absolute', left: '10px', top: '8px', bottom: '8px', width: '2px', background: 'linear-gradient(180deg, #06b6d4 0%, #8b5cf6 50%, rgba(255,255,255,0.1) 100%)', borderRadius: '1px' }} />

            {MILESTONES.map((m, idx) => (
              <div key={idx} style={{ position: 'relative', paddingBottom: idx < MILESTONES.length - 1 ? '28px' : '0' }}>
                {/* Dot */}
                <div style={{
                  position: 'absolute', left: '-26px', top: '4px',
                  width: '16px', height: '16px', borderRadius: '50%',
                  background: m.current ? '#f59e0b' : m.done ? '#10b981' : m.target ? 'rgba(139,92,246,0.3)' : 'rgba(255,255,255,0.1)',
                  border: m.current ? '3px solid rgba(245,158,11,0.5)' : m.done ? '2px solid rgba(16,185,129,0.5)' : '2px solid rgba(255,255,255,0.1)',
                  boxShadow: m.current ? '0 0 12px rgba(245,158,11,0.4)' : 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: 1,
                }}>
                  {m.current && <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#f59e0b' }} />}
                </div>

                <div style={{ padding: '10px 16px', borderRadius: '10px', background: m.current ? 'rgba(245,158,11,0.08)' : m.target ? 'rgba(139,92,246,0.06)' : 'rgba(255,255,255,0.02)', border: m.current ? '1px solid rgba(245,158,11,0.25)' : m.target ? '1px solid rgba(139,92,246,0.15)' : '1px solid rgba(255,255,255,0.04)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 800, color: m.current ? '#f59e0b' : m.done ? '#10b981' : '#8b5cf6' }}>{m.year}</span>
                    {m.current && <span style={{ fontSize: '10px', fontWeight: 700, padding: '1px 8px', borderRadius: '20px', background: 'rgba(245,158,11,0.2)', color: '#f59e0b' }}>← CURRENT</span>}
                    {m.target && <span style={{ fontSize: '10px', fontWeight: 700, padding: '1px 8px', borderRadius: '20px', background: 'rgba(139,92,246,0.15)', color: '#a78bfa' }}>TARGET</span>}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: m.target ? '#64748b' : '#f1f5f9', marginBottom: '4px' }}>{m.title}</div>
                  <div style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.5 }}>{m.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Review */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', border: '1px solid rgba(16,185,129,0.2)', background: '#0d1421' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Star size={16} color="#10b981" />
              <h3 style={{ color: '#f1f5f9', fontSize: '15px', fontWeight: 700, margin: 0 }}>This Week's Wins</h3>
            </div>
            {['Punjab Dairy contract signed — ₹32L ARR', 'LinkedIn post reached 4,200 impressions', 'Completed Chapter 2 of PhD thesis', 'IndiaMART conversion rate hit 18%', '15-day meditation streak achieved'].map((win, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', marginTop: '6px', flexShrink: 0 }} />
                <span style={{ fontSize: '13px', color: '#94a3b8' }}>{win}</span>
              </div>
            ))}
          </div>

          <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', border: '1px solid rgba(139,92,246,0.2)', background: '#0d1421' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Brain size={16} color="#8b5cf6" />
              <h3 style={{ color: '#f1f5f9', fontSize: '15px', fontWeight: 700, margin: 0 }}>Key Learnings</h3>
            </div>
            {['Cold-call follow-up window is best between 10–11 AM', 'Xanthan at 1.2% gives optimal viscosity for FMCG', 'Peer review demands stronger statistical analysis', 'Morning writing sessions are 40% more productive'].map((l, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#8b5cf6', marginTop: '6px', flexShrink: 0 }} />
                <span style={{ fontSize: '13px', color: '#94a3b8' }}>{l}</span>
              </div>
            ))}
          </div>

          <div className="glass-card" style={{ padding: '24px', borderRadius: '16px', border: '1px solid rgba(6,182,212,0.2)', background: '#0d1421' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Target size={16} color="#06b6d4" />
              <h3 style={{ color: '#f1f5f9', fontSize: '15px', fontWeight: 700, margin: 0 }}>Next Week Focus</h3>
            </div>
            {['Close Hindustan Foods deal (₹13.5L)', 'Draft PhD Chapter 3 methodology section', 'File GSTR-1 for May period', 'Launch AquaXan-FG product page on website', 'Book slots with 3 new FMCG prospects'].map((focus, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '8px' }}>
                <ChevronRight size={14} color="#06b6d4" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontSize: '13px', color: '#94a3b8' }}>{focus}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
