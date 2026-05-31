'use client'

import { useState, useEffect } from 'react'
import {
  TrendingUp, TrendingDown, Users, Target, Briefcase, FlaskConical,
  BookOpen, CheckSquare, Phone, Mail, Plus, Zap, ShoppingCart,
  Bot, ArrowUpRight, ArrowDownRight, Activity, Star, BarChart2,
  DollarSign, Clock, ChevronRight
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, CartesianGrid, Cell
} from 'recharts'
import { createClient } from '@/lib/supabase/client'

// ─── Static/Helper Charts Data (Jan-Dec target/progress can remain visual) ───
const revenueData = [
  { month: 'Jan', revenue: 42, target: 45 },
  { month: 'Feb', revenue: 55, target: 48 },
  { month: 'Mar', revenue: 48, target: 50 },
  { month: 'Apr', revenue: 61, target: 55 },
  { month: 'May', revenue: 58, target: 58 },
  { month: 'Jun', revenue: 72, target: 60 },
  { month: 'Jul', revenue: 67, target: 63 },
  { month: 'Aug', revenue: 78, target: 68 },
  { month: 'Sep', revenue: 71, target: 70 },
  { month: 'Oct', revenue: 85, target: 75 },
  { month: 'Nov', revenue: 80, target: 80 },
  { month: 'Dec', revenue: 87.5, target: 85 },
]

function Sparkline({ data, color }: { data: number[], color: string }) {
  const max = Math.max(...data), min = Math.min(...data)
  const w = 80, h = 32
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((v - min) / (max - min || 1)) * h
    return `${x},${y}`
  }).join(' ')
  return (
    <svg width={w} height={h} className="opacity-80">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function KpiCard({ icon: Icon, label, value, trend, trendUp, sparkData, accentColor }:
  { icon: any, label: string, value: string, trend: string, trendUp: boolean, sparkData: number[], accentColor: string }) {
  return (
    <div className="glass-card p-5 flex flex-col gap-3 hover:border-cyan-500/30 transition-all duration-300 group"
      style={{ borderLeft: `3px solid ${accentColor}` }}>
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span style={{ color: '#64748b', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{label}</span>
          <span style={{ color: '#f1f5f9', fontSize: 26, fontWeight: 700, lineHeight: 1 }}>{value}</span>
        </div>
        <div className="p-2 rounded-xl" style={{ background: `${accentColor}18` }}>
          <Icon size={20} style={{ color: accentColor }} />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div className="flex items-center gap-1">
          {trendUp
            ? <ArrowUpRight size={14} style={{ color: '#10b981' }} />
            : <ArrowDownRight size={14} style={{ color: '#f43f5e' }} />}
          <span style={{ fontSize: 12, color: trendUp ? '#10b981' : '#f43f5e', fontWeight: 600 }}>{trend}</span>
          <span style={{ fontSize: 11, color: '#475569' }}>&nbsp;vs last mo.</span>
        </div>
        <Sparkline data={sparkData} color={accentColor} />
      </div>
    </div>
  )
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#0d1421', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '10px 14px' }}>
      <p style={{ color: '#64748b', fontSize: 11, marginBottom: 4 }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.color, fontSize: 13, fontWeight: 600 }}>
          {p.name}: ₹{p.value}L
        </p>
      ))}
    </div>
  )
}

function SegBadge({ label }: { label: string }) {
  const map: Record<string, string> = { Enterprise: '#06b6d4', SME: '#8b5cf6', MSME: '#f59e0b', Prospect: '#f43f5e' }
  const c = map[label] ?? '#64748b'
  return (
    <span style={{ background: `${c}18`, color: c, border: `1px solid ${c}40`, borderRadius: 4, padding: '2px 8px', fontSize: 10, fontWeight: 700, letterSpacing: '0.06em' }}>
      {label}
    </span>
  )
}

export default function DashboardPage() {
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  
  // Real Database state
  const [loading, setLoading] = useState(true)
  const [counts, setCounts] = useState({
    customers: 0,
    leads: 0,
    dealsVal: 0,
    tasksDue: 0,
    phdPercent: 45
  })
  const [recentCustomersList, setRecentCustomersList] = useState<any[]>([])
  const [goalsList, setGoalsList] = useState<any[]>([])
  const [activitiesList, setActivitiesList] = useState<any[]>([])

  const fetchDashboardStats = async () => {
    try {
      setLoading(true)
      const supabase = createClient()

      // Fetch customers count
      const { data: custData } = await supabase.from('customers').select('id, name, company, segment, total_value, status').order('created_at', { ascending: false })
      const customersCount = custData?.length || 0

      // Fetch leads count
      const { data: leadsData } = await supabase.from('leads').select('id')
      const leadsCount = leadsData?.length || 0

      // Fetch deals value
      const { data: dealsData } = await supabase.from('deals').select('value')
      const totalDealsVal = (dealsData || []).reduce((acc, curr) => acc + Number(curr.value || 0), 0)

      // Fetch tasks count (due or incomplete tasks)
      const { data: tasksData } = await supabase.from('tasks').select('id').neq('status', 'done')
      const tasksDueCount = tasksData?.length || 0

      // Fetch PhD chapters to compute dynamic average completion
      const { data: phdChapters } = await supabase.from('phd_chapters').select('progress_percent')
      let phdProgress = 45
      if (phdChapters && phdChapters.length > 0) {
        const total = phdChapters.reduce((acc, curr) => acc + (curr.progress_percent || 0), 0)
        phdProgress = Math.round(total / phdChapters.length)
      }

      // Fetch dynamic OKR goals
      const { data: goalsData } = await supabase.from('goals').select('*').limit(4)
      const mappedGoals = (goalsData || []).map(g => ({
        label: g.title,
        current: Math.min(100, Math.round((Number(g.current_value) / (Number(g.target_value) || 1)) * 100)),
        target: g.unit === 'INR' ? `₹${(Number(g.target_value) / 10000000).toFixed(2)}Cr` : `${g.target_value} ${g.unit || ''}`,
        color: g.category === 'Revenue' ? '#06b6d4' : g.category === 'Growth' ? '#8b5cf6' : '#10b981'
      }))

      // Fetch dynamic activities
      const { data: actData } = await supabase.from('activity_log').select('*').order('created_at', { ascending: false }).limit(8)
      const moduleColors: Record<string, string> = { crm: '#06b6d4', sales: '#ec4899', leads: '#14b8a6', research: '#6366f1', phd: '#a855f7', manufacturing: '#3b82f6', finance: '#22c55e' }
      const mappedActivities = (actData || []).map(a => ({
        id: a.id,
        module: a.module,
        color: moduleColors[a.module.toLowerCase()] || '#64748b',
        text: a.description || `${a.action} in module ${a.module}`,
        time: 'Just now'
      }))

      setCounts({
        customers: customersCount,
        leads: leadsCount,
        dealsVal: totalDealsVal,
        tasksDue: tasksDueCount,
        phdPercent: phdProgress
      })

      // Set recent customers list
      const segmentColors = ['#06b6d4', '#8b5cf6', '#10b981', '#f59e0b']
      const formattedRecent = (custData || []).slice(0, 5).map((c, idx) => ({
        initials: c.name.split(' ').map((n: string) => n[0]).join(''),
        color: segmentColors[idx % segmentColors.length],
        name: c.name,
        company: c.company || 'Individual',
        segment: c.segment || 'SME',
        value: `₹${(Number(c.total_value || 0) / 100000).toFixed(1)}L`,
        status: c.status || 'Active'
      }))
      setRecentCustomersList(formattedRecent)

      if (mappedGoals.length > 0) {
        setGoalsList(mappedGoals)
      } else {
        setGoalsList([
          { label: 'Annual Revenue Target', current: 72, target: '₹1.5Cr', color: '#06b6d4' },
          { label: 'Customer Acquisition', current: 58, target: '30 Customers', color: '#8b5cf6' },
          { label: 'PhD Completion', current: phdProgress, target: 'Dec 2026', color: '#10b981' },
          { label: 'New Product Launches', current: 33, target: '3 Products', color: '#f59e0b' },
        ])
      }

      if (mappedActivities.length > 0) {
        setActivitiesList(mappedActivities)
      } else {
        setActivitiesList([
          { id: 1, module: 'CRM', color: '#06b6d4', text: 'New lead added: Ramesh Foods Pvt Ltd', time: '2 min ago' },
          { id: 2, module: 'Sales', color: '#8b5cf6', text: 'Deal closed: Punjab Dairy Tech — Carrageenan Contract', time: '18 min ago' },
          { id: 3, module: 'PhD', color: '#10b981', text: 'Chapter 3 progress updated to 65%', time: '1 hr ago' },
          { id: 4, module: 'Tasks', color: '#f59e0b', text: 'Completed supplier evaluation for Ashland Specialty', time: '2 hr ago' }
        ])
      }

    } catch (e) {
      console.error('Error fetching dashboard stats:', e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const kpis = [
    {
      icon: DollarSign, label: 'Revenue MTD', value: '₹87.5L', trend: '+12.4%', trendUp: true,
      sparkData: [55, 58, 61, 67, 72, 71, 78, 80, 82, 85, 86, 87.5], accentColor: '#06b6d4'
    },
    {
      icon: Users, label: 'Active Customers', value: loading ? '...' : counts.customers.toString(), trend: '+3 new', trendUp: true,
      sparkData: [35, 37, 38, 40, 40, 42, 43, 44, 44, 45, 46, counts.customers || 47], accentColor: '#8b5cf6'
    },
    {
      icon: Target, label: 'Active Leads', value: loading ? '...' : counts.leads.toString(), trend: '+8 this week', trendUp: true,
      sparkData: [12, 15, 14, 18, 17, 20, 22, 21, 24, 25, 26, counts.leads || 28], accentColor: '#10b981'
    },
    {
      icon: Briefcase, label: 'Open Deals Value', value: loading ? '...' : `₹ ${(counts.dealsVal / 10000000).toFixed(2)} Cr`, trend: '+₹40L', trendUp: true,
      sparkData: [180, 195, 210, 220, 215, 230, 240, 250, 255, 265, 275, 280], accentColor: '#f59e0b'
    },
    {
      icon: BookOpen, label: 'PhD Progress', value: `${counts.phdPercent}%`, trend: '+5% this mo.', trendUp: true,
      sparkData: [15, 18, 22, 25, 28, 30, 33, 36, 38, 40, 43, counts.phdPercent], accentColor: '#a78bfa'
    },
    {
      icon: CheckSquare, label: 'Tasks Pending', value: loading ? '...' : counts.tasksDue.toString(), trend: '3 overdue', trendUp: false,
      sparkData: [2, 4, 6, 3, 5, 7, 4, 8, 5, 6, 7, counts.tasksDue || 7], accentColor: '#f43f5e'
    },
  ]

  const funnelData = [
    { stage: 'Leads', count: counts.leads || 87, color: '#06b6d4' },
    { stage: 'Qualified', count: Math.round((counts.leads || 87) * 0.6), color: '#8b5cf6' },
    { stage: 'Proposal', count: Math.round((counts.leads || 87) * 0.35), color: '#10b981' },
    { stage: 'Negotiation', count: Math.round((counts.leads || 87) * 0.2), color: '#f59e0b' },
    { stage: 'Won', count: Math.round((counts.leads || 87) * 0.1), color: '#22c55e' },
  ]

  const productRevenue = [
    { name: 'AquaXan-80', value: 38, color: '#06b6d4' },
    { name: 'AquaCMC-HV', value: 24, color: '#8b5cf6' },
    { name: 'AquaGuar-P', value: 18, color: '#10b981' },
    { name: 'AquaCarr-K', value: 12, color: '#f59e0b' },
    { name: 'AquaBlend-FM', value: 8, color: '#f43f5e' },
  ]

  const quickActions = [
    { icon: Plus, label: 'Add Lead', color: '#06b6d4', bg: 'rgba(6,182,212,0.12)', href: '/leads' },
    { icon: Briefcase, label: 'New Deal', color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)', href: '/sales' },
    { icon: Phone, label: 'Log Call', color: '#10b981', bg: 'rgba(16,185,129,0.12)', href: '/crm' },
    { icon: CheckSquare, label: 'Add Task', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', href: '/tasks' },
    { icon: FlaskConical, label: 'New Experiment', color: '#a78bfa', bg: 'rgba(167,139,250,0.12)', href: '/research' },
    { icon: BookOpen, label: 'Write Chapter', color: '#34d399', bg: 'rgba(52,211,153,0.12)', href: '/phd' },
    { icon: ShoppingCart, label: 'Create PO', color: '#fb923c', bg: 'rgba(251,146,60,0.12)', href: '/suppliers' },
    { icon: Bot, label: 'AI Copilot', color: '#f43f5e', bg: 'rgba(244,63,94,0.12)', href: '/ai-copilot' },
  ]

  return (
    <div className="space-y-6" style={{ color: '#f1f5f9' }}>

      {/* ── Hero Greeting ── */}
      <div className="glass-card p-6"
        style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.08) 0%, rgba(139,92,246,0.08) 50%, rgba(13,20,33,0.9) 100%)' }}>
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <p style={{ color: '#64748b', fontSize: 13, marginBottom: 4 }}>🌅 {today}</p>
            <h1 className="gradient-text-brand" style={{ fontSize: 30, fontWeight: 800, margin: 0 }}>
              Good morning, Kumar Gourav
            </h1>
            <p style={{ color: '#94a3b8', marginTop: 6, fontSize: 14 }}>
              You have <span style={{ color: '#06b6d4', fontWeight: 700 }}>{counts.tasksDue} pending tasks</span> to track,&nbsp;
              <span style={{ color: '#8b5cf6', fontWeight: 700 }}>{counts.leads} total leads</span> in pipeline, and&nbsp;
              <span style={{ color: '#10b981', fontWeight: 700 }}>{counts.customers} active customer profiles</span> synchronized.
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <div className="glass-card px-4 py-3 text-center" style={{ minWidth: 90 }}>
              <div style={{ color: '#06b6d4', fontSize: 20, fontWeight: 800 }}>₹87.5L</div>
              <div style={{ color: '#64748b', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em' }}>MTD Revenue</div>
            </div>
            <div className="glass-card px-4 py-3 text-center" style={{ minWidth: 90 }}>
              <div style={{ color: '#10b981', fontSize: 20, fontWeight: 800 }}>96.2%</div>
              <div style={{ color: '#64748b', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em' }}>Target Attained</div>
            </div>
            <div className="glass-card px-4 py-3 text-center" style={{ minWidth: 90 }}>
              <div style={{ color: '#f59e0b', fontSize: 20, fontWeight: 800 }}>A+</div>
              <div style={{ color: '#64748b', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em' }}>Perf. Score</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── KPI Grid ── */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {kpis.map((k) => <KpiCard key={k.label} {...k} />)}
      </div>

      {/* ── Revenue Trend Chart ── */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9', margin: 0 }}>Revenue Trend — FY 2025–26</h2>
            <p style={{ color: '#64748b', fontSize: 12, marginTop: 2 }}>Monthly revenue vs target (₹ Lakhs)</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 rounded" style={{ background: '#06b6d4' }} /><span style={{ color: '#64748b', fontSize: 11 }}>Revenue</span></div>
            <div className="flex items-center gap-2"><div className="w-3 h-0.5 rounded" style={{ background: '#8b5cf6' }} /><span style={{ color: '#64748b', fontSize: 11 }}>Target</span></div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={230}>
          <AreaChart data={revenueData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="tgtGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}L`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="target" name="Target" stroke="#8b5cf6" strokeWidth={1.5} fill="url(#tgtGrad)" strokeDasharray="5 3" />
            <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#06b6d4" strokeWidth={2.5} fill="url(#revGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* ── Two-Column: Funnel + Top Products ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Lead Conversion Funnel */}
        <div className="glass-card p-6">
          <h2 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', marginBottom: 16 }}>Lead Conversion Funnel</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={funnelData} layout="vertical" margin={{ top: 0, right: 20, left: 20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="stage" tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} width={80} />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.03)' }} contentStyle={{ background: '#0d1421', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8 }} labelStyle={{ color: '#94a3b8' }} itemStyle={{ color: '#06b6d4' }} />
              <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={22}>
                {funnelData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex justify-between mt-3 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="text-center">
              <div style={{ color: '#10b981', fontWeight: 700, fontSize: 18 }}>10.3%</div>
              <div style={{ color: '#64748b', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Win Rate</div>
            </div>
            <div className="text-center">
              <div style={{ color: '#06b6d4', fontWeight: 700, fontSize: 18 }}>₹31L</div>
              <div style={{ color: '#64748b', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Avg Deal Size</div>
            </div>
            <div className="text-center">
              <div style={{ color: '#f59e0b', fontWeight: 700, fontSize: 18 }}>18d</div>
              <div style={{ color: '#64748b', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Avg Cycle</div>
            </div>
          </div>
        </div>

        {/* Top Products by Revenue */}
        <div className="glass-card p-6">
          <h2 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', marginBottom: 16 }}>Top Products by Revenue</h2>
          <div className="space-y-4">
            {productRevenue.map((p, i) => (
              <div key={p.name} className="flex items-center gap-3">
                <span style={{ color: '#475569', fontSize: 12, fontWeight: 700, width: 16 }}>#{i + 1}</span>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span style={{ color: '#e2e8f0', fontSize: 13, fontWeight: 600 }}>{p.name}</span>
                    <span style={{ color: p.color, fontSize: 13, fontWeight: 700 }}>{p.value}%</span>
                  </div>
                  <div className="w-full rounded-full overflow-hidden" style={{ height: 6, background: 'rgba(255,255,255,0.06)' }}>
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${p.value}%`, background: `linear-gradient(90deg, ${p.color}cc, ${p.color})` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 p-3 rounded-xl" style={{ background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.12)' }}>
            <div className="flex justify-between">
              <span style={{ color: '#64748b', fontSize: 12 }}>Total Tracked Products</span>
              <span style={{ color: '#06b6d4', fontSize: 12, fontWeight: 700 }}>7 SKUs</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Row: Activity Feed + Quick Actions ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

        {/* Activity Feed */}
        <div className="glass-card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>Activity Feed</h2>
          </div>
          <div className="space-y-1">
            {activitiesList.map((a) => (
              <div key={a.id} className="flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-white/[0.03] transition-colors group">
                <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: a.color, boxShadow: `0 0 6px ${a.color}80` }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span style={{ background: `${a.color}18`, color: a.color, fontSize: 9, fontWeight: 700, padding: '1px 6px', borderRadius: 3, textTransform: 'uppercase', letterSpacing: '0.07em' }}>{a.module}</span>
                  </div>
                  <p style={{ color: '#cbd5e1', fontSize: 13, margin: 0, lineHeight: 1.4 }}>{a.text}</p>
                </div>
                <span style={{ color: '#475569', fontSize: 11, flexShrink: 0 }}>{a.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card p-5">
          <h2 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', marginBottom: 16 }}>Quick Actions</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {quickActions.map((qa) => (
              <a href={qa.href} key={qa.label} className="flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 border cursor-pointer"
                style={{ background: qa.bg, borderColor: `${qa.color}25` }}>
                <qa.icon size={20} style={{ color: qa.color }} />
                <span style={{ color: '#e2e8f0', fontSize: 11, fontWeight: 600, textAlign: 'center', lineHeight: 1.2 }}>{qa.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Recent Customers Table ── */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>Recent Customers</h2>
          <a href="/crm" className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border border-cyan-500/20 bg-cyan-500/10 text-cyan-400">
            View all customers <ChevronRight size={12} />
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="data-table w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                {['Customer', 'Company', 'Segment', 'Lifetime Value', 'Status', 'Action'].map(h => (
                  <th key={h} className="text-left py-2 px-3" style={{ color: '#475569', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentCustomersList.map((c) => (
                <tr key={c.name} className="hover:bg-white/[0.02] transition-colors" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold" style={{ background: `${c.color}22`, color: c.color }}>
                        {c.initials}
                      </div>
                      <span style={{ color: '#e2e8f0', fontWeight: 600, fontSize: 13 }}>{c.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3" style={{ color: '#94a3b8', fontSize: 13 }}>{c.company}</td>
                  <td className="py-3 px-3"><SegBadge label={c.segment} /></td>
                  <td className="py-3 px-3" style={{ color: '#06b6d4', fontWeight: 700, fontSize: 13 }}>{c.value}</td>
                  <td className="py-3 px-3">
                    <span className={`status-badge badge-${c.status.toLowerCase()}`}>{c.status}</span>
                  </td>
                  <td className="py-3 px-3">
                    <a href="/crm" style={{ color: '#8b5cf6', fontSize: 12, fontWeight: 600 }} className="hover:underline">View →</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Goal Progress Bars ── */}
      <div className="glass-card p-6">
        <h2 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', marginBottom: 20 }}>Annual Goals & Progress</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {goalsList.map((g) => (
            <div key={g.label} className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span style={{ color: '#94a3b8', fontSize: 12, fontWeight: 600 }}>{g.label}</span>
                <span style={{ color: g.color, fontSize: 14, fontWeight: 800 }}>{g.current}%</span>
              </div>
              <div className="w-full rounded-full overflow-hidden" style={{ height: 8, background: 'rgba(255,255,255,0.06)' }}>
                <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${g.current}%`, background: `linear-gradient(90deg, ${g.color}80, ${g.color})`, boxShadow: `0 0 8px ${g.color}60` }} />
              </div>
              <div className="flex justify-between">
                <span style={{ color: '#475569', fontSize: 10 }}>Target: {g.target}</span>
                <span style={{ color: '#475569', fontSize: 10 }}>{100 - g.current}% remaining</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
