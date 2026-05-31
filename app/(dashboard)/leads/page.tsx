'use client'

import { useState, useEffect } from 'react'
import { Inbox, Calendar, MessageSquare, ExternalLink, RefreshCw, Search, Phone, Mail, X, Edit2 } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { createClient } from '@/lib/supabase/client'

interface Lead {
  id: string
  name: string
  company: string | null
  source: string
  status: string
  score: number
  phone: string | null
  email: string | null
  city: string | null
  requirement: string | null
  product_interest: string[] | null
  estimated_value: number | null
  follow_up_date: string | null
  notes: string | null
}

const quickReplies = [
  { title: 'Sample Delivery', text: 'Dear [Name], thank you for the inquiry. We have dispatched sample trials of [Product] to your location. Tracking details enclosed.' },
  { title: 'Technical Sheet', text: 'Hello [Name], please find attached the Technical Data Sheet (TDS) and Certificate of Analysis (COA) for [Product]. Let me know if you need specific viscosity adjustments.' },
  { title: 'Price Quotation', text: 'Hi [Name], based on your annual requirement of [Qty] kg, our best price for [Product] is ₹[Price]/kg Ex-works.' }
]

const leadStatuses = ['new', 'contacted', 'qualified', 'converted', 'lost']

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Filters State
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSource, setSelectedSource] = useState('All')
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('All')

  // Reply Modal State
  const [activeReplyLead, setActiveReplyLead] = useState<Lead | null>(null)
  const [replyMessage, setReplyMessage] = useState('')

  // Edit Status Modal State
  const [statusEditLead, setStatusEditLead] = useState<Lead | null>(null)
  const [selectedStatusVal, setSelectedStatusVal] = useState('')

  const fetchLeads = async () => {
    try {
      setLoading(true)
      const supabase = createClient()
      const { data, error: err } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false })

      if (err) throw err
      setLeads(data || [])
    } catch (e: any) {
      console.error(e)
      setError(e.message || 'Failed to fetch leads')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLeads()
  }, [])

  const handleUpdateStatus = async (leadId: string, nextStatus: string) => {
    try {
      const supabase = createClient()
      const { error: err } = await supabase
        .from('leads')
        .update({ status: nextStatus })
        .eq('id', leadId)
      if (err) throw err
      
      setStatusEditLead(null)
      fetchLeads()
    } catch (e: any) {
      alert(e.message || 'Failed to update lead status')
    }
  }

  // Calculate Metrics on unfiltered list
  const totalLeads = leads.length
  const imLeads = leads.filter(l => l.source === 'IndiaMART')
  const liLeads = leads.filter(l => l.source === 'LinkedIn')
  const imVal = imLeads.reduce((acc, curr) => acc + Number(curr.estimated_value || 0), 0)
  const liVal = liLeads.reduce((acc, curr) => acc + Number(curr.estimated_value || 0), 0)

  // Apply filters to list
  const filteredLeads = leads.filter(l => {
    const matchesSearch = l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (l.company && l.company.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          (l.requirement && l.requirement.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesSource = selectedSource === 'All' || l.source === selectedSource
    const matchesStatus = selectedStatusFilter === 'All' || l.status === selectedStatusFilter
    return matchesSearch && matchesSource && matchesStatus
  })

  // Quality distribution on filtered list
  const highFit = filteredLeads.filter(l => (l.score || 0) >= 80).length
  const medFit = filteredLeads.filter(l => (l.score || 0) >= 50 && (l.score || 0) < 80).length
  const lowFit = filteredLeads.filter(l => (l.score || 0) < 50).length

  const scoreDistribution = [
    { name: 'High Fit (80-100)', value: highFit, color: '#10b981' },
    { name: 'Medium Fit (50-80)', value: medFit, color: '#8b5cf6' },
    { name: 'Low Fit (0-50)', value: lowFit, color: '#f59e0b' }
  ]

  // Pending follow ups (leads with follow_up_date)
  const pendingFollowups = filteredLeads
    .filter(l => l.follow_up_date && new Date(l.follow_up_date) >= new Date())
    .slice(0, 4)

  const handleOpenReplyModal = (lead: Lead) => {
    setActiveReplyLead(lead)
    setReplyMessage(`Dear ${lead.name},\n\nThank you for reaching out. Regarding your requirement: "${lead.requirement || 'stability check'}"...`)
  }

  const handleInsertTemplate = (text: string) => {
    if (!activeReplyLead) return
    let updatedText = text
      .replace('[Name]', activeReplyLead.name)
      .replace('[Product]', activeReplyLead.product_interest?.[0] || 'AquaXan-80')
      .replace('[Qty]', '1000')
      .replace('[Price]', '350')
    setReplyMessage(updatedText)
  }

  const handleSendReply = () => {
    alert(`Message simulated to ${activeReplyLead?.email || activeReplyLead?.name}:\n\n${replyMessage}`)
    setActiveReplyLead(null)
  }

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Lead Tracking & Sourcing</h1>
          <p className="text-slate-400">Track and score inbound inquiries from IndiaMART, LinkedIn, and direct channels.</p>
        </div>
        <button 
          onClick={fetchLeads}
          disabled={loading}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm font-semibold border border-slate-700 hover:border-slate-600 flex items-center gap-2 transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Source breakdown side by side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* IndiaMART */}
        <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 backdrop-blur-md flex justify-between items-center bg-gradient-to-r from-orange-500/10 to-orange-600/5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-orange-400">IndiaMART Leads Channel</span>
            <div className="text-3xl font-extrabold text-white mt-1">{imLeads.length} Leads</div>
            <div className="text-xs text-slate-400 mt-1">₹{(imVal / 100000).toFixed(1)}L Potential value | Live sync</div>
          </div>
          <div className="w-12 h-12 rounded-lg bg-orange-500/25 flex items-center justify-center font-bold text-orange-400 text-lg">
            IM
          </div>
        </div>

        {/* LinkedIn */}
        <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 backdrop-blur-md flex justify-between items-center bg-gradient-to-r from-cyan-500/10 to-cyan-600/5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">LinkedIn Sales Navigator</span>
            <div className="text-3xl font-extrabold text-white mt-1">{liLeads.length} Leads</div>
            <div className="text-xs text-slate-400 mt-1">₹{(liVal / 100000).toFixed(1)}L Potential value | Live sync</div>
          </div>
          <div className="w-12 h-12 rounded-lg bg-cyan-500/25 flex items-center justify-center font-bold text-cyan-400 text-lg">
            in
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leads inbox */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Inbox className="w-4.5 h-4.5 text-cyan-400" /> Incoming Leads Inbox ({filteredLeads.length})
              </h3>
              
              {/* Filter controls */}
              <div className="flex gap-2 w-full sm:w-auto flex-wrap">
                <div className="relative flex-1 sm:w-40">
                  <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search leads..." 
                    className="w-full bg-slate-950 border border-slate-800 rounded pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                  />
                </div>
                
                {/* Status Filter */}
                <select
                  value={selectedStatusFilter}
                  onChange={e => setSelectedStatusFilter(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-slate-400"
                >
                  <option value="All">All Statuses</option>
                  {leadStatuses.map(st => (
                    <option key={st} value={st}>{st.toUpperCase()}</option>
                  ))}
                </select>

                <div className="flex bg-slate-950 border border-slate-800 rounded p-0.5">
                  {['All', 'IndiaMART', 'LinkedIn'].map(src => (
                    <button
                      key={src}
                      onClick={() => setSelectedSource(src)}
                      className={`px-2 py-1 text-[10px] font-semibold rounded transition-all ${
                        selectedSource === src 
                          ? 'bg-cyan-500/20 text-cyan-400' 
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {src}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-8 text-slate-400 text-sm">Loading leads from Supabase...</div>
            ) : error ? (
              <div className="text-center py-8 text-rose-400 text-sm">{error}</div>
            ) : filteredLeads.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-sm">No matching leads found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                      <th className="pb-2">Lead</th>
                      <th className="pb-2">Source</th>
                      <th className="pb-2">Status</th>
                      <th className="pb-2">Requirement</th>
                      <th className="pb-2">Est. Value</th>
                      <th className="pb-2">Score</th>
                      <th className="pb-2 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    {filteredLeads.map(l => (
                      <tr key={l.id} className="hover:bg-slate-800/10">
                        <td className="py-3">
                          <div className="font-bold text-white text-xs">{l.name}</div>
                          <div className="text-[10px] text-slate-500">{l.company || 'Individual'} • {l.city || 'Unknown'}</div>
                        </td>
                        <td className="py-3">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                            l.source === 'IndiaMART' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' :
                            l.source === 'LinkedIn' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' :
                            'bg-slate-800 text-slate-400'
                          }`}>
                            {l.source}
                          </span>
                        </td>
                        <td className="py-3">
                          <button
                            onClick={() => {
                              setStatusEditLead(l)
                              setSelectedStatusVal(l.status)
                            }}
                            className="inline-flex items-center gap-1 hover:underline text-left text-[9px] font-bold uppercase tracking-wider text-cyan-400 px-1.5 py-0.5 rounded bg-cyan-950/20 border border-cyan-800/30"
                          >
                            {l.status} <Edit2 className="w-2 h-2" />
                          </button>
                        </td>
                        <td className="py-3 max-w-[150px] truncate text-slate-400" title={l.requirement || ''}>{l.requirement || 'No requirements specified'}</td>
                        <td className="py-3 font-bold text-white">₹{((l.estimated_value || 0) / 100000).toFixed(1)}L</td>
                        <td className="py-3">
                          <div className="flex items-center gap-1.5">
                            <span className={`font-mono text-[10px] font-bold ${
                              (l.score || 0) >= 80 ? 'text-emerald-400' : 'text-cyan-400'
                            }`}>{l.score || 0}</span>
                            <div className="w-12 h-1 bg-slate-950 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500" style={{ width: `${l.score || 0}%` }}></div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 text-right">
                          <div className="flex gap-1.5 justify-end">
                            {l.phone && (
                              <a 
                                href={`tel:${l.phone}`}
                                className="p-1 rounded bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-colors"
                                title="Call Lead"
                              >
                                <Phone className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <button 
                              onClick={() => handleOpenReplyModal(l)}
                              className="text-[10px] px-2 py-1 bg-cyan-600/20 text-cyan-400 rounded border border-cyan-500/30 hover:bg-cyan-600 hover:text-white transition-all flex items-center gap-1"
                            >
                              Reply <ExternalLink className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Quick reply templates */}
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <MessageSquare className="w-4.5 h-4.5 text-cyan-400" /> Lead Response Templates
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {quickReplies.map((qr, idx) => (
                <div key={idx} className="p-3.5 rounded-lg border border-slate-800 bg-slate-950/40 space-y-2">
                  <span className="text-xs font-bold text-white">{qr.title}</span>
                  <p className="text-[10px] text-slate-500 leading-relaxed truncate-3-lines">{qr.text}</p>
                  <button 
                    onClick={() => navigator.clipboard.writeText(qr.text)}
                    className="text-[9px] text-cyan-400 font-semibold hover:underline block pt-2 border-t border-slate-900 text-left w-full"
                  >
                    Copy Template
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Charts & calendar sidebar */}
        <div className="space-y-6">
          {/* Lead Fit Donut */}
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Lead Quality Distribution</h3>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={scoreDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {scoreDistribution.map((entry, index) => (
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
            <div className="space-y-2 mt-2">
              {scoreDistribution.map((s, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }}></div>
                    <span className="text-slate-400">{s.name}</span>
                  </div>
                  <span className="font-semibold text-white">{s.value} Leads</span>
                </div>
              ))}
            </div>
          </div>

          {/* Follow-up calendar */}
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-3">
              <Calendar className="w-4 h-4 text-cyan-400" /> Pending Follow-Ups
            </h3>
            <div className="space-y-2.5">
              {pendingFollowups.length > 0 ? (
                pendingFollowups.map((f) => (
                  <div key={f.id} className="p-2.5 rounded bg-slate-950/30 border border-slate-850 text-xs">
                    <div className="flex justify-between items-center font-bold text-white">
                      <span>{f.name}</span>
                      <span className="text-[10px] text-slate-500 font-normal">{f.follow_up_date}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1">{f.requirement || 'Follow up required'}</p>
                  </div>
                ))
              ) : (
                <p className="text-[10px] text-slate-500 text-center py-4">No pending follow-ups found.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Status Edit Modal */}
      {statusEditLead && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 w-full max-w-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-white">Update Status: {statusEditLead.name}</h3>
              <button onClick={() => setStatusEditLead(null)} className="text-slate-400 hover:text-white"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <label className="text-slate-400 block text-xs">Lead Status in Pipeline Workflow</label>
              <select
                value={selectedStatusVal}
                onChange={e => setSelectedStatusVal(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white text-sm"
              >
                {leadStatuses.map(st => (
                  <option key={st} value={st}>{st.toUpperCase()}</option>
                ))}
              </select>
              <button
                onClick={() => handleUpdateStatus(statusEditLead.id, selectedStatusVal)}
                className="w-full py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded text-xs font-bold transition-all"
              >
                Save Status Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reply Modal */}
      {activeReplyLead && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 w-full max-w-lg space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">Compose Response</h3>
                <p className="text-[10px] text-slate-400">To: {activeReplyLead.name} &lt;{activeReplyLead.email || 'No email registered'}&gt;</p>
              </div>
              <button onClick={() => setActiveReplyLead(null)} className="text-slate-400 hover:text-white"><X size={18} /></button>
            </div>
            
            {/* Quick inject headers */}
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Inject Response Template:</span>
              <div className="flex gap-2 flex-wrap">
                {quickReplies.map((qr, idx) => (
                  <button 
                    key={idx}
                    type="button"
                    onClick={() => handleInsertTemplate(qr.text)}
                    className="px-2 py-1 bg-slate-950 border border-slate-800 text-slate-350 rounded text-[10px] hover:border-cyan-500/50 hover:text-white transition-all"
                  >
                    {qr.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 block text-xs">Message</label>
              <textarea 
                className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white h-40 font-mono text-xs resize-none" 
                value={replyMessage}
                onChange={e => setReplyMessage(e.target.value)}
              />
            </div>

            <div className="flex gap-2 justify-end pt-2 border-t border-slate-800">
              <button 
                type="button" 
                onClick={() => setActiveReplyLead(null)} 
                className="px-3 py-1.5 bg-transparent text-slate-400 hover:text-white text-xs font-semibold"
              >
                Cancel
              </button>
              <button 
                type="button" 
                onClick={handleSendReply} 
                className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded text-xs font-bold transition-all"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
