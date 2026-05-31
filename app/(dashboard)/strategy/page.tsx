'use client'

import { useState, useEffect } from 'react'
import { Target, Compass, Award, Shield, Rocket, Plus, Trash2, Edit2, X, RefreshCw } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

interface Goal {
  id: string
  title: string
  description: string | null
  category: string
  type: string
  target_value: number
  current_value: number
  unit: string
  due_date: string
  status: string
  priority: string
}

interface Project {
  id: string
  title: string
  description: string | null
  status: string
  priority: string
  start_date: string | null
  end_date: string | null
  progress_percent: number
  budget: number | null
  module: string | null
}

const swotData = {
  strengths: ['Deep technical/rheological expertise', 'Premium verified hydrocolloids network', 'Academic & industrial research interface'],
  weaknesses: ['Small operational team size', 'Limited localized marketing presence', 'Single geographic primary market'],
  opportunities: ['Growing B2B health & functional food market', 'Clean label stabilizers replacement demand', 'Global export potential for custom blends'],
  threats: ['Volatile raw material costs (Guar, Agar)', 'Competitive pricing from imports', 'Market entry of larger distributor networks']
}

export default function StrategyPage() {
  const [goals, setGoals] = useState<Goal[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Modals state
  const [showGoalModal, setShowGoalModal] = useState(false)
  const [showProjModal, setShowProjModal] = useState(false)
  const [showProgressModal, setShowProgressModal] = useState<Goal | null>(null)
  const [showProjProgressModal, setShowProjProgressModal] = useState<Project | null>(null)

  // Form states
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    category: 'Revenue',
    type: 'OKR',
    target_value: 0,
    unit: 'INR',
    due_date: '',
    priority: 'medium'
  })

  const [newProj, setNewProj] = useState({
    title: '',
    description: '',
    status: 'active',
    priority: 'medium',
    progress_percent: 0,
    budget: 0,
    module: 'strategy'
  })

  const [progressVal, setProgressVal] = useState(0)

  const fetchData = async () => {
    try {
      setLoading(true)
      const supabase = createClient()
      
      const { data: gData, error: gErr } = await supabase.from('goals').select('*').order('created_at', { ascending: false })
      if (gErr) throw gErr
      
      const { data: pData, error: pErr } = await supabase.from('projects').select('*').order('created_at', { ascending: false })
      if (pErr) throw pErr

      setGoals(gData || [])
      setProjects(pData || [])
    } catch (e: any) {
      console.error(e)
      setError(e.message || 'Failed to fetch strategy metrics')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const handleAddGoal = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const supabase = createClient()
      const { error: err } = await supabase
        .from('goals')
        .insert([{
          title: newGoal.title,
          description: newGoal.description || null,
          category: newGoal.category,
          type: newGoal.type,
          target_value: Number(newGoal.target_value),
          current_value: 0,
          unit: newGoal.unit,
          due_date: newGoal.due_date || null,
          status: 'active',
          priority: newGoal.priority
        }])
      if (err) throw err
      setShowGoalModal(false)
      fetchData()
    } catch (e: any) {
      alert(e.message || 'Error adding goal')
    }
  }

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const supabase = createClient()
      const { error: err } = await supabase
        .from('projects')
        .insert([{
          title: newProj.title,
          description: newProj.description || null,
          status: newProj.status,
          priority: newProj.priority,
          progress_percent: Number(newProj.progress_percent),
          budget: newProj.budget ? Number(newProj.budget) : null,
          module: newProj.module
        }])
      if (err) throw err
      setShowProjModal(false)
      fetchData()
    } catch (e: any) {
      alert(e.message || 'Error adding project')
    }
  }

  const handleDeleteGoal = async (id: string) => {
    if (!confirm('Are you sure you want to remove this goal?')) return
    try {
      const supabase = createClient()
      const { error: err } = await supabase.from('goals').delete().eq('id', id)
      if (err) throw err
      fetchData()
    } catch (e: any) {
      alert(e.message || 'Error deleting goal')
    }
  }

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to remove this project?')) return
    try {
      const supabase = createClient()
      const { error: err } = await supabase.from('projects').delete().eq('id', id)
      if (err) throw err
      fetchData()
    } catch (e: any) {
      alert(e.message || 'Error deleting project')
    }
  }

  const handleUpdateGoalProgress = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!showProgressModal) return
    try {
      const supabase = createClient()
      const { error: err } = await supabase
        .from('goals')
        .update({ current_value: Number(progressVal) })
        .eq('id', showProgressModal.id)
      if (err) throw err
      setShowProgressModal(null)
      fetchData()
    } catch (e: any) {
      alert(e.message || 'Error updating progress')
    }
  }

  const handleUpdateProjProgress = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!showProjProgressModal) return
    try {
      const supabase = createClient()
      const { error: err } = await supabase
        .from('projects')
        .update({ progress_percent: Number(progressVal) })
        .eq('id', showProjProgressModal.id)
      if (err) throw err
      setShowProjProgressModal(null)
      fetchData()
    } catch (e: any) {
      alert(e.message || 'Error updating progress')
    }
  }

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Strategic Planning & OKRs</h1>
          <p className="text-slate-400">Establish corporate objectives, track key performance indicators, and define strategic initiatives.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setShowGoalModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-white rounded-lg text-sm font-semibold shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all"
          >
            <Plus className="w-4 h-4" /> Add Goal
          </button>
          <button 
            onClick={() => setShowProjModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-violet-500 to-violet-600 hover:from-violet-600 hover:to-violet-700 text-white rounded-lg text-sm font-semibold shadow-lg shadow-violet-500/20 flex items-center gap-2 transition-all"
          >
            <Plus className="w-4 h-4" /> Add Project
          </button>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="p-6 rounded-xl border border-cyan-500/20 bg-slate-900/40 backdrop-blur-md bg-gradient-to-r from-cyan-900/10 to-violet-900/10 space-y-3">
        <div className="flex items-center gap-2">
          <Compass className="w-6 h-6 text-cyan-400" />
          <h2 className="text-xl font-bold text-white">Corporate Vision Statement</h2>
        </div>
        <p className="text-base text-cyan-300 font-medium italic">
          "To become India’s premier AI-enabled developer of bespoke functional hydrocolloid formulations, bridging scientific rheological research and manufacturing excellence by 2027."
        </p>
      </div>

      {/* OKR Goals Dashboard */}
      <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Target className="w-5 h-5 text-cyan-400" /> Active Corporate OKRs & Milestones
        </h3>

        {loading ? (
          <div className="text-slate-400 text-center py-6 text-sm">Loading strategic goals...</div>
        ) : error ? (
          <div className="text-rose-400 text-center py-6 text-sm">{error}</div>
        ) : goals.length === 0 ? (
          <div className="text-slate-500 text-center py-6 text-sm">No goals established. Add your first goal above.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {goals.map(g => {
              const pct = Math.min(100, Math.max(0, Math.round((g.current_value / (g.target_value || 1)) * 100)))
              const progressColor = pct >= 70 ? 'bg-emerald-500' : pct >= 30 ? 'bg-amber-500' : 'bg-red-500'

              return (
                <div key={g.id} className="p-4 rounded-xl border border-slate-800/80 bg-slate-950/40 space-y-3 flex flex-col justify-between hover:border-slate-700 transition-all group relative">
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-white text-sm line-clamp-1">{g.title}</h4>
                        <span className="text-[9px] text-slate-500 uppercase tracking-wider">{g.category} • {g.type}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-[8px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">{g.status}</span>
                        <button 
                          onClick={() => handleDeleteGoal(g.id)}
                          className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-500 transition-all p-1"
                          title="Remove Goal"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 flex justify-between items-baseline text-xs">
                      <span className="text-slate-400">Progress</span>
                      <span className="text-white font-bold">
                        {g.unit === 'INR' ? `₹${(g.current_value / 100000).toFixed(1)}L / ₹${(g.target_value / 100000).toFixed(1)}L` : `${g.current_value} / ${g.target_value}`} {g.unit !== 'INR' && g.unit}
                      </span>
                    </div>

                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-900 rounded-full overflow-hidden">
                        <div className={`h-full ${progressColor} rounded-full`} style={{ width: `${pct}%` }}></div>
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-300">{pct}%</span>
                    </div>
                  </div>

                  <div className="mt-4 border-t border-slate-900/60 pt-3 flex justify-between items-center text-[10px] text-slate-500">
                    <span>Due: {g.due_date || 'N/A'}</span>
                    <button 
                      onClick={() => {
                        setShowProgressModal(g)
                        setProgressVal(g.current_value)
                      }}
                      className="text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
                    >
                      <Edit2 className="w-2.5 h-2.5" /> Log Progress
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Strategic Initiatives & Projects Dashboard */}
      <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Rocket className="w-5 h-5 text-violet-400" /> Active Strategic Projects & Initiatives
        </h3>

        {loading ? (
          <div className="text-slate-400 text-center py-6 text-sm">Loading projects...</div>
        ) : projects.length === 0 ? (
          <div className="text-slate-500 text-center py-6 text-sm">No strategic projects active.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map(p => (
              <div key={p.id} className="p-4 rounded-xl border border-slate-800/80 bg-slate-950/40 space-y-3 flex flex-col justify-between hover:border-slate-700 transition-all group relative">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white text-sm line-clamp-1">{p.title}</h4>
                      <span className="text-[9px] text-slate-500 uppercase tracking-wider">Priority: {p.priority} • Module: {p.module || 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-[8px] font-bold px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20">{p.status}</span>
                      <button 
                        onClick={() => handleDeleteProject(p.id)}
                        className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-500 transition-all p-1"
                        title="Remove Project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-between items-baseline text-xs">
                    <span className="text-slate-400">Completion</span>
                    <span className="text-white font-bold">{p.progress_percent}%</span>
                  </div>

                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-slate-900 rounded-full overflow-hidden">
                      <div className="h-full bg-violet-500 rounded-full" style={{ width: `${p.progress_percent}%` }}></div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-900/60 pt-3 flex justify-between items-center text-[10px] text-slate-500">
                  <span>Budget: {p.budget ? `₹${(p.budget / 100000).toFixed(1)}L` : 'Unassigned'}</span>
                  <button 
                    onClick={() => {
                      setShowProjProgressModal(p)
                      setProgressVal(p.progress_percent)
                    }}
                    className="text-violet-400 hover:underline flex items-center gap-1 font-semibold"
                  >
                    <Edit2 className="w-2.5 h-2.5" /> Log Progress
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SWOT Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-violet-400" /> Enterprise SWOT Matrix
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-emerald-500/10 bg-emerald-950/5 space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <Shield className="w-4 h-4" /> Strengths (S)
              </span>
              <ul className="text-xs text-slate-350 list-disc pl-4 space-y-1">
                {swotData.strengths.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-red-500/10 bg-red-950/5 space-y-2">
              <span className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                <Shield className="w-4 h-4" /> Weaknesses (W)
              </span>
              <ul className="text-xs text-slate-350 list-disc pl-4 space-y-1">
                {swotData.weaknesses.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-cyan-500/10 bg-cyan-950/5 space-y-2">
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                <Rocket className="w-4 h-4" /> Opportunities (O)
              </span>
              <ul className="text-xs text-slate-350 list-disc pl-4 space-y-1">
                {swotData.opportunities.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            <div className="p-4 rounded-xl border border-amber-500/10 bg-amber-950/5 space-y-2">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Shield className="w-4 h-4" /> Threats (T)
              </span>
              <ul className="text-xs text-slate-350 list-disc pl-4 space-y-1">
                {swotData.threats.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          </div>
        </div>

        {/* Strategic Pillars */}
        <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Strategic Pillars</h3>
          <div className="space-y-3">
            {[
              { title: 'Business Excellence', desc: 'Accelerate custom blend formulation margins and expand IndiaMART funnel.' },
              { title: 'Research Leadership', desc: 'Publish PhD thesis outcomes and build active academic-industry connections.' },
              { title: 'Digital Transformation', desc: 'Deploy automated ERP pipelines and integrate AI copilots across daily operations.' }
            ].map((p, idx) => (
              <div key={idx} className="p-3 bg-slate-950/40 rounded-lg border border-slate-850 space-y-1">
                <h4 className="text-xs font-bold text-white flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                  {p.title}
                </h4>
                <p className="text-[10px] text-slate-400 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Goal Add Modal */}
      {showGoalModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 w-full max-w-md space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Create Strategic Goal</h3>
              <button onClick={() => setShowGoalModal(false)} className="text-slate-400 hover:text-white"><X size={18} /></button>
            </div>
            <form onSubmit={handleAddGoal} className="space-y-3 text-sm">
              <div className="space-y-1">
                <label className="text-slate-400 block text-xs">Title</label>
                <input required type="text" className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" value={newGoal.title} onChange={e => setNewGoal({ ...newGoal, title: e.target.value })} />
              </div>
              <div className="space-y-1">
                <label className="text-slate-400 block text-xs">Description</label>
                <textarea className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white h-20 resize-none" value={newGoal.description} onChange={e => setNewGoal({ ...newGoal, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-slate-400 block text-xs">Category</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" value={newGoal.category} onChange={e => setNewGoal({ ...newGoal, category: e.target.value })}>
                    <option value="Revenue">Revenue</option>
                    <option value="Growth">Growth</option>
                    <option value="Research">Research</option>
                    <option value="Personal">Personal</option>
                    <option value="Operational">Operational</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 block text-xs">Type</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" value={newGoal.type} onChange={e => setNewGoal({ ...newGoal, type: e.target.value })}>
                    <option value="OKR">OKR</option>
                    <option value="KPI">KPI</option>
                    <option value="Milestone">Milestone</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-slate-400 block text-xs">Target Value</label>
                  <input required type="number" className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" value={newGoal.target_value} onChange={e => setNewGoal({ ...newGoal, target_value: Number(e.target.value) })} />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 block text-xs">Unit</label>
                  <input required type="text" className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" placeholder="INR, %, papers" value={newGoal.unit} onChange={e => setNewGoal({ ...newGoal, unit: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-slate-400 block text-xs">Due Date</label>
                  <input required type="date" className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" value={newGoal.due_date} onChange={e => setNewGoal({ ...newGoal, due_date: e.target.value })} />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 block text-xs">Priority</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" value={newGoal.priority} onChange={e => setNewGoal({ ...newGoal, priority: e.target.value })}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded font-bold transition-all">Submit Goal</button>
            </form>
          </div>
        </div>
      )}

      {/* Project Add Modal */}
      {showProjModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 w-full max-w-md space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Create Strategic Project</h3>
              <button onClick={() => setShowProjModal(false)} className="text-slate-400 hover:text-white"><X size={18} /></button>
            </div>
            <form onSubmit={handleAddProject} className="space-y-3 text-sm">
              <div className="space-y-1">
                <label className="text-slate-400 block text-xs">Title</label>
                <input required type="text" className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" value={newProj.title} onChange={e => setNewProj({ ...newProj, title: e.target.value })} />
              </div>
              <div className="space-y-1">
                <label className="text-slate-400 block text-xs">Description</label>
                <textarea className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white h-20 resize-none" value={newProj.description} onChange={e => setNewProj({ ...newProj, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-slate-400 block text-xs">Status</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" value={newProj.status} onChange={e => setNewProj({ ...newProj, status: e.target.value })}>
                    <option value="planning">Planning</option>
                    <option value="active">Active</option>
                    <option value="on_hold">On Hold</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 block text-xs">Priority</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" value={newProj.priority} onChange={e => setNewProj({ ...newProj, priority: e.target.value })}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-slate-400 block text-xs">Budget (INR)</label>
                  <input type="number" className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" value={newProj.budget} onChange={e => setNewProj({ ...newProj, budget: Number(e.target.value) })} />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-400 block text-xs">Module</label>
                  <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" value={newProj.module} onChange={e => setNewProj({ ...newProj, module: e.target.value })} />
                </div>
              </div>
              <button type="submit" className="w-full py-2 bg-violet-600 hover:bg-violet-700 text-white rounded font-bold transition-all">Submit Project</button>
            </form>
          </div>
        </div>
      )}

      {/* Goal Progress Log Modal */}
      {showProgressModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 w-full max-w-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-white">Log Progress: {showProgressModal.title}</h3>
              <button onClick={() => setShowProgressModal(null)} className="text-slate-400 hover:text-white"><X size={18} /></button>
            </div>
            <form onSubmit={handleUpdateGoalProgress} className="space-y-4 text-sm">
              <div className="space-y-1">
                <label className="text-slate-400 block text-xs">Current Value ({showProgressModal.unit})</label>
                <input required type="number" className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" value={progressVal} onChange={e => setProgressVal(Number(e.target.value))} />
                <span className="text-[10px] text-slate-500">Target Value: {showProgressModal.target_value} {showProgressModal.unit}</span>
              </div>
              <button type="submit" className="w-full py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded font-bold transition-all">Save Progress</button>
            </form>
          </div>
        </div>
      )}

      {/* Project Progress Log Modal */}
      {showProjProgressModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 w-full max-w-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-white">Log Progress: {showProjProgressModal.title}</h3>
              <button onClick={() => setShowProjProgressModal(null)} className="text-slate-400 hover:text-white"><X size={18} /></button>
            </div>
            <form onSubmit={handleUpdateProjProgress} className="space-y-4 text-sm">
              <div className="space-y-1">
                <label className="text-slate-400 block text-xs">Completion Percent (%)</label>
                <input required type="number" min="0" max="100" className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white" value={progressVal} onChange={e => setProgressVal(Number(e.target.value))} />
              </div>
              <button type="submit" className="w-full py-2 bg-violet-600 hover:bg-violet-700 text-white rounded font-bold transition-all">Save Progress</button>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}
