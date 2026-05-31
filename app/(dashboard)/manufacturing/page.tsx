'use client'

import { useState } from 'react'
import { CheckCircle2, AlertTriangle, Play, ShieldAlert, FileSpreadsheet, Activity, HelpCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

const batchesData = [
  { id: 1, code: 'AX-2024-001', product: 'AquaXan-80', qty: 500, date: '2024-01-15', status: 'dispatched', qc: 'passed', operator: 'Kumar Gourav' },
  { id: 2, code: 'AX-2024-002', product: 'AquaXan-80', qty: 750, date: '2024-02-20', status: 'dispatched', qc: 'passed', operator: 'Kumar Gourav' },
  { id: 3, code: 'ACMC-2024-001', product: 'AquaCMC-HV', qty: 300, date: '2024-03-10', status: 'dispatched', qc: 'passed', operator: 'Kumar Gourav' },
  { id: 4, code: 'AG-2024-001', product: 'AquaGuar-P', qty: 1000, date: '2024-04-05', status: 'dispatched', qc: 'passed', operator: 'Kumar Gourav' },
  { id: 5, code: 'AX-2024-003', product: 'AquaXan-80', qty: 600, date: '2024-05-12', status: 'qc_pending', qc: 'pending', operator: 'Kumar Gourav' },
  { id: 6, code: 'AB-2024-001', product: 'AquaBlend-FM', qty: 250, date: '2024-05-20', status: 'in_progress', qc: 'pending', operator: 'Kumar Gourav' }
]

const qcParamsData = [
  { param: 'Moisture Content', value: 8.2, unit: '%', min: 0, max: 10.0, passed: true },
  { param: 'Viscosity (1% solution)', value: 1380, unit: 'cPs', min: 1200, max: 1600, passed: true },
  { param: 'pH Value', value: 6.8, unit: 'pH', min: 6.0, max: 8.0, passed: true },
  { param: 'Total Ash Content', value: 12.1, unit: '%', min: 0, max: 13.0, passed: true },
  { param: 'Particle Size (Mesh 80)', value: 98.0, unit: '% pass', min: 95.0, max: 100.0, passed: true },
  { param: 'Pyruvate Content', value: 2.8, unit: '%', min: 1.5, max: 5.0, passed: true }
]

const viscosityTrends = [
  { batch: 'AX-001', viscosity: 1450 },
  { batch: 'AX-002', viscosity: 1390 },
  { batch: 'AX-003', viscosity: 1410 },
  { batch: 'AX-004', viscosity: 1360 },
  { batch: 'AX-005', viscosity: 1420 },
  { batch: 'AX-006 (Pending)', viscosity: 1380 }
]

export default function ManufacturingPage() {
  const [selectedBatch, setSelectedBatch] = useState('AX-2024-003')

  const columns = {
    planned: batchesData.filter(b => b.status === 'planned'),
    in_progress: batchesData.filter(b => b.status === 'in_progress'),
    qc_pending: batchesData.filter(b => b.status === 'qc_pending'),
    passed: batchesData.filter(b => b.status === 'passed'),
    dispatched: batchesData.filter(b => b.status === 'dispatched')
  }

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Manufacturing & Quality (QC)</h1>
          <p className="text-slate-400">Track production batches, monitor quality parameters, and issue Certificates of Analysis (COA).</p>
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-500 hover:from-cyan-600 hover:to-violet-600 text-white rounded-lg text-sm font-semibold shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all">
          <FileSpreadsheet className="w-4 h-4" /> Generate COA
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Batches Logged', val: '6 Batches', detail: 'Across 4 product lines', color: 'from-cyan-500/20 to-cyan-600/5' },
          { label: 'Total Production', val: '11.05 T', detail: '11,050 kg food-grade gums', color: 'from-violet-500/20 to-violet-600/5' },
          { label: 'Quality Control Status', val: '1 Pending QC', detail: 'AX-2024-003 sample testing', color: 'from-amber-500/20 to-amber-600/5' },
          { label: 'Manufacturing Standards', val: 'ISO & FSSAI', detail: '100% compliant documentation', color: 'from-emerald-500/20 to-emerald-600/5' }
        ].map((s, idx) => (
          <div key={idx} className={`p-4 rounded-xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-md bg-gradient-to-tr ${s.color}`}>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{s.label}</span>
            <div className="text-2xl font-bold mt-1 text-white">{s.val}</div>
            <div className="text-xs text-slate-500 mt-1">{s.detail}</div>
          </div>
        ))}
      </div>

      {/* Kanban Board */}
      <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
        <h3 className="text-base font-bold text-white mb-4">Production Status Kanban</h3>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {Object.entries(columns).map(([colKey, items]) => (
            <div key={colKey} className="bg-slate-950/40 p-3 rounded-lg border border-slate-850 space-y-3 min-h-[160px]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>{colKey.replace('_', ' ')}</span>
                <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">{items.length}</span>
              </span>

              <div className="space-y-2">
                {items.map(item => (
                  <div 
                    key={item.id} 
                    onClick={() => setSelectedBatch(item.code)}
                    className={`p-3 rounded border text-xs cursor-pointer transition-all ${
                      selectedBatch === item.code ? 'border-cyan-500 bg-cyan-950/5' : 'border-slate-850 bg-slate-900/10 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-white flex justify-between">
                      <span>{item.code}</span>
                      <span className={`text-[8px] font-bold px-1.5 rounded-full ${
                        item.qc === 'passed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                      }`}>{item.qc}</span>
                    </div>
                    <div className="text-slate-400 mt-1">{item.product}</div>
                    <div className="text-[10px] text-slate-500 mt-2 flex justify-between border-t border-slate-900/40 pt-1.5">
                      <span>{item.qty} kg</span>
                      <span className="truncate">{item.operator}</span>
                    </div>
                  </div>
                ))}
                {items.length === 0 && (
                  <div className="text-[10px] text-slate-600 text-center py-4">No batches</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Details columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* QC Table */}
        <div className="lg:col-span-2 bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-cyan-400" /> QC Metrics: <span className="text-cyan-400">{selectedBatch}</span>
            </h3>
            <span className="text-[10px] text-slate-500">Sample tested on 2024-05-12</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                  <th className="pb-2">Parameter</th>
                  <th className="pb-2">Measured Value</th>
                  <th className="pb-2">Specification Limits</th>
                  <th className="pb-2 text-right">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {qcParamsData.map((qp, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/10">
                    <td className="py-3 font-medium text-white">{qp.param}</td>
                    <td className="py-3 font-bold text-slate-200">{qp.value} {qp.unit}</td>
                    <td className="py-3 text-slate-400">
                      {qp.min === 0 ? `Max ${qp.max}` : `${qp.min} - ${qp.max}`} {qp.unit}
                    </td>
                    <td className="py-3 text-right">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> PASS
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Charts & compliance */}
        <div className="space-y-6">
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-4">
              <Activity className="w-4 h-4 text-violet-400" /> Viscosity Consistency Trend
            </h3>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={viscosityTrends} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="batch" stroke="#64748b" style={{ fontSize: '9px' }} />
                  <YAxis stroke="#64748b" style={{ fontSize: '9px' }} domain={[1200, 1600]} />
                  <Tooltip 
                    contentStyle={{ background: '#0a0f1d', border: '1px solid #1e293b', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="viscosity" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[10px] text-slate-500 text-center mt-2">Viscosity target specifications: 1200 - 1600 cPs.</p>
          </div>

          {/* Compliance */}
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-3">Compliance & Standards</h3>
            <div className="space-y-3">
              {[
                { title: 'ISO 22000:2018 FSMS', status: 'Compliant', date: 'Next audit: Oct 2024', ok: true },
                { title: 'FSSAI License', status: 'Active (Central)', date: 'Valid until 2028', ok: true },
                { title: 'HACCP Verification', status: 'Verified', date: 'Valid until 2025', ok: true }
              ].map((c, i) => (
                <div key={i} className="flex justify-between items-start p-2.5 rounded bg-slate-950/30 border border-slate-850 text-xs">
                  <div>
                    <h4 className="font-semibold text-white">{c.title}</h4>
                    <span className="text-[9px] text-slate-500">{c.date}</span>
                  </div>
                  <span className="text-[9px] font-bold text-emerald-400 px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded">
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
