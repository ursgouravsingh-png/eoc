'use client'

import { useState } from 'react'
import { FlaskConical, BookOpen, Clock, Tag, ExternalLink, Plus, BookMarked, Layers } from 'lucide-react'

const experimentsData = [
  { id: 1, title: 'Synergy study: Xanthan + Guar in acidic beverages', hypothesis: 'Combination at 3:1 ratio will provide superior suspension in pH 3.5 beverages', status: 'ongoing', priority: 'high', date: 'Apr 01 - Jun 30', progress: 68, tags: ['synergy', 'beverage', 'xanthan', 'guar'] },
  { id: 2, title: 'CMC viscosity optimization for bread applications', hypothesis: 'HV-CMC at 0.3% will improve bread shelf life by 40%', status: 'completed', priority: 'medium', date: 'Feb 01 - Apr 30', progress: 100, results: 'CMC at 0.3% extended shelf life by 38%. Crumb structure retained freshness for 7 days.', tags: ['CMC', 'bakery', 'shelf-life'] },
  { id: 3, title: 'Carrageenan replacement study for vegan dairy', hypothesis: 'Modified starches + xanthan can replace carrageenan in vegan cheese', status: 'planned', priority: 'high', date: 'Jul 01 - Sep 30', progress: 10, tags: ['carrageenan', 'vegan', 'dairy'] },
  { id: 4, title: 'pH stability of xanthan in hot sauce processing', hypothesis: 'Food-grade xanthan is stable at pH 2.8-4.0 under retort conditions', status: 'analysis', priority: 'medium', date: 'Mar 15 - May 31', progress: 90, results: 'Viscosity retention: 95% at pH 3.2-4.0, 78% at pH 2.8.', tags: ['xanthan', 'stability', 'hot-sauce'] }
]

const literatureData = [
  { title: 'Rheological behavior of xanthan gum in food systems', authors: 'Gourav K., et al.', journal: 'Food Hydrocolloids', year: 2023, relevance: 'High', findings: 'Established critical concentration constraints for Xanthan in acidic environments.' },
  { title: 'Synergy in polysaccharide mixtures: A review', authors: 'Smith J., et al.', journal: 'Biopolymer Journal', year: 2021, relevance: 'Medium', findings: 'Interaction mechanism of galactomannans and bacterial polysaccharides.' },
  { title: 'CMC in gluten-free baking: Staling and rheology', authors: 'Johnson P., et al.', journal: 'Cereal Chemistry', year: 2022, relevance: 'High', findings: 'Effect of water binding capacity of CMC on crumb retrogradation.' },
  { title: 'Pectin-sucrose gelation kinetics', authors: 'Lopez M., et al.', journal: 'Food Science & Tech', year: 2020, relevance: 'Medium', findings: 'Acid-induced gelation parameters for high methoxyl citrus pectins.' }
]

const recentNotebookEntries = [
  { date: 'May 28, 2026', title: 'Viscosity testing at high shear rates', note: 'Batch AX-003 sample showed shear thinning behavior consistent with standard spec sheet. Viscosity at 1s-1 shear rate was 1380 cPs.' },
  { date: 'May 20, 2026', title: 'Bread baking trial #4 - shelf staling', note: 'Prepared bread with 0.3% ACMC-HV. Firmness testing on Day 3 showed 15% reduction in staling rate compared to control.' }
]

const tagCloud = ['xanthan', 'synergy', 'rheology', 'beverage', 'CMC', 'bakery', 'carrageenan', 'vegan', 'pectin', 'stability', 'gelation']

export default function ResearchPage() {
  const [activeView, setActiveTab] = useState('experiments')

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">R&D and Research Workspace</h1>
          <p className="text-slate-400">Manage formulations research, lab experiments, publications pipeline, and literature reviews.</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 hover:from-cyan-600 hover:to-violet-600 text-white rounded-lg text-sm font-semibold shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all">
          <Plus className="w-4 h-4" /> New Experiment
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Experiments', val: '4 Projects', detail: '1 Completed, 2 Active, 1 Planned', color: 'from-cyan-500/20 to-cyan-600/5' },
          { label: 'Literature References', val: '8 Papers', detail: 'Indexed bibliography catalog', color: 'from-violet-500/20 to-violet-600/5' },
          { label: 'Formulation Synergy Map', val: '2 Active Blends', detail: 'Xanthan+Guar, Xanthan+LBG', color: 'from-emerald-500/20 to-emerald-600/5' },
          { label: 'PhD Publication Targets', val: '3 Journals', detail: 'Food Hydrocolloids, LWT, JCS', color: 'from-amber-500/20 to-amber-600/5' }
        ].map((s, idx) => (
          <div key={idx} className={`p-4 rounded-xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-md bg-gradient-to-tr ${s.color}`}>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{s.label}</span>
            <div className="text-2xl font-bold mt-1 text-white">{s.val}</div>
            <div className="text-xs text-slate-500 mt-1">{s.detail}</div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Experiments list */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Experiments */}
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-cyan-400" /> Active Research Projects & Experiments
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {experimentsData.map(e => (
                <div key={e.id} className="p-4 rounded-xl border border-slate-800/80 bg-slate-950/40 space-y-3 hover:border-slate-700 transition-all flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-bold text-white text-sm line-clamp-2">{e.title}</h4>
                      <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full ${
                        e.status === 'completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        e.status === 'ongoing' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' :
                        e.status === 'analysis' ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20' :
                        'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}>
                        {e.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed"><span className="text-slate-500 font-medium">Hypothesis:</span> {e.hypothesis}</p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-900/60 mt-3">
                    <div className="flex gap-1.5 flex-wrap">
                      {e.tags.map((t, idx) => (
                        <span key={idx} className="text-[8px] px-1.5 py-0.5 bg-slate-900 border border-slate-800 text-slate-400 rounded">{t}</span>
                      ))}
                    </div>

                    {e.results && (
                      <div className="p-2 bg-slate-900/50 rounded border border-slate-850">
                        <span className="text-[9px] text-slate-500 block font-bold">Findings</span>
                        <p className="text-[10px] text-emerald-400 leading-relaxed">{e.results}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" /> {e.date}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-400 font-bold">{e.progress}%</span>
                        <div className="w-16 h-1 bg-slate-950 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-cyan-500 to-violet-500" style={{ width: `${e.progress}%` }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Literature references table */}
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-violet-400" /> Literature Review Catalog
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                    <th className="pb-2">Title</th>
                    <th className="pb-2">Authors & Journal</th>
                    <th className="pb-2">Key Findings</th>
                    <th className="pb-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {literatureData.map((l, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/10">
                      <td className="py-2.5 max-w-[220px]">
                        <div className="font-bold text-white leading-relaxed line-clamp-1">{l.title}</div>
                        <div className="text-[10px] text-slate-500">Year: {l.year}</div>
                      </td>
                      <td className="py-2.5">
                        <div className="text-[10px] text-slate-300">{l.authors}</div>
                        <div className="text-[9px] text-slate-500 italic">{l.journal}</div>
                      </td>
                      <td className="py-2.5 text-[10px] text-slate-400 max-w-[200px] truncate" title={l.findings}>{l.findings}</td>
                      <td className="py-2.5 text-right">
                        <button className="text-[10px] text-cyan-400 hover:underline inline-flex items-center gap-0.5">
                          View <ExternalLink className="w-2.5 h-2.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right side: Lab Notebook, Tags Cloud, Publications pipeline link */}
        <div className="space-y-6">
          {/* Lab notebook */}
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <BookMarked className="w-4 h-4 text-cyan-400" /> Lab Notebook Logs
            </h3>
            <div className="space-y-3">
              {recentNotebookEntries.map((e, idx) => (
                <div key={idx} className="p-3 bg-slate-950/40 rounded-lg border border-slate-850 space-y-1">
                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold">
                    <span>{e.title}</span>
                    <span>{e.date}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">{e.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Research tag cloud */}
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-4">
              <Layers className="w-4 h-4 text-violet-400" /> Research Tags Map
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {tagCloud.map(tag => (
                <span 
                  key={tag}
                  className="text-[10px] px-2.5 py-1 bg-slate-950/60 hover:bg-cyan-500/10 hover:text-cyan-400 rounded-lg border border-slate-800/80 hover:border-cyan-500/30 transition-all cursor-pointer text-slate-400"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Publication Pipeline Box */}
          <div className="bg-gradient-to-tr from-cyan-900/20 to-violet-900/20 border border-cyan-800/30 rounded-xl p-5 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">PhD Publications integration</span>
            <h3 className="font-bold text-white text-sm">Thesis Publication Flow</h3>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              3 active draft papers tracked in the PhD Workspace dashboard. Next review target: **Food Hydrocolloids** (Impact Factor 4.78) for Xanthan rheological variant study.
            </p>
            <button className="text-[10px] font-bold text-cyan-400 hover:underline pt-2 inline-flex items-center gap-1">
              Open PhD Chapters Workspace →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
