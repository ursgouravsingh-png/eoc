'use client'

import { useState } from 'react'
import {
  TrendingUp, DollarSign, Target, Clock, Award, LayoutGrid, List,
  Building2, Calendar, ChevronRight, BarChart3, Filter, Plus,
  ArrowUpRight, ArrowDownRight, Trophy, XCircle, CheckCircle2
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'

// ── Mock Data ─────────────────────────────────────────────────────────────────

const kpis = [
  { label: 'Total Pipeline', value: '₹8.85L', sub: 'Active deals', icon: TrendingUp, color: '#06b6d4', delta: '+12%' },
  { label: 'Won YTD', value: '₹3.2Cr', sub: 'FY 2025–26', icon: Trophy, color: '#10b981', delta: '+28%' },
  { label: 'Win Rate', value: '68%', sub: 'Last 12 months', icon: Target, color: '#8b5cf6', delta: '+5pp' },
  { label: 'Avg Deal Size', value: '₹14.7L', sub: 'Per closed deal', icon: DollarSign, color: '#f59e0b', delta: '+8%' },
  { label: 'Sales Cycle', value: '42 days', sub: 'Avg to close', icon: Clock, color: '#f43f5e', delta: '-3d' },
]

type Deal = {
  id: string
  title: string
  customer: string
  value: string
  valueNum: number
  probability: number | null
  closeDate: string | null
  products: string[]
  stage: string
  won?: boolean
  lost?: boolean
}

const deals: Deal[] = [
  { id: 'd1', title: 'Xanthan Gum Supply', customer: 'Hindustan Foods Ltd', value: '₹18L', valueNum: 18, probability: 75, closeDate: 'Jun 30', products: ['Xanthan Gum'], stage: 'Negotiation' },
  { id: 'd2', title: 'CMC Bulk Order', customer: 'GoodFood Industries', value: '₹25L', valueNum: 25, probability: 60, closeDate: 'Jul 15', products: ['CMC'], stage: 'Proposal' },
  { id: 'd3', title: 'Guar Gum Contract', customer: 'NutriBlend Pvt Ltd', value: '₹6.5L', valueNum: 6.5, probability: 40, closeDate: 'Aug 1', products: ['Guar Gum'], stage: 'Qualification' },
  { id: 'd4', title: 'Carrageenan Supply Agreement', customer: 'Punjab Dairy Corp', value: '₹32L', valueNum: 32, probability: null, closeDate: null, products: ['Carrageenan'], stage: 'Closed Won', won: true },
  { id: 'd5', title: 'Hydrocolloid Blend', customer: 'Kerala Spice Board', value: '₹4.8L', valueNum: 4.8, probability: 20, closeDate: 'Sep 30', products: ['Custom Blend'], stage: 'Prospecting' },
  { id: 'd6', title: 'Pectin Supply', customer: 'Fresh Bakes Co', value: '₹2.2L', valueNum: 2.2, probability: 35, closeDate: 'Jul 20', products: ['Pectin'], stage: 'Qualification' },
]

const stages = [
  { name: 'Prospecting', color: '#64748b', bgColor: 'rgba(100,116,139,0.08)', borderColor: 'rgba(100,116,139,0.2)' },
  { name: 'Qualification', color: '#06b6d4', bgColor: 'rgba(6,182,212,0.06)', borderColor: 'rgba(6,182,212,0.15)' },
  { name: 'Proposal', color: '#8b5cf6', bgColor: 'rgba(139,92,246,0.06)', borderColor: 'rgba(139,92,246,0.15)' },
  { name: 'Negotiation', color: '#f59e0b', bgColor: 'rgba(245,158,11,0.06)', borderColor: 'rgba(245,158,11,0.15)' },
  { name: 'Closed Won', color: '#10b981', bgColor: 'rgba(16,185,129,0.06)', borderColor: 'rgba(16,185,129,0.2)' },
  { name: 'Closed Lost', color: '#f43f5e', bgColor: 'rgba(244,63,94,0.06)', borderColor: 'rgba(244,63,94,0.15)' },
]

const forecastData = [
  { month: 'Jun', expected: 42, conservative: 28 },
  { month: 'Jul', expected: 58, conservative: 38 },
  { month: 'Aug', expected: 35, conservative: 22 },
  { month: 'Sep', expected: 67, conservative: 45 },
  { month: 'Oct', expected: 82, conservative: 55 },
  { month: 'Nov', expected: 95, conservative: 62 },
]

const winLossData = [
  { reason: 'Price', won: 8, lost: 5 },
  { reason: 'Quality', won: 12, lost: 2 },
  { reason: 'Delivery', won: 6, lost: 4 },
  { reason: 'Relationship', won: 10, lost: 1 },
  { reason: 'Specs', won: 5, lost: 3 },
]

const topCustomers = [
  { name: 'Punjab Dairy Corp', value: 32, color: '#10b981' },
  { name: 'Hindustan Foods Ltd', value: 18, color: '#06b6d4' },
  { name: 'GoodFood Industries', value: 25, color: '#8b5cf6' },
  { name: 'NutriBlend Pvt Ltd', value: 6.5, color: '#f59e0b' },
  { name: 'Fresh Bakes Co', value: 2.2, color: '#f43f5e' },
].sort((a, b) => b.value - a.value)

// ── Sub-components ────────────────────────────────────────────────────────────

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#0d1421', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '10px 14px' }}>
        <p style={{ color: '#64748b', fontSize: 12, marginBottom: 6 }}>{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color, fontSize: 13, fontWeight: 600 }}>
            {p.name}: ₹{p.value}L
          </p>
        ))}
      </div>
    )
  }
  return null
}

const WinLossTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#0d1421', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '10px 14px' }}>
        <p style={{ color: '#64748b', fontSize: 12, marginBottom: 6 }}>{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color, fontSize: 13, fontWeight: 600 }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

function DealCard({ deal }: { deal: Deal }) {
  const probColor =
    deal.won ? '#10b981' :
    (deal.probability ?? 0) >= 70 ? '#10b981' :
    (deal.probability ?? 0) >= 40 ? '#f59e0b' : '#f43f5e'

  return (
    <div className="kanban-card" style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <p style={{ color: '#f1f5f9', fontSize: 13, fontWeight: 600, lineHeight: 1.3, flex: 1, marginRight: 8 }}>{deal.title}</p>
        {deal.won ? (
          <span className="status-badge badge-active" style={{ fontSize: 10, whiteSpace: 'nowrap' }}>WON</span>
        ) : deal.lost ? (
          <span className="status-badge badge-danger" style={{ fontSize: 10, whiteSpace: 'nowrap' }}>LOST</span>
        ) : (
          <span style={{ background: `${probColor}22`, color: probColor, border: `1px solid ${probColor}44`, borderRadius: 100, padding: '2px 8px', fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap' }}>
            {deal.probability}%
          </span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
        <Building2 size={12} color="#64748b" />
        <span style={{ color: '#64748b', fontSize: 12 }}>{deal.customer}</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ color: '#06b6d4', fontSize: 15, fontWeight: 700 }}>{deal.value}</span>
        {deal.closeDate && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Calendar size={11} color="#475569" />
            <span style={{ color: '#475569', fontSize: 11 }}>{deal.closeDate}</span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {deal.products.map(p => (
          <span key={p} style={{ background: 'rgba(139,92,246,0.12)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 4, padding: '2px 7px', fontSize: 10, fontWeight: 600 }}>
            {p}
          </span>
        ))}
      </div>
    </div>
  )
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function SalesPage() {
  const [view, setView] = useState<'kanban' | 'table'>('kanban')

  return (
    <div style={{ color: '#f1f5f9' }} className="animate-fade-in">

      {/* ── Header ── */}
      <div className="module-header" style={{ marginBottom: 28 }}>
        <div className="module-icon" style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.2), rgba(6,182,212,0.05))', border: '1px solid rgba(6,182,212,0.3)' }}>
          <TrendingUp size={20} color="#06b6d4" />
        </div>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }} className="gradient-text-cyan">
            Sales Pipeline
          </h1>
          <p style={{ color: '#64748b', fontSize: 13, margin: 0 }}>Business Development & Revenue Tracking</p>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.3)', color: '#06b6d4', borderRadius: 8, padding: '8px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
            <Filter size={14} /> Filter
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'linear-gradient(135deg, #06b6d4, #0891b2)', color: '#0a0f1e', borderRadius: 8, padding: '8px 16px', fontSize: 13, fontWeight: 700, cursor: 'pointer', border: 'none' }}>
            <Plus size={14} /> Add Deal
          </button>
        </div>
      </div>

      {/* ── KPI Row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 14, marginBottom: 28 }}>
        {kpis.map(k => (
          <div key={k.label} className="kpi-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: `${k.color}18`, border: `1px solid ${k.color}33`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <k.icon size={16} color={k.color} />
              </div>
              <span style={{ background: k.delta.startsWith('+') || k.delta.startsWith('-3') ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)', color: k.delta.startsWith('+') || k.delta.startsWith('-3') ? '#10b981' : '#f43f5e', border: `1px solid ${k.delta.startsWith('+') || k.delta.startsWith('-3') ? 'rgba(16,185,129,0.2)' : 'rgba(244,63,94,0.2)'}`, borderRadius: 100, padding: '2px 8px', fontSize: 11, fontWeight: 700 }}>
                {k.delta}
              </span>
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: k.color, marginBottom: 4, letterSpacing: '-0.5px' }}>{k.value}</div>
            <div style={{ fontSize: 12, color: '#f1f5f9', fontWeight: 600, marginBottom: 2 }}>{k.label}</div>
            <div style={{ fontSize: 11, color: '#64748b' }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* ── View Toggle + Kanban/Table ── */}
      <div className="glass-card" style={{ marginBottom: 24, padding: 0, overflow: 'hidden' }}>
        {/* Toggle Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <h2 style={{ fontSize: 15, fontWeight: 700, margin: 0, color: '#f1f5f9' }}>Deal Pipeline</h2>
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: 3, gap: 2 }}>
            {(['kanban', 'table'] as const).map(v => (
              <button key={v} onClick={() => setView(v)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 12px', borderRadius: 6, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600, background: view === v ? 'rgba(6,182,212,0.15)' : 'transparent', color: view === v ? '#06b6d4' : '#64748b', transition: 'all 0.2s' }}>
                {v === 'kanban' ? <LayoutGrid size={13} /> : <List size={13} />}
                {v === 'kanban' ? 'Kanban' : 'Table'}
              </button>
            ))}
          </div>
        </div>

        {/* Kanban View */}
        {view === 'kanban' && (
          <div style={{ display: 'flex', gap: 14, padding: '16px', overflowX: 'auto', minHeight: 380 }}>
            {stages.map(stage => {
              const stageDeals = deals.filter(d => d.stage === stage.name)
              const stageValue = stageDeals.reduce((sum, d) => sum + d.valueNum, 0)
              return (
                <div key={stage.name} className="kanban-column" style={{ background: stage.bgColor, borderColor: stage.borderColor, minWidth: 230 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <div>
                      <p style={{ color: stage.color, fontSize: 12, fontWeight: 700, margin: 0, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{stage.name}</p>
                      <p style={{ color: '#64748b', fontSize: 11, margin: '2px 0 0' }}>
                        {stageDeals.length} deal{stageDeals.length !== 1 ? 's' : ''}{stageValue > 0 ? ` · ₹${stageValue}L` : ''}
                      </p>
                    </div>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: `${stage.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: stage.color }}>
                      {stageDeals.length}
                    </div>
                  </div>
                  {stageDeals.length === 0 ? (
                    <div style={{ border: '1px dashed rgba(255,255,255,0.06)', borderRadius: 8, padding: '20px 0', textAlign: 'center', color: '#475569', fontSize: 12 }}>
                      No deals
                    </div>
                  ) : (
                    stageDeals.map(deal => <DealCard key={deal.id} deal={deal} />)
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* Table View */}
        {view === 'table' && (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Deal Title</th>
                  <th>Customer</th>
                  <th>Stage</th>
                  <th>Value</th>
                  <th>Probability</th>
                  <th>Close Date</th>
                  <th>Products</th>
                </tr>
              </thead>
              <tbody>
                {deals.map(deal => {
                  const stageInfo = stages.find(s => s.name === deal.stage)
                  return (
                    <tr key={deal.id}>
                      <td style={{ color: '#f1f5f9', fontWeight: 600 }}>{deal.title}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Building2 size={13} color="#64748b" />
                          {deal.customer}
                        </div>
                      </td>
                      <td>
                        <span style={{ background: `${stageInfo?.color}18`, color: stageInfo?.color, border: `1px solid ${stageInfo?.color}33`, borderRadius: 100, padding: '3px 10px', fontSize: 11, fontWeight: 600 }}>
                          {deal.stage}
                        </span>
                      </td>
                      <td style={{ color: '#06b6d4', fontWeight: 700 }}>{deal.value}</td>
                      <td>
                        {deal.probability !== null ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div className="progress-bar" style={{ width: 60 }}>
                              <div className="progress-bar-fill" style={{ width: `${deal.probability}%`, background: deal.probability >= 70 ? '#10b981' : deal.probability >= 40 ? '#f59e0b' : '#f43f5e' }} />
                            </div>
                            <span style={{ fontSize: 12, color: '#94a3b8' }}>{deal.probability}%</span>
                          </div>
                        ) : deal.won ? (
                          <span className="status-badge badge-active"><CheckCircle2 size={11} /> Won</span>
                        ) : (
                          <span className="status-badge badge-danger"><XCircle size={11} /> Lost</span>
                        )}
                      </td>
                      <td>{deal.closeDate ?? '—'}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                          {deal.products.map(p => (
                            <span key={p} style={{ background: 'rgba(139,92,246,0.12)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 4, padding: '2px 7px', fontSize: 11, fontWeight: 600 }}>{p}</span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Bottom Charts ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>

        {/* Revenue Forecast */}
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div>
              <h3 style={{ fontSize: 14, fontWeight: 700, margin: 0, color: '#f1f5f9' }}>Revenue Forecast</h3>
              <p style={{ color: '#64748b', fontSize: 12, margin: '3px 0 0' }}>Next 6 months projection (₹L)</p>
            </div>
            <BarChart3 size={16} color="#64748b" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={forecastData}>
              <defs>
                <linearGradient id="gradExpected" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradConservative" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8', paddingTop: 8 }} />
              <Area type="monotone" dataKey="expected" name="Expected" stroke="#06b6d4" strokeWidth={2} fill="url(#gradExpected)" dot={{ fill: '#06b6d4', r: 3 }} />
              <Area type="monotone" dataKey="conservative" name="Conservative" stroke="#8b5cf6" strokeWidth={2} fill="url(#gradConservative)" dot={{ fill: '#8b5cf6', r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Win/Loss Analysis */}
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div>
              <h3 style={{ fontSize: 14, fontWeight: 700, margin: 0, color: '#f1f5f9' }}>Win / Loss Analysis</h3>
              <p style={{ color: '#64748b', fontSize: 12, margin: '3px 0 0' }}>Deal outcomes by decision factor</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={winLossData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="reason" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<WinLossTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#94a3b8', paddingTop: 8 }} />
              <Bar dataKey="won" name="Won" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="lost" name="Lost" fill="#f43f5e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Customers */}
      <div className="glass-card" style={{ padding: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 700, margin: 0, color: '#f1f5f9' }}>Top Customers by Revenue</h3>
            <p style={{ color: '#64748b', fontSize: 12, margin: '3px 0 0' }}>Deal value contribution (₹L)</p>
          </div>
          <Award size={16} color="#f59e0b" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {topCustomers.map((c, i) => {
            const maxVal = topCustomers[0].value
            const pct = (c.value / maxVal) * 100
            return (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ width: 18, fontSize: 12, fontWeight: 700, color: '#64748b', textAlign: 'right' }}>#{i + 1}</span>
                <span style={{ width: 180, fontSize: 13, color: '#cbd5e1', flexShrink: 0 }}>{c.name}</span>
                <div style={{ flex: 1, height: 8, background: 'rgba(255,255,255,0.05)', borderRadius: 100, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: `linear-gradient(90deg, ${c.color}, ${c.color}88)`, borderRadius: 100, transition: 'width 0.8s ease' }} />
                </div>
                <span style={{ width: 50, fontSize: 13, fontWeight: 700, color: c.color, textAlign: 'right' }}>₹{c.value}L</span>
              </div>
            )
          })}
        </div>
      </div>

    </div>
  )
}
