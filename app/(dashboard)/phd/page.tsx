'use client'

import {
  BookOpen, FileText, Clock, Calendar, Target, TrendingUp,
  CheckCircle, Edit3, Circle, Award, Zap, BarChart2, Globe,
  ExternalLink, ChevronRight, Flame, Star, AlignLeft
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Legend
} from 'recharts'

// ─── Mock Data ────────────────────────────────────────────────────────────────
const chapters = [
  {
    num: 1, title: 'Introduction & Literature Review', status: 'Drafting',
    current: 9200, target: 9500, pct: 95,
    notes: 'Final polish needed on hydrocolloid classification section'
  },
  {
    num: 2, title: 'Materials & Methods', status: 'Complete',
    current: 8100, target: 8000, pct: 100,
    notes: 'Reviewed and approved by supervisor — ready to submit'
  },
  {
    num: 3, title: 'Rheological Characterization', status: 'Drafting',
    current: 5200, target: 8000, pct: 65,
    notes: 'Flow curves & oscillatory data sections in progress'
  },
  {
    num: 4, title: 'Synergistic Interactions', status: 'Drafting',
    current: 2800, target: 8000, pct: 35,
    notes: 'XG-GG blend tables drafted; textural analysis pending'
  },
  {
    num: 5, title: 'Applications & Formulation', status: 'Not Started',
    current: 400, target: 9000, pct: 5,
    notes: 'Outline complete; case studies to be drafted'
  },
  {
    num: 6, title: 'Discussion & Conclusions', status: 'Not Started',
    current: 0, target: 7000, pct: 0,
    notes: 'To be written after chapters 4-5 finalized'
  },
]

const publications = [
  {
    title: 'Rheological behavior of xanthan-guar binary systems in food matrices',
    journal: 'Food Hydrocolloids', if: '4.78', status: 'Under Review',
    submitted: 'Mar 12, 2025', color: '#8b5cf6'
  },
  {
    title: 'Synergistic interactions of CMC with galactomannans: a colloidal study',
    journal: 'LWT – Food Science', if: '6.05', status: 'Drafting',
    submitted: '—', color: '#06b6d4'
  },
  {
    title: 'CMC in gluten-free bread: texture optimization and shelf-life',
    journal: 'Journal of Cereal Science', if: '3.62', status: 'Accepted',
    submitted: 'Jan 28, 2025', color: '#10b981'
  },
]

const targetJournals = [
  { name: 'Food Hydrocolloids', if: '4.78', quartile: 'Q1', scope: 'Rheology, gels, emulsions' },
  { name: 'Carbohydrate Polymers', if: '10.72', quartile: 'Q1', scope: 'Polysaccharide chemistry' },
  { name: 'LWT – Food Science & Tech.', if: '6.05', quartile: 'Q1', scope: 'Food formulation' },
  { name: 'Journal of Cereal Science', if: '3.62', quartile: 'Q2', scope: 'Cereal applications' },
  { name: 'Food Research International', if: '7.42', quartile: 'Q1', scope: 'Broad food science' },
]

const writingData = [
  { month: 'Jan', words: 3200, sessions: 14 },
  { month: 'Feb', words: 4100, sessions: 16 },
  { month: 'Mar', words: 2800, sessions: 11 },
  { month: 'Apr', words: 5600, sessions: 20 },
  { month: 'May', words: 4200, sessions: 17 },
  { month: 'Jun', words: 5800, sessions: 22 },
]

const deadlines = [
  { event: 'Chapter 3 Draft to Supervisor', date: 'Jun 15, 2025', days: 15, type: 'chapter', color: '#06b6d4' },
  { event: 'Food Hydrocolloids Revision Due', date: 'Jun 25, 2025', days: 25, type: 'paper', color: '#8b5cf6' },
  { event: 'LWT Submission Target', date: 'Jul 31, 2025', days: 61, type: 'paper', color: '#8b5cf6' },
  { event: 'Chapter 4 Complete', date: 'Aug 20, 2025', days: 81, type: 'chapter', color: '#06b6d4' },
  { event: 'Progress Review – Supervisor', date: 'Sep 01, 2025', days: 93, type: 'meeting', color: '#f59e0b' },
  { event: 'Full Thesis Draft', date: 'Oct 31, 2025', days: 153, type: 'milestone', color: '#10b981' },
  { event: 'PhD Submission', date: 'Dec 15, 2025', days: 198, type: 'milestone', color: '#10b981' },
]

// Generate heatmap data — last 12 weeks
function generateHeatmap() {
  const cells: { day: number; week: number; intensity: number }[] = []
  const today = new Date(2025, 4, 31) // May 31 2025
  for (let w = 11; w >= 0; w--) {
    for (let d = 0; d < 7; d++) {
      const date = new Date(today)
      date.setDate(today.getDate() - w * 7 - (6 - d))
      const dayOfWeek = date.getDay()
      const rand = Math.random()
      // Weekdays more likely to have writing
      const intensity = dayOfWeek === 0 || dayOfWeek === 6
        ? rand > 0.7 ? Math.floor(rand * 4) : 0
        : rand > 0.35 ? Math.floor(rand * 5) : 0
      cells.push({ week: 11 - w, day: d, intensity })
    }
  }
  return cells
}
const heatmapCells = generateHeatmap()

// ─── Sub-components ───────────────────────────────────────────────────────────
function CircleProgress({ pct, size = 56, color = '#06b6d4' }: { pct: number; size?: number; color?: string }) {
  const r = (size - 8) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (pct / 100) * circ
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', flexShrink: 0 }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={4} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth={4}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
      />
    </svg>
  )
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { cls: string; label: string }> = {
    'Complete': { cls: 'badge-active', label: '✓ Complete' },
    'Drafting': { cls: 'badge-info', label: '✍ Drafting' },
    'Not Started': { cls: 'badge-inactive', label: '○ Not Started' },
    'Under Review': { cls: 'badge-violet', label: '⏳ Under Review' },
    'Accepted': { cls: 'badge-active', label: '✓ Accepted' },
    'Published': { cls: 'badge-active', label: '✦ Published' },
    'Submitted': { cls: 'badge-pending', label: '↑ Submitted' },
  }
  const m = map[status] || { cls: 'badge-inactive', label: status }
  return <span className={`status-badge ${m.cls}`}>{m.label}</span>
}

const heatColors = ['rgba(255,255,255,0.04)', 'rgba(6,182,212,0.2)', 'rgba(6,182,212,0.4)', 'rgba(6,182,212,0.65)', 'rgba(6,182,212,0.9)']

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PhDPage() {
  const totalWords = chapters.reduce((a, c) => a + c.current, 0)
  const totalTarget = chapters.reduce((a, c) => a + c.target, 0)
  const overallPct = Math.round((totalWords / totalTarget) * 100)

  return (
    <div className="space-y-8 animate-fade-in">

      {/* ── Page Header ──────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text-brand mb-1">PhD & Publication Workspace</h1>
          <p style={{ color: '#64748b', fontSize: 14 }}>Thesis progress · Publication pipeline · Research calendar</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="status-badge badge-info" style={{ fontSize: 12 }}>
            <Flame size={11} /> Active Research
          </div>
          <div style={{
            background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
            borderRadius: 8, padding: '6px 14px', fontSize: 12, color: '#10b981'
          }}>
            Est. Completion: Dec 2025
          </div>
        </div>
      </div>

      {/* ── Hero Progress Card ────────────────────────────────────────────── */}
      <div className="glass-card p-8" style={{
        background: 'linear-gradient(135deg, rgba(6,182,212,0.06) 0%, rgba(139,92,246,0.06) 50%, rgba(13,20,33,0.95) 100%)',
        border: '1px solid rgba(6,182,212,0.15)'
      }}>
        <div className="flex items-center gap-10 flex-wrap">
          {/* Big ring */}
          <div className="relative flex-shrink-0">
            <svg width={160} height={160} style={{ transform: 'rotate(-90deg)' }}>
              <circle cx={80} cy={80} r={68} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={10} />
              <circle cx={80} cy={80} r={68} fill="none"
                stroke="url(#thesisGrad)" strokeWidth={10}
                strokeDasharray={2 * Math.PI * 68}
                strokeDashoffset={2 * Math.PI * 68 * (1 - 0.45)}
                strokeLinecap="round" />
              <defs>
                <linearGradient id="thesisGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </svg>
            <div style={{
              position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center'
            }}>
              <span style={{ fontSize: 32, fontWeight: 800, color: '#f1f5f9' }}>45%</span>
              <span style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>Complete</span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex-1 min-w-0">
            <h2 style={{ fontSize: 22, fontWeight: 700, color: '#f1f5f9', marginBottom: 4 }}>
              PhD Thesis — Hydrocolloid Science & Applications
            </h2>
            <p style={{ color: '#64748b', fontSize: 13, marginBottom: 24 }}>
              ICAR / VIT · Dr. [Supervisor] · Food Science & Technology
            </p>
            <div className="grid grid-cols-2 gap-6" style={{ maxWidth: 520 }}>
              {[
                { label: 'Total Words Written', value: `${(totalWords / 1000).toFixed(1)}k`, sub: `of ${(totalTarget / 1000).toFixed(0)}k target`, color: '#06b6d4' },
                { label: 'Chapters Complete', value: '1 / 6', sub: '4 in progress', color: '#8b5cf6' },
                { label: 'Papers Published', value: '1', sub: '2 in pipeline', color: '#10b981' },
                { label: 'Est. Completion', value: 'Dec 2025', sub: '~198 days away', color: '#f59e0b' },
              ].map(s => (
                <div key={s.label}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: '#f1f5f9', fontWeight: 600 }}>{s.label}</div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Chapter mini-bars */}
          <div style={{ minWidth: 180 }}>
            <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Chapter Progress</div>
            {chapters.map(ch => (
              <div key={ch.num} style={{ marginBottom: 8 }}>
                <div className="flex items-center justify-between" style={{ marginBottom: 4 }}>
                  <span style={{ fontSize: 11, color: '#94a3b8' }}>Ch.{ch.num}</span>
                  <span style={{ fontSize: 11, color: ch.pct === 100 ? '#10b981' : ch.pct > 50 ? '#06b6d4' : '#64748b', fontWeight: 600 }}>{ch.pct}%</span>
                </div>
                <div className="progress-bar" style={{ height: 4 }}>
                  <div className="progress-bar-fill" style={{
                    width: `${ch.pct}%`,
                    background: ch.pct === 100 ? '#10b981' : ch.pct > 50 ? '#06b6d4' : '#8b5cf6'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Chapter Tracker ───────────────────────────────────────────────── */}
      <div>
        <div className="flex items-center gap-3 mb-5">
          <div className="module-icon" style={{ background: 'rgba(6,182,212,0.12)' }}>
            <BookOpen size={18} color="#06b6d4" />
          </div>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#f1f5f9' }}>Chapter Tracker</h2>
            <p style={{ fontSize: 12, color: '#64748b' }}>Detailed progress by chapter with word counts</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(460px, 1fr))' }}>
          {chapters.map(ch => {
            const pctColor = ch.pct === 100 ? '#10b981' : ch.pct >= 60 ? '#06b6d4' : ch.pct >= 20 ? '#f59e0b' : '#64748b'
            return (
              <div key={ch.num} className="glass-card p-5" style={{
                borderLeft: `3px solid ${pctColor}`,
                borderRadius: '0 12px 12px 0'
              }}>
                <div className="flex items-start gap-4">
                  <div style={{
                    width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                    background: `${pctColor}18`,
                    border: `1px solid ${pctColor}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 15, fontWeight: 800, color: pctColor
                  }}>
                    {ch.num}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9', lineHeight: 1.3 }}>{ch.title}</span>
                      <StatusBadge status={ch.status} />
                    </div>

                    {/* Word count progress */}
                    <div className="flex items-center justify-between mb-1">
                      <span style={{ fontSize: 11, color: '#64748b' }}>Word Count</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: '#94a3b8' }}>
                        {ch.current.toLocaleString()} / {ch.target.toLocaleString()} words
                      </span>
                    </div>
                    <div className="progress-bar mb-3" style={{ height: 5 }}>
                      <div className="progress-bar-fill" style={{ width: `${Math.min(ch.pct, 100)}%`, background: pctColor }} />
                    </div>

                    {/* Notes */}
                    <div className="flex items-start gap-2">
                      <AlignLeft size={11} color="#64748b" style={{ marginTop: 2, flexShrink: 0 }} />
                      <span style={{ fontSize: 11.5, color: '#64748b', fontStyle: 'italic' }}>{ch.notes}</span>
                    </div>
                  </div>

                  {/* Circle */}
                  <div className="relative flex-shrink-0" style={{ width: 52 }}>
                    <CircleProgress pct={ch.pct} size={52} color={pctColor} />
                    <div style={{
                      position: 'absolute', inset: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 10, fontWeight: 700, color: pctColor
                    }}>
                      {ch.pct}%
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Publication Pipeline ──────────────────────────────────────────── */}
      <div>
        <div className="flex items-center gap-3 mb-5">
          <div className="module-icon" style={{ background: 'rgba(139,92,246,0.12)' }}>
            <FileText size={18} color="#8b5cf6" />
          </div>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#f1f5f9' }}>Publication Pipeline</h2>
            <p style={{ fontSize: 12, color: '#64748b' }}>Kanban view of paper submissions</p>
          </div>
        </div>

        <div className="flex gap-4" style={{ overflowX: 'auto', paddingBottom: 8 }}>
          {['Drafting', 'Submitted', 'Under Review', 'Accepted', 'Published'].map(lane => {
            const papers = publications.filter(p => p.status === lane)
            const laneColor: Record<string, string> = {
              'Drafting': '#64748b', 'Submitted': '#f59e0b', 'Under Review': '#8b5cf6',
              'Accepted': '#10b981', 'Published': '#06b6d4'
            }
            return (
              <div key={lane} className="kanban-column" style={{ minWidth: 240 }}>
                <div className="flex items-center justify-between mb-3">
                  <span style={{ fontSize: 12, fontWeight: 700, color: laneColor[lane], textTransform: 'uppercase', letterSpacing: '0.06em' }}>{lane}</span>
                  <span style={{
                    background: `${laneColor[lane]}18`, border: `1px solid ${laneColor[lane]}30`,
                    borderRadius: 100, padding: '1px 8px', fontSize: 10, fontWeight: 700, color: laneColor[lane]
                  }}>
                    {papers.length}
                  </span>
                </div>
                {papers.length === 0 ? (
                  <div style={{
                    border: '1px dashed rgba(255,255,255,0.08)', borderRadius: 8,
                    padding: '20px', textAlign: 'center', color: '#334155', fontSize: 12
                  }}>
                    Empty
                  </div>
                ) : papers.map(p => (
                  <div key={p.title} className="kanban-card">
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: '#f1f5f9', lineHeight: 1.4, marginBottom: 8 }}>
                      {p.title}
                    </div>
                    <div style={{ fontSize: 11, color: '#06b6d4', fontWeight: 600, marginBottom: 4 }}>{p.journal}</div>
                    <div className="flex items-center justify-between">
                      <span style={{
                        fontSize: 10, background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)',
                        borderRadius: 100, padding: '2px 8px', color: '#06b6d4', fontWeight: 600
                      }}>
                        IF {p.if}
                      </span>
                      <span style={{ fontSize: 10, color: '#475569' }}>{p.submitted}</span>
                    </div>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Writing Stats + Heatmap ───────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-6">
        {/* Heatmap */}
        <div className="glass-card p-6 col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', marginBottom: 2 }}>Writing Activity — Last 12 Weeks</h3>
              <p style={{ fontSize: 12, color: '#64748b' }}>Daily writing session heatmap</p>
            </div>
            <div className="flex items-center gap-2" style={{ fontSize: 11, color: '#64748b' }}>
              <span>Less</span>
              {heatColors.map((c, i) => (
                <div key={i} style={{ width: 11, height: 11, borderRadius: 2, background: c, border: '1px solid rgba(255,255,255,0.05)' }} />
              ))}
              <span>More</span>
            </div>
          </div>

          {/* Day labels */}
          <div className="flex gap-1 mb-1" style={{ marginLeft: 36 }}>
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={i} style={{ width: 13, fontSize: 9, color: '#334155', textAlign: 'center' }}>{d}</div>
            ))}
          </div>

          <div className="flex gap-1">
            {/* Week labels */}
            <div className="flex flex-col gap-1">
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} style={{ height: 13, width: 32, fontSize: 9, color: '#334155', display: 'flex', alignItems: 'center' }}>
                  {i % 3 === 0 ? `Wk${i + 1}` : ''}
                </div>
              ))}
            </div>

            {/* Cells */}
            <div>
              {Array.from({ length: 12 }, (_, wk) => (
                <div key={wk} className="flex gap-1" style={{ marginBottom: 4 }}>
                  {Array.from({ length: 7 }, (_, day) => {
                    const cell = heatmapCells.find(c => c.week === wk && c.day === day)
                    const intensity = cell?.intensity ?? 0
                    return (
                      <div
                        key={day}
                        style={{
                          width: 13, height: 13, borderRadius: 2,
                          background: heatColors[intensity],
                          border: '1px solid rgba(255,255,255,0.04)',
                          cursor: 'default'
                        }}
                        title={`${intensity * 800} words`}
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Monthly bar */}
          <div className="mt-6" style={{ height: 120 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={writingData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#0d1421', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: '#f1f5f9' }}
                  itemStyle={{ color: '#94a3b8' }}
                />
                <Bar dataKey="words" name="Words Written" fill="#06b6d4" radius={[3, 3, 0, 0]} opacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Writing stats */}
        <div className="flex flex-col gap-4">
          {[
            { label: 'Total Words Written', value: '25,700', sub: 'across all chapters', color: '#06b6d4', icon: <Edit3 size={16} color="#06b6d4" /> },
            { label: 'Avg Daily Words', value: '320', sub: 'last 30 days', color: '#8b5cf6', icon: <TrendingUp size={16} color="#8b5cf6" /> },
            { label: 'Sessions This Week', value: '4', sub: '2.4h avg per session', color: '#10b981', icon: <Zap size={16} color="#10b981" /> },
            { label: 'Writing Streak', value: '12 days', sub: 'Personal best: 18', color: '#f59e0b', icon: <Flame size={16} color="#f59e0b" /> },
          ].map(s => (
            <div key={s.label} className="kpi-card flex items-center gap-4">
              <div style={{
                width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                background: `${s.color}15`, border: `1px solid ${s.color}25`,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {s.icon}
              </div>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#f1f5f9' }}>{s.label}</div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{s.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Target Journals + Research Calendar ──────────────────────────── */}
      <div className="grid grid-cols-2 gap-6">
        {/* Target Journals */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <Globe size={18} color="#06b6d4" />
            <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>Target Journals</h3>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Journal</th>
                <th>IF</th>
                <th>Q</th>
                <th>Scope</th>
              </tr>
            </thead>
            <tbody>
              {targetJournals.map(j => (
                <tr key={j.name}>
                  <td style={{ fontWeight: 600, color: '#f1f5f9', fontSize: 12.5 }}>{j.name}</td>
                  <td>
                    <span style={{
                      background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.2)',
                      borderRadius: 100, padding: '2px 8px', fontSize: 11, color: '#06b6d4', fontWeight: 700
                    }}>{j.if}</span>
                  </td>
                  <td>
                    <span style={{
                      background: j.quartile === 'Q1' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)',
                      border: `1px solid ${j.quartile === 'Q1' ? 'rgba(16,185,129,0.25)' : 'rgba(245,158,11,0.25)'}`,
                      borderRadius: 100, padding: '2px 8px', fontSize: 11,
                      color: j.quartile === 'Q1' ? '#10b981' : '#f59e0b', fontWeight: 700
                    }}>{j.quartile}</span>
                  </td>
                  <td style={{ fontSize: 11, color: '#64748b' }}>{j.scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Research Calendar */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <Calendar size={18} color="#8b5cf6" />
            <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>Research Calendar</h3>
          </div>
          <div className="space-y-3">
            {deadlines.map((d, i) => {
              const typeIcon = d.type === 'chapter' ? <BookOpen size={12} /> :
                d.type === 'paper' ? <FileText size={12} /> :
                d.type === 'meeting' ? <Clock size={12} /> :
                <Star size={12} />
              return (
                <div key={i} className="flex items-center gap-3" style={{
                  padding: '10px 12px',
                  background: 'rgba(255,255,255,0.02)',
                  border: `1px solid rgba(255,255,255,0.05)`,
                  borderLeft: `3px solid ${d.color}`,
                  borderRadius: '0 8px 8px 0'
                }}>
                  <div style={{ color: d.color }}>{typeIcon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: '#f1f5f9' }}>{d.event}</div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>{d.date}</div>
                  </div>
                  <div style={{
                    background: `${d.color}15`, border: `1px solid ${d.color}25`,
                    borderRadius: 100, padding: '2px 10px', fontSize: 11, fontWeight: 700, color: d.color
                  }}>
                    {d.days}d
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

    </div>
  )
}
