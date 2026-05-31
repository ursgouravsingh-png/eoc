'use client'

import {
  TrendingUp, TrendingDown, IndianRupee, Receipt, PieChart as PieIcon,
  BarChart2, ArrowUpRight, ArrowDownRight, FileText, Clock,
  CheckCircle, AlertTriangle, DollarSign, Layers, ShieldCheck
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Legend, PieChart, Pie, Cell,
  LineChart, Line
} from 'recharts'

// ─── Mock Data ────────────────────────────────────────────────────────────────
const monthlyData = [
  { month: 'Jun', revenue: 52, expenses: 9 },
  { month: 'Jul', revenue: 58, expenses: 10 },
  { month: 'Aug', revenue: 61, expenses: 11 },
  { month: 'Sep', revenue: 55, expenses: 9.5 },
  { month: 'Oct', revenue: 67, expenses: 11 },
  { month: 'Nov', revenue: 73, expenses: 12 },
  { month: 'Dec', revenue: 78, expenses: 13 },
  { month: 'Jan', revenue: 69, expenses: 11 },
  { month: 'Feb', revenue: 75, expenses: 12 },
  { month: 'Mar', revenue: 82, expenses: 13.5 },
  { month: 'Apr', revenue: 80, expenses: 13 },
  { month: 'May', revenue: 87.5, expenses: 13.5 },
]

const cashFlowData = [
  { month: 'Jan', actual: 58, projected: 58 },
  { month: 'Feb', actual: 63, projected: 64 },
  { month: 'Mar', actual: 69, projected: 70 },
  { month: 'Apr', actual: 67, projected: 72 },
  { month: 'May', actual: 74, projected: 76 },
  { month: 'Jun', actual: null, projected: 82 },
  { month: 'Jul', actual: null, projected: 90 },
  { month: 'Aug', actual: null, projected: 96 },
]

const productRevenue = [
  { product: 'AquaXan-80', revenue: 42 },
  { product: 'AquaGuar-P', revenue: 28 },
  { product: 'AquaCarr-K', revenue: 18 },
  { product: 'AquaCMC-HV', revenue: 9.5 },
  { product: 'AquaGel-SP', revenue: 6.2 },
  { product: 'Others', revenue: 3.8 },
]

const segmentData = [
  { name: 'Enterprise', value: 65 },
  { name: 'SME', value: 25 },
  { name: 'MSME', value: 10 },
]
const SEGMENT_COLORS = ['#06b6d4', '#8b5cf6', '#10b981']

const transactions = [
  { id: 'TXN-0041', date: 'May 30, 2025', desc: 'ITC Foods Ltd – Xanthan supply', category: 'Product Sale', amount: 840000, type: 'income', status: 'Settled' },
  { id: 'TXN-0040', date: 'May 28, 2025', desc: 'Raw material – Guar seed powder', category: 'Procurement', amount: -120000, type: 'expense', status: 'Settled' },
  { id: 'TXN-0039', date: 'May 26, 2025', desc: 'Britannia Industries – CMC HV', category: 'Product Sale', amount: 560000, type: 'income', status: 'Settled' },
  { id: 'TXN-0038', date: 'May 24, 2025', desc: 'Lab consumables – SISCO Research', category: 'R&D Expense', amount: -18000, type: 'expense', status: 'Settled' },
  { id: 'TXN-0037', date: 'May 22, 2025', desc: 'Nestlé India – Carrageenan blend', category: 'Product Sale', amount: 420000, type: 'income', status: 'Processing' },
  { id: 'TXN-0036', date: 'May 20, 2025', desc: 'Freight & logistics – BlueDart', category: 'Logistics', amount: -42000, type: 'expense', status: 'Settled' },
  { id: 'TXN-0035', date: 'May 18, 2025', desc: 'Parle Agro – AquaXan-80 order', category: 'Product Sale', amount: 315000, type: 'income', status: 'Settled' },
  { id: 'TXN-0034', date: 'May 16, 2025', desc: 'Certification – FSSAI renewal', category: 'Compliance', amount: -28000, type: 'expense', status: 'Settled' },
  { id: 'TXN-0033', date: 'May 14, 2025', desc: 'Marico Industries – Guar premium', category: 'Product Sale', amount: 280000, type: 'income', status: 'Pending' },
  { id: 'TXN-0032', date: 'May 12, 2025', desc: 'Office & admin expenses', category: 'Admin', amount: -15000, type: 'expense', status: 'Settled' },
]

// Reformat transactions to proper INR
const txnData = [
  { id: 'TXN-0041', date: 'May 30', desc: 'ITC Foods – Xanthan supply', category: 'Product Sale', amount: 840000, type: 'income', status: 'Settled' },
  { id: 'TXN-0040', date: 'May 28', desc: 'Raw material – Guar seed', category: 'Procurement', amount: -120000, type: 'expense', status: 'Settled' },
  { id: 'TXN-0039', date: 'May 26', desc: 'Britannia – CMC HV batch', category: 'Product Sale', amount: 560000, type: 'income', status: 'Settled' },
  { id: 'TXN-0038', date: 'May 24', desc: 'Lab consumables – SISCO', category: 'R&D Expense', amount: -18000, type: 'expense', status: 'Settled' },
  { id: 'TXN-0037', date: 'May 22', desc: 'Nestlé – Carrageenan blend', category: 'Product Sale', amount: 420000, type: 'income', status: 'Processing' },
  { id: 'TXN-0036', date: 'May 20', desc: 'Freight – BlueDart logistics', category: 'Logistics', amount: -42000, type: 'expense', status: 'Settled' },
  { id: 'TXN-0035', date: 'May 18', desc: 'Parle Agro – AquaXan-80', category: 'Product Sale', amount: 315000, type: 'income', status: 'Settled' },
  { id: 'TXN-0034', date: 'May 16', desc: 'FSSAI certification renewal', category: 'Compliance', amount: -28000, type: 'expense', status: 'Settled' },
  { id: 'TXN-0033', date: 'May 14', desc: 'Marico – Guar premium grade', category: 'Product Sale', amount: 280000, type: 'income', status: 'Pending' },
  { id: 'TXN-0032', date: 'May 12', desc: 'Office & admin expenses', category: 'Admin', amount: -15000, type: 'expense', status: 'Settled' },
]

const invoices = [
  { id: 'INV-2025-041', client: 'ITC Foods Ltd', amount: '₹8.40L', due: 'Jun 15, 2025', status: 'Pending' },
  { id: 'INV-2025-040', client: 'Nestlé India', amount: '₹4.20L', due: 'Jun 20, 2025', status: 'Pending' },
  { id: 'INV-2025-039', client: 'Britannia Industries', amount: '₹5.60L', due: 'May 31, 2025', status: 'Overdue' },
  { id: 'INV-2025-038', client: 'Marico Industries', amount: '₹2.80L', due: 'May 28, 2025', status: 'Overdue' },
  { id: 'INV-2025-037', client: 'Parle Agro', amount: '₹3.15L', due: 'May 20, 2025', status: 'Paid' },
  { id: 'INV-2025-036', client: 'Amul – GCMMF', amount: '₹6.90L', due: 'May 10, 2025', status: 'Paid' },
]

const budgetItems = [
  { category: 'Product R&D', budgeted: 22, actual: 14, unit: 'L' },
  { category: 'Marketing & Sales', budgeted: 18, actual: 11, unit: 'L' },
  { category: 'Operations & Logistics', budgeted: 35, actual: 28, unit: 'L' },
  { category: 'Admin & Compliance', budgeted: 8, actual: 6.5, unit: 'L' },
]

const gstData = [
  { type: 'CGST (9%)', collected: '₹7.87L', paid: '₹1.21L', net: '₹6.66L' },
  { type: 'SGST (9%)', collected: '₹7.87L', paid: '₹1.21L', net: '₹6.66L' },
  { type: 'IGST (18%)', collected: '₹4.20L', paid: '₹0.90L', net: '₹3.30L' },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────
function fmt(n: number) {
  const abs = Math.abs(n)
  if (abs >= 100000) return `₹${(abs / 100000).toFixed(2)}L`
  if (abs >= 1000) return `₹${(abs / 1000).toFixed(0)}k`
  return `₹${abs}`
}

function StatusChip({ status }: { status: string }) {
  const map: Record<string, string> = {
    Settled: 'badge-active', Processing: 'badge-info',
    Pending: 'badge-pending', Paid: 'badge-active', Overdue: 'badge-danger'
  }
  return <span className={`status-badge ${map[status] ?? 'badge-inactive'}`}>{status}</span>
}

const CustomTooltipRupee = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#0d1421', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '10px 14px', fontSize: 12 }}>
      <div style={{ color: '#f1f5f9', fontWeight: 600, marginBottom: 4 }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} style={{ color: p.color, display: 'flex', justifyContent: 'space-between', gap: 16 }}>
          <span>{p.name}</span><span style={{ fontWeight: 700 }}>₹{p.value}L</span>
        </div>
      ))}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function FinancePage() {
  return (
    <div className="space-y-8 animate-fade-in">

      {/* ── Page Header ──────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text-brand mb-1">Financial Analytics</h1>
          <p style={{ color: '#64748b', fontSize: 14 }}>P&L · Cash flow · Invoices · GST · Budget tracking</p>
        </div>
        <div className="flex items-center gap-3">
          <div style={{
            background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)',
            borderRadius: 8, padding: '6px 14px', fontSize: 12, color: '#64748b'
          }}>
            FY 2025–26 · Q1
          </div>
          <div className="status-badge badge-active" style={{ fontSize: 12 }}>
            <TrendingUp size={11} /> +18.4% YoY
          </div>
        </div>
      </div>

      {/* ── KPI Cards ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-4 gap-5">
        {[
          { label: 'Revenue MTD', value: '₹87.5L', delta: '+12.3%', deltaTrend: 'up', sub: 'vs ₹77.9L last month', color: '#06b6d4', icon: <TrendingUp size={18} color="#06b6d4" /> },
          { label: 'Expenses MTD', value: '₹13.5L', delta: '+3.8%', deltaTrend: 'up', sub: 'vs ₹13.0L last month', color: '#f43f5e', icon: <TrendingDown size={18} color="#f43f5e" /> },
          { label: 'Gross Profit', value: '₹74.0L', delta: '+14.7%', deltaTrend: 'up', sub: 'Net after COGS & ops', color: '#10b981', icon: <IndianRupee size={18} color="#10b981" /> },
          { label: 'Gross Margin', value: '84.6%', delta: '+1.8pp', deltaTrend: 'up', sub: 'Industry avg: 72%', color: '#8b5cf6', icon: <BarChart2 size={18} color="#8b5cf6" /> },
        ].map(k => (
          <div key={k.label} className="kpi-card">
            <div className="flex items-start justify-between mb-3">
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: `${k.color}15`, border: `1px solid ${k.color}25`,
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {k.icon}
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700,
                color: k.deltaTrend === 'up' && k.label !== 'Expenses MTD' ? '#10b981' : k.label === 'Expenses MTD' ? '#f43f5e' : '#10b981',
                background: k.deltaTrend === 'up' && k.label !== 'Expenses MTD' ? 'rgba(16,185,129,0.1)' : 'rgba(244,63,94,0.1)',
                border: `1px solid ${k.deltaTrend === 'up' && k.label !== 'Expenses MTD' ? 'rgba(16,185,129,0.2)' : 'rgba(244,63,94,0.2)'}`,
                borderRadius: 100, padding: '2px 8px'
              }}>
                {k.deltaTrend === 'up' ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                {k.delta}
              </div>
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: k.color, marginBottom: 2 }}>{k.value}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9', marginBottom: 2 }}>{k.label}</div>
            <div style={{ fontSize: 11, color: '#64748b' }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* ── Revenue Trend + Cash Flow ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', marginBottom: 2 }}>Revenue vs Expenses</h3>
              <p style={{ fontSize: 12, color: '#64748b' }}>12-month P&L trend (₹ Lakhs)</p>
            </div>
            <div className="flex items-center gap-4" style={{ fontSize: 11 }}>
              <div className="flex items-center gap-1.5">
                <div style={{ width: 10, height: 10, borderRadius: 2, background: '#06b6d4' }} />
                <span style={{ color: '#64748b' }}>Revenue</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div style={{ width: 10, height: 10, borderRadius: 2, background: '#8b5cf6' }} />
                <span style={{ color: '#64748b' }}>Expenses</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltipRupee />} />
              <Bar dataKey="revenue" name="Revenue" fill="#06b6d4" radius={[3, 3, 0, 0]} opacity={0.85} />
              <Bar dataKey="expenses" name="Expenses" fill="#8b5cf6" radius={[3, 3, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Cash Flow */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', marginBottom: 2 }}>Cash Flow</h3>
              <p style={{ fontSize: 12, color: '#64748b' }}>Actual vs projected (₹ Lakhs)</p>
            </div>
            <div className="flex items-center gap-4" style={{ fontSize: 11 }}>
              <div className="flex items-center gap-1.5">
                <div style={{ width: 10, height: 2, background: '#10b981' }} />
                <span style={{ color: '#64748b' }}>Actual</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div style={{ width: 10, height: 2, background: '#06b6d4', opacity: 0.6 }} />
                <span style={{ color: '#64748b' }}>Projected</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={cashFlowData} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="projGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltipRupee />} />
              <Area
                type="monotone" dataKey="actual" name="Actual"
                stroke="#10b981" strokeWidth={2.5} fill="url(#actualGrad)"
                connectNulls={false}
              />
              <Area
                type="monotone" dataKey="projected" name="Projected"
                stroke="#06b6d4" strokeWidth={2} strokeDasharray="6 3" fill="url(#projGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Revenue by Product + Segment ─────────────────────────────────── */}
      <div className="grid grid-cols-5 gap-6">
        {/* Product Revenue – horizontal bars */}
        <div className="glass-card p-6 col-span-3">
          <div className="flex items-center gap-3 mb-5">
            <Layers size={18} color="#06b6d4" />
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>Revenue by Product</h3>
              <p style={{ fontSize: 12, color: '#64748b' }}>MTD contribution by SKU (₹ Lakhs)</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={productRevenue} layout="vertical" margin={{ top: 0, right: 16, bottom: 0, left: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis dataKey="product" type="category" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} width={90} />
              <Tooltip content={<CustomTooltipRupee />} />
              <Bar dataKey="revenue" name="Revenue" radius={[0, 4, 4, 0]} maxBarSize={22}>
                {productRevenue.map((_, i) => (
                  <Cell key={i} fill={['#06b6d4', '#8b5cf6', '#10b981', '#f59e0b', '#f43f5e', '#64748b'][i]} opacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Segment Pie */}
        <div className="glass-card p-6 col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <PieIcon size={18} color="#8b5cf6" />
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>Revenue by Segment</h3>
              <p style={{ fontSize: 12, color: '#64748b' }}>Customer category split</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={segmentData} cx="50%" cy="50%" innerRadius={45} outerRadius={72}
                dataKey="value" paddingAngle={3}
              >
                {segmentData.map((_, i) => (
                  <Cell key={i} fill={SEGMENT_COLORS[i]} opacity={0.9} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#0d1421', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 8, fontSize: 12 }}
                formatter={(v: any) => [`${v}%`, '']}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-3">
            {segmentData.map((s, i) => (
              <div key={s.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: SEGMENT_COLORS[i] }} />
                  <span style={{ fontSize: 12.5, color: '#94a3b8' }}>{s.name}</span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: SEGMENT_COLORS[i] }}>{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Transactions + Invoice Tracker ───────────────────────────────── */}
      <div className="grid grid-cols-3 gap-6">
        {/* Transactions */}
        <div className="glass-card p-6 col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <Receipt size={18} color="#06b6d4" />
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>Recent Transactions</h3>
                <p style={{ fontSize: 12, color: '#64748b' }}>Last 10 entries across all accounts</p>
              </div>
            </div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {txnData.map(t => (
                  <tr key={t.id}>
                    <td style={{ fontSize: 11, color: '#475569', fontFamily: 'monospace' }}>{t.id}</td>
                    <td style={{ fontSize: 12, color: '#64748b' }}>{t.date}</td>
                    <td style={{ fontSize: 12.5, color: '#cbd5e1', maxWidth: 200 }}>{t.desc}</td>
                    <td>
                      <span style={{
                        fontSize: 10.5, background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 100, padding: '2px 8px', color: '#94a3b8', whiteSpace: 'nowrap'
                      }}>
                        {t.category}
                      </span>
                    </td>
                    <td>
                      <span style={{
                        fontSize: 13, fontWeight: 700,
                        color: t.type === 'income' ? '#10b981' : '#f43f5e',
                      }}>
                        {t.type === 'income' ? '+' : ''}{fmt(t.amount)}
                      </span>
                    </td>
                    <td><StatusChip status={t.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Invoice Tracker */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <FileText size={18} color="#8b5cf6" />
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>Invoice Tracker</h3>
              <p style={{ fontSize: 12, color: '#64748b' }}>6 active invoices</p>
            </div>
          </div>
          <div className="space-y-3">
            {invoices.map(inv => (
              <div key={inv.id} style={{
                padding: '12px', background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)', borderRadius: 8
              }}>
                <div className="flex items-start justify-between mb-1">
                  <span style={{ fontSize: 12.5, fontWeight: 600, color: '#f1f5f9' }}>{inv.client}</span>
                  <StatusChip status={inv.status} />
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ fontSize: 11, color: '#64748b', fontFamily: 'monospace' }}>{inv.id}</span>
                  <span style={{
                    fontSize: 14, fontWeight: 800,
                    color: inv.status === 'Paid' ? '#10b981' : inv.status === 'Overdue' ? '#f43f5e' : '#f59e0b'
                  }}>{inv.amount}</span>
                </div>
                <div style={{ fontSize: 11, color: '#475569', marginTop: 2 }}>Due: {inv.due}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── GST Summary + Budget vs Actuals ──────────────────────────────── */}
      <div className="grid grid-cols-2 gap-6">
        {/* GST */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <ShieldCheck size={18} color="#10b981" />
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>GST Summary — Q1 FY2026</h3>
              <p style={{ fontSize: 12, color: '#64748b' }}>Collected vs paid input credit</p>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Tax Type</th>
                <th>Collected</th>
                <th>Input Credit</th>
                <th>Net Payable</th>
              </tr>
            </thead>
            <tbody>
              {gstData.map(g => (
                <tr key={g.type}>
                  <td style={{ fontWeight: 600, color: '#f1f5f9', fontSize: 13 }}>{g.type}</td>
                  <td style={{ color: '#10b981', fontWeight: 700 }}>{g.collected}</td>
                  <td style={{ color: '#06b6d4', fontWeight: 700 }}>{g.paid}</td>
                  <td style={{ color: '#f59e0b', fontWeight: 700 }}>{g.net}</td>
                </tr>
              ))}
              <tr>
                <td style={{ fontWeight: 800, color: '#f1f5f9', fontSize: 13, paddingTop: 14 }}>Total</td>
                <td style={{ color: '#10b981', fontWeight: 800, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.05)' }}>₹19.94L</td>
                <td style={{ color: '#06b6d4', fontWeight: 800, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.05)' }}>₹3.32L</td>
                <td style={{ color: '#f43f5e', fontWeight: 800, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.05)' }}>₹16.62L</td>
              </tr>
            </tbody>
          </table>
          <div style={{
            marginTop: 16, padding: '10px 14px',
            background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)',
            borderRadius: 8, fontSize: 12, color: '#f59e0b'
          }}>
            ⚠ GSTR-3B filing due: <strong>Jun 20, 2025</strong> · Next advance tax: Jul 15, 2025
          </div>
        </div>

        {/* Budget vs Actuals */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <DollarSign size={18} color="#8b5cf6" />
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>Budget vs Actuals</h3>
              <p style={{ fontSize: 12, color: '#64748b' }}>Q1 FY2026 spend against budget (₹ Lakhs)</p>
            </div>
          </div>
          <div className="space-y-5">
            {budgetItems.map(b => {
              const pct = Math.round((b.actual / b.budgeted) * 100)
              const color = pct > 90 ? '#f43f5e' : pct > 70 ? '#f59e0b' : '#10b981'
              return (
                <div key={b.category}>
                  <div className="flex items-center justify-between mb-2">
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9' }}>{b.category}</span>
                    <div className="flex items-center gap-3">
                      <span style={{ fontSize: 12, color: '#64748b' }}>₹{b.actual}{b.unit} / ₹{b.budgeted}{b.unit}</span>
                      <span style={{
                        fontSize: 11, fontWeight: 700, color, background: `${color}15`,
                        border: `1px solid ${color}25`, borderRadius: 100, padding: '2px 8px'
                      }}>{pct}%</span>
                    </div>
                  </div>
                  {/* Dual bars */}
                  <div style={{ position: 'relative', height: 8, background: 'rgba(255,255,255,0.04)', borderRadius: 100, overflow: 'hidden' }}>
                    <div style={{
                      position: 'absolute', top: 0, left: 0, height: '100%',
                      width: `100%`, background: 'rgba(255,255,255,0.04)', borderRadius: 100
                    }} />
                    <div style={{
                      position: 'absolute', top: 0, left: 0, height: '100%',
                      width: `${pct}%`, background: `linear-gradient(90deg, ${color}cc, ${color})`,
                      borderRadius: 100, transition: 'width 0.6s ease'
                    }} />
                  </div>
                  <div className="flex justify-between mt-1">
                    <span style={{ fontSize: 10, color: '#334155' }}>Budget: ₹{b.budgeted}{b.unit}</span>
                    <span style={{ fontSize: 10, color: '#334155' }}>Remaining: ₹{(b.budgeted - b.actual).toFixed(1)}{b.unit}</span>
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
