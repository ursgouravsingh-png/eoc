'use client'

import { useState, useEffect } from 'react'
import { Search, Phone, Mail, Calendar, TrendingUp } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { createClient } from '@/lib/supabase/client'

interface Customer {
  id: string
  name: string
  company: string | null
  email: string | null
  phone: string | null
  city: string | null
  state: string | null
  segment: string
  status: string
  lead_score: number
  total_value: number
  last_contact: string | null
  notes: string | null
}

interface Interaction {
  id: string
  customer_id: string
  type: string
  date: string
  notes: string | null
  outcome: string | null
}

export default function CRMPage() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [interactions, setInteractions] = useState<Interaction[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterSegment, setFilterSegment] = useState('All')
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null)

  const fetchCRMData = async () => {
    try {
      setLoading(true)
      const supabase = createClient()
      
      const { data: custData, error: custErr } = await supabase
        .from('customers')
        .select('*')
        .order('name', { ascending: true })

      if (custErr) throw custErr
      
      const { data: intData, error: intErr } = await supabase
        .from('interactions')
        .select('*')
        .order('date', { ascending: false })

      if (intErr) throw intErr

      const mappedCustomers = (custData || []).map((c: any) => ({
        id: c.id,
        name: c.name,
        company: c.company,
        email: c.email,
        phone: c.phone,
        city: c.city,
        state: c.state,
        segment: c.segment || 'SME',
        status: c.status || 'active',
        lead_score: c.lead_score || 0,
        total_value: Number(c.total_value || 0),
        last_contact: c.last_contact ? new Date(c.last_contact).toISOString().split('T')[0] : null,
        notes: c.notes
      }))

      setCustomers(mappedCustomers)
      setInteractions(intData || [])

      if (mappedCustomers.length > 0) {
        // Find Amit Patel or fallback to first customer
        const amit = mappedCustomers.find(c => c.name.includes('Amit'))
        setSelectedCustomerId(amit ? amit.id : mappedCustomers[0].id)
      }
    } catch (e) {
      console.error('Error fetching CRM data:', e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCRMData()
  }, [])

  // Filter logic
  const filteredCustomers = customers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (c.company && c.company.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesSegment = filterSegment === 'All' || c.segment === filterSegment || 
                           (filterSegment === 'Prospects' && c.status === 'prospect') ||
                           (filterSegment === 'Active' && c.status === 'active')
    return matchesSearch && matchesSegment
  })

  const selectedCustomer = customers.find(c => c.id === selectedCustomerId)
  const currentTimeline = interactions.filter(i => i.customer_id === selectedCustomerId)

  // Segment distribution calculation
  const segments = ['Enterprise', 'SME', 'MSME']
  const segmentColors = ['#06b6d4', '#8b5cf6', '#10b981']
  const segmentData = segments.map((seg, idx) => {
    const value = customers.filter(c => c.segment === seg).length
    return { name: seg, value, color: segmentColors[idx] }
  }).filter(s => s.value > 0)

  // Overall Stats
  const activeCount = customers.filter(c => c.status === 'active').length
  const prospectCount = customers.filter(c => c.status === 'prospect').length
  const totalValueSum = customers.reduce((acc, curr) => acc + curr.total_value, 0)

  return (
    <div className="space-y-6 text-slate-100">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">CRM & Customer Accounts</h1>
          <p className="text-slate-400">Manage client relationships, segmentations, and contact touchpoints.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Customers', val: loading ? '...' : customers.length.toString(), trend: '+3 this month', color: 'from-cyan-500/20 to-cyan-600/5 border-cyan-500/30' },
          { label: 'Active Clients', val: loading ? '...' : activeCount.toString(), trend: '81% activity rate', color: 'from-violet-500/20 to-violet-600/5 border-violet-500/30' },
          { label: 'Prospects', val: loading ? '...' : prospectCount.toString(), trend: 'High intent pipeline', color: 'from-amber-500/20 to-amber-600/5 border-amber-500/30' },
          { label: 'Total Account Value', val: loading ? '...' : `₹${(totalValueSum / 10000000).toFixed(2)} Cr`, trend: `Avg ₹${((totalValueSum / (customers.length || 1)) / 100000).toFixed(1)}L / client`, color: 'from-emerald-500/20 to-emerald-600/5 border-emerald-500/30' }
        ].map((s, idx) => (
          <div key={idx} className={`p-4 rounded-xl border bg-slate-900/40 backdrop-blur-md ${s.color}`}>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{s.label}</span>
            <div className="text-2xl font-bold mt-1 text-white">{s.val}</div>
            <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> {s.trend}
            </div>
          </div>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Loading CRM profiles from Supabase...</div>
      ) : (
        /* Two Column Layout */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Customers List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-4 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-2.5 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search customer, company..."
                    className="w-full bg-slate-950/60 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="flex gap-1 overflow-x-auto pb-1">
                  {['All', 'Active', 'Prospects', 'Enterprise', 'SME'].map(f => (
                    <button
                      key={f}
                      onClick={() => setFilterSegment(f)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        filterSegment === f 
                          ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/50' 
                          : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredCustomers.map((c) => (
                  <div 
                    key={c.id} 
                    onClick={() => setSelectedCustomerId(c.id)}
                    className={`p-4 rounded-xl border bg-slate-900/20 backdrop-blur-sm cursor-pointer hover:border-slate-600 transition-all ${
                      selectedCustomerId === c.id ? 'border-cyan-500 bg-cyan-950/5' : 'border-slate-800/80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-cyan-600 to-violet-600 flex items-center justify-center font-bold text-white shadow-md">
                        {c.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-white truncate text-sm">{c.name}</div>
                        <div className="text-xs text-slate-400 truncate">{c.company || 'Individual'}</div>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        c.segment === 'Enterprise' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 
                        c.segment === 'SME' ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20' : 
                        'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {c.segment}
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2 text-xs border-t border-slate-800/60 pt-3">
                      <div>
                        <span className="text-slate-500">Location</span>
                        <div className="text-slate-300 font-medium">{c.city || 'N/A'}{c.state ? `, ${c.state}` : ''}</div>
                      </div>
                      <div>
                        <span className="text-slate-500">Account Value</span>
                        <div className="text-slate-200 font-bold">₹{(c.total_value / 100000).toFixed(1)}L</div>
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                        <span>Lead Score</span>
                        <span className="font-bold text-cyan-400">{c.lead_score}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full" style={{ width: `${c.lead_score}%` }}></div>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800/40 pt-3">
                      <span className="text-[10px] text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" /> Touchpoint: {c.last_contact || 'None'}
                      </span>
                      <div className="flex gap-1.5">
                        {c.phone && (
                          <a href={`tel:${c.phone}`} onClick={e => e.stopPropagation()} className="p-1.5 rounded bg-slate-950/60 text-slate-300 hover:text-white border border-slate-800 hover:bg-slate-900 transition-colors">
                            <Phone className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {c.email && (
                          <a href={`mailto:${c.email}`} onClick={e => e.stopPropagation()} className="p-1.5 rounded bg-slate-950/60 text-slate-300 hover:text-white border border-slate-800 hover:bg-slate-900 transition-colors">
                            <Mail className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Customer Timeline */}
            <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
              <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4">
                <Calendar className="w-4 h-4 text-cyan-400" /> Interaction Timeline: <span className="text-cyan-400">{selectedCustomer?.name || 'Selected Customer'}</span>
              </h3>
              {currentTimeline.length > 0 ? (
                <div className="relative pl-6 border-l border-slate-800 space-y-6">
                  {currentTimeline.map((item) => (
                    <div key={item.id} className="relative">
                      <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.6)]"></div>
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1">
                        <span className="text-xs font-semibold text-slate-400 flex items-center gap-2">
                          <span className="px-1.5 py-0.5 rounded bg-slate-950 text-cyan-400 border border-cyan-500/20 text-[10px]">{item.type}</span>
                          {new Date(item.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      <h4 className="text-sm font-semibold text-white mt-1">{item.notes}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">Outcome: {item.outcome || 'Nominal outcome logged.'}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-xs text-slate-500 py-4 text-center">No recorded interactions available for this timeline.</div>
              )}
            </div>
          </div>

          {/* Right Sidebar Charts */}
          <div className="space-y-6">
            <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Segment Distribution</h3>
              {segmentData.length > 0 ? (
                <>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={segmentData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {segmentData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ background: '#0a0f1d', border: '1px solid #1e293b', borderRadius: '8px' }}
                          itemStyle={{ color: '#fff' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 space-y-2">
                    {segmentData.map((s, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ background: s.color }}></div>
                          <span className="text-slate-300">{s.name}</span>
                        </div>
                        <span className="font-semibold text-slate-100">{s.value} Accounts</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-12 text-slate-500 text-xs">No segment stats available.</div>
              )}
            </div>

            <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">CRM AI Copilot Tip</h3>
              <div className="p-3 bg-cyan-950/20 rounded-lg border border-cyan-800/30">
                <p className="text-xs text-cyan-300 leading-relaxed">
                  <strong>Amit Patel</strong> from GoodFood Industries is ready for follow-up. Technical samples for AquaCMC-HV were delivered. Check viscosity compatibility report from R&D before calling.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
