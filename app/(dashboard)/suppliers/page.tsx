'use client'

import { useState } from 'react'
import { Truck, DollarSign, Star, Calendar, ShoppingCart, ArrowUpRight, BarChart2 } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

const suppliersData = [
  { id: 1, name: 'CP Kelco India', contact: 'Suresh Menon', location: 'Mumbai, Maharashtra', rating: 4.5, moq: 500, leadTime: 21, payment: 'NET 30', status: 'active', products: ['Xanthan Gum', 'Gellan Gum', 'Pectin'] },
  { id: 2, name: 'Ashland Specialty', contact: 'Ravi Kumar', location: 'Bangalore, Karnataka', rating: 4.2, moq: 200, leadTime: 14, payment: 'NET 45', status: 'active', products: ['CMC', 'Guar Derivatives', 'Cellulose'] },
  { id: 3, name: 'Supreme Gums', contact: 'Mohan Sharma', location: 'Jodhpur, Rajasthan', rating: 4.7, moq: 100, leadTime: 7, payment: 'Advance', status: 'active', products: ['Guar Gum', 'Cassia Gum', 'Fenugreek Gum'] },
  { id: 4, name: 'TIC Gums India', contact: 'Anita Singh', location: 'Delhi', rating: 4.0, moq: 300, leadTime: 30, payment: 'NET 60', status: 'active', products: ['Carrageenan', 'Agar', 'Locust Bean Gum'] },
  { id: 5, name: 'Ingredients World', contact: 'Prakash Iyer', location: 'Chennai, Tamil Nadu', rating: 3.8, moq: 50, leadTime: 10, payment: 'NET 15', status: 'active', products: ['Pectin', 'Starch', 'Maltodextrin'] }
]

const recentPOs = [
  { po: 'PO-2024-042', supplier: 'CP Kelco India', status: 'delivered', date: '2024-05-10', expected: '2024-05-31', value: 350000 },
  { po: 'PO-2024-043', supplier: 'Supreme Gums', status: 'delivered', date: '2024-05-15', expected: '2024-05-22', value: 95000 },
  { po: 'PO-2024-044', supplier: 'Ashland Specialty', status: 'shipped', date: '2024-05-20', expected: '2024-06-03', value: 270000 },
  { po: 'PO-2024-045', supplier: 'TIC Gums India', status: 'pending', date: '2024-05-25', expected: '2024-06-25', value: 180000 },
  { po: 'PO-2024-046', supplier: 'Ingredients World', status: 'confirmed', date: '2024-05-28', expected: '2024-06-07', value: 58000 }
]

const spendData = [
  { name: 'CP Kelco', value: 350000, color: '#06b6d4' },
  { name: 'Ashland', value: 270000, color: '#8b5cf6' },
  { name: 'Supreme Gums', value: 95000, color: '#10b981' },
  { name: 'TIC Gums', value: 180000, color: '#f59e0b' },
  { name: 'Others', value: 58000, color: '#64748b' }
]

const priceComparisonData = [
  { name: 'Xanthan', cpkelco: 350, ashland: null, supreme: null, tic: 420 },
  { name: 'CMC', cpkelco: null, ashland: 180, supreme: null, tic: null },
  { name: 'Guar Gum', cpkelco: null, ashland: null, supreme: 95, tic: null },
  { name: 'Carrageenan', cpkelco: 450, ashland: null, supreme: null, tic: 420 },
  { name: 'Pectin', cpkelco: 580, ashland: null, supreme: null, tic: null }
]

export default function SuppliersPage() {
  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Suppliers & Procurement</h1>
        <p className="text-slate-400">Manage raw material suppliers, purchase orders, spend analytics, and lead times.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Suppliers', val: '5 Partners', detail: 'Primary verified sources', color: 'from-cyan-500/20 to-cyan-600/5' },
          { label: 'Monthly Raw Material Spend', val: '₹9.53 L', detail: 'MTD Procurement spend', color: 'from-violet-500/20 to-violet-600/5' },
          { label: 'Average Lead Time', val: '16.4 Days', detail: 'From PO release to delivery', color: 'from-emerald-500/20 to-emerald-600/5' },
          { label: 'Average Supplier Rating', val: '4.24 ★', detail: 'Weighted performance score', color: 'from-amber-500/20 to-amber-600/5' }
        ].map((s, idx) => (
          <div key={idx} className={`p-4 rounded-xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-md bg-gradient-to-tr ${s.color}`}>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{s.label}</span>
            <div className="text-2xl font-bold mt-1 text-white">{s.val}</div>
            <div className="text-xs text-slate-500 mt-1">{s.detail}</div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Suppliers and POs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Supplier Cards */}
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Truck className="w-4.5 h-4.5 text-cyan-400" /> Active Raw Material Partners
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {suppliersData.map(s => (
                <div key={s.id} className="p-4 rounded-xl border border-slate-800/80 bg-slate-950/40 space-y-3 hover:border-slate-700 transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white text-sm">{s.name}</h4>
                      <p className="text-[10px] text-slate-500">{s.location}</p>
                    </div>
                    <div className="flex items-center gap-1 text-amber-400 text-xs font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" /> {s.rating}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {s.products.map((p, idx) => (
                      <span key={idx} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">{p}</span>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-[10px] bg-slate-900/60 p-2 rounded border border-slate-850">
                    <div>
                      <span className="text-slate-500 block">MOQ</span>
                      <span className="text-slate-300 font-medium">{s.moq} kg</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Lead Time</span>
                      <span className="text-slate-300 font-medium">{s.leadTime} days</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Terms</span>
                      <span className="text-slate-300 font-medium truncate block">{s.payment}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs pt-2 border-t border-slate-900/60">
                    <span className="text-slate-400 font-medium">Contact: {s.contact}</span>
                    <button className="text-[10px] px-2.5 py-1 bg-cyan-600/20 text-cyan-400 rounded border border-cyan-500/30 hover:bg-cyan-600 hover:text-white transition-all flex items-center gap-1">
                      <ShoppingCart className="w-3 h-3" /> PO
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Purchase Orders Table */}
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5 overflow-x-auto">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <DollarSign className="w-4.5 h-4.5 text-emerald-400" /> Procurement Purchase Orders (POs)
            </h3>
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                  <th className="pb-2">PO Code</th>
                  <th className="pb-2">Supplier</th>
                  <th className="pb-2">Release Date</th>
                  <th className="pb-2">Est. Delivery</th>
                  <th className="pb-2">Amount</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {recentPOs.map(po => (
                  <tr key={po.po} className="hover:bg-slate-800/10">
                    <td className="py-2.5 font-mono text-cyan-400">{po.po}</td>
                    <td className="py-2.5 font-medium text-white">{po.supplier}</td>
                    <td className="py-2.5 text-slate-400">{po.date}</td>
                    <td className="py-2.5 text-slate-400">{po.expected}</td>
                    <td className="py-2.5 font-bold text-white">₹{(po.value / 100000).toFixed(2)}L</td>
                    <td className="py-2.5">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        po.status === 'delivered' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                        po.status === 'shipped' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' :
                        po.status === 'confirmed' ? 'bg-violet-500/10 text-violet-400 border border-violet-500/20' :
                        'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {po.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Charts Panel */}
        <div className="space-y-6">
          {/* Spend Donut */}
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Spend Breakdown</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={spendData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {spendData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: any) => `₹${(value / 100000).toFixed(2)}L`}
                    contentStyle={{ background: '#0a0f1d', border: '1px solid #1e293b', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-2">
              {spendData.map((s, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }}></div>
                    <span className="text-slate-400">{s.name}</span>
                  </div>
                  <span className="font-semibold text-white">₹{(s.value / 100000).toFixed(2)}L</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Comparison */}
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Raw Material Costs Comparison</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={priceComparisonData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: '10px' }} />
                  <YAxis stroke="#64748b" style={{ fontSize: '10px' }} />
                  <Tooltip 
                    contentStyle={{ background: '#0a0f1d', border: '1px solid #1e293b', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Bar dataKey="cpkelco" name="CP Kelco" fill="#06b6d4" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="tic" name="TIC Gums" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="ashland" name="Ashland" fill="#8b5cf6" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[10px] text-slate-500 text-center mt-2">Prices listed are per kg values in INR.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
