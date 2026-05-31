'use client'

import { useState } from 'react'
import { Filter, Layers, Database, Tag, Sparkles } from 'lucide-react'

const productsData = [
  { id: 1, name: 'AquaXan-80', code: 'AX-080', category: 'Hydrocolloid', type: 'Xanthan Gum', desc: 'High viscosity xanthan gum', viscosity: '1200 - 1600 cPs', usage: '0.1% - 0.5%', ph: '3.0 - 10.0', price: 350, stock: 2400, maxStock: 5000, status: 'active', apps: ['Sauces', 'Dressings', 'Beverages', 'Bakery'] },
  { id: 2, name: 'AquaCMC-HV', code: 'ACMC-HV', category: 'Hydrocolloid', type: 'CMC', desc: 'High viscosity carboxymethyl cellulose', viscosity: '2000 - 4000 cPs', usage: '0.3% - 1.5%', ph: '5.0 - 9.0', price: 180, stock: 1800, maxStock: 3000, status: 'active', apps: ['Ice Cream', 'Bread', 'Detergents'] },
  { id: 3, name: 'AquaGuar-P', code: 'AG-P', category: 'Hydrocolloid', type: 'Guar Gum', desc: 'Premium food-grade guar gum', viscosity: '3500 - 5500 cPs', usage: '0.2% - 0.8%', ph: '4.0 - 10.0', price: 95, stock: 5200, maxStock: 8000, status: 'active', apps: ['Dairy', 'Bakery', 'Pet Food'] },
  { id: 4, name: 'AquaCarr-K', code: 'ACR-K', category: 'Hydrocolloid', type: 'Carrageenan', desc: 'Kappa carrageenan for firm gel systems', viscosity: '500 - 800 cPs', usage: '0.15% - 0.6%', ph: '6.0 - 9.0', price: 420, stock: 980, maxStock: 2000, status: 'active', apps: ['Dairy', 'Meat', 'Jellies'] },
  { id: 5, name: 'AquaBlend-FM', code: 'AB-FM', category: 'Blend', type: 'Blend', desc: 'Custom functional blend for processed foods', viscosity: '800 - 1200 cPs', usage: '0.5% - 2.0%', ph: '5.5 - 8.0', price: 280, stock: 650, maxStock: 1500, status: 'active', apps: ['Meat', 'Poultry', 'Processed Foods'] },
  { id: 6, name: 'AquaPectin-HM', code: 'AP-HM', category: 'Hydrocolloid', type: 'Pectin', desc: 'High methoxyl citrus pectin', viscosity: '200 - 500 cPs', usage: '0.3% - 1.0%', ph: '2.8 - 4.5', price: 580, stock: 320, maxStock: 1000, status: 'active', apps: ['Jams', 'Preserves', 'Confectionery'] },
  { id: 7, name: 'AquaXan-FG', code: 'AX-FG', category: 'Hydrocolloid', type: 'Xanthan Gum', desc: 'Fine mesh clean label food grade xanthan', viscosity: '1000 - 1400 cPs', usage: '0.1% - 0.3%', ph: '3.0 - 10.0', price: 420, stock: 1200, maxStock: 2500, status: 'development', apps: ['Sauces', 'Soups', 'Beverages'] }
]

const categories = ['All', 'Xanthan Gum', 'CMC', 'Guar Gum', 'Carrageenan', 'Pectin', 'Blend']

const applicationCategories = ['Dairy', 'Bakery', 'Beverages', 'Sauces', 'Meat', 'Confectionery']
// Heatmap matrix mapping: products x application compatibility (0: Low, 1: Medium, 2: High)
const heatmapData = {
  'AquaXan-80': [1, 2, 2, 2, 0, 1],
  'AquaCMC-HV': [2, 2, 1, 2, 1, 0],
  'AquaGuar-P': [2, 2, 1, 1, 1, 0],
  'AquaCarr-K': [2, 1, 0, 0, 2, 2],
  'AquaBlend-FM': [0, 0, 0, 1, 2, 0],
  'AquaPectin-HM': [1, 0, 2, 0, 0, 2],
  'AquaXan-FG': [1, 2, 2, 2, 0, 1]
}

export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProducts = productsData.filter(p => {
    if (activeFilter === 'All') return true
    if (activeFilter === 'Blend') return p.category === 'Blend'
    return p.type === activeFilter
  })

  return (
    <div className="space-y-6 text-slate-100">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Product & Formulation Database</h1>
          <p className="text-slate-400">Technical specifications, pricing, stock levels, and functional formulations.</p>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Products', val: '7 Products', detail: '3 Distinct Categories', color: 'from-cyan-500/20 to-cyan-600/5' },
          { label: 'Avg Price/kg', val: '₹317 / kg', detail: 'Based on active catalog', color: 'from-violet-500/20 to-violet-600/5' },
          { label: 'Total Inventory Stock', val: '12.53 T', detail: '12,530 kg in warehouse', color: 'from-emerald-500/20 to-emerald-600/5' },
          { label: 'In Development', val: '1 Product', detail: 'Active R&D formulations', color: 'from-amber-500/20 to-amber-600/5' }
        ].map((s, idx) => (
          <div key={idx} className={`p-4 rounded-xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-md bg-gradient-to-tr ${s.color}`}>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{s.label}</span>
            <div className="text-2xl font-bold mt-1 text-white">{s.val}</div>
            <div className="text-xs text-slate-500 mt-1">{s.detail}</div>
          </div>
        ))}
      </div>

      {/* Tabs Filter */}
      <div className="flex gap-1 overflow-x-auto pb-2 border-b border-slate-800/60">
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setActiveFilter(c)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeFilter === c 
                ? 'bg-cyan-500/25 text-cyan-400 border border-cyan-500/40' 
                : 'text-slate-400 hover:text-white bg-transparent border border-transparent'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Cards List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredProducts.map((p) => (
              <div key={p.id} className="p-5 rounded-xl border border-slate-850 bg-slate-900/30 backdrop-blur-md flex flex-col justify-between hover:border-slate-700 transition-all">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-white text-lg flex items-center gap-2">
                        {p.name}
                        <span className="text-xs font-mono font-normal px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">{p.code}</span>
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">{p.desc}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      p.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {p.status}
                    </span>
                  </div>

                  <div className="mt-4 flex gap-1.5 flex-wrap">
                    <span className="text-[10px] font-medium px-2 py-0.5 bg-cyan-900/10 text-cyan-400 rounded-full border border-cyan-800/20">{p.type}</span>
                    <span className="text-[10px] font-medium px-2 py-0.5 bg-violet-900/10 text-violet-400 rounded-full border border-violet-800/20">{p.category}</span>
                  </div>

                  <div className="mt-4 space-y-2 bg-slate-950/40 p-3 rounded-lg border border-slate-850">
                    <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                      <div>
                        <span className="text-slate-500 block">Viscosity</span>
                        <span className="text-slate-300 font-medium">{p.viscosity}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Usage %</span>
                        <span className="text-slate-300 font-medium">{p.usage}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">pH Range</span>
                        <span className="text-slate-300 font-medium">{p.ph}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <span className="text-xs text-slate-500">Target Applications</span>
                    <div className="flex gap-1 flex-wrap mt-1">
                      {p.apps.map((app, i) => (
                        <span key={i} className="text-[10px] text-slate-400 px-2 py-0.5 bg-slate-900 border border-slate-800 rounded">{app}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-800/50 pt-4 flex flex-col gap-3">
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex flex-col">
                      <span className="text-slate-500 text-[10px]">Price per kg</span>
                      <span className="font-bold text-white">₹{p.price} / kg</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-slate-500 text-[10px]">Stock Level</span>
                      <span className="font-bold text-emerald-400">{p.stock} kg</span>
                    </div>
                  </div>

                  <div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500" style={{ width: `${(p.stock / p.maxStock) * 100}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Catalog Comparison Table */}
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5 overflow-x-auto">
            <h3 className="text-base font-bold text-white mb-4">Specs Comparison Matrix</h3>
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                  <th className="pb-2">Product</th>
                  <th className="pb-2">Viscosity</th>
                  <th className="pb-2">pH Stability</th>
                  <th className="pb-2">Base Price</th>
                  <th className="pb-2">Current Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {productsData.map(p => (
                  <tr key={p.id} className="hover:bg-slate-800/10">
                    <td className="py-2.5 font-medium text-white">{p.name}</td>
                    <td className="py-2.5">{p.viscosity}</td>
                    <td className="py-2.5">{p.ph}</td>
                    <td className="py-2.5">₹{p.price}</td>
                    <td className="py-2.5 text-emerald-400 font-medium">{p.stock} kg</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Sidebar Compatibility Matrix */}
        <div className="space-y-6">
          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-4">
              <Layers className="w-4 h-4 text-cyan-400" /> Application Heatmap
            </h3>
            <p className="text-xs text-slate-500 mb-4">Functional compatibility ratings by food system category.</p>

            <div className="space-y-4">
              <div className="grid grid-cols-7 gap-1 text-[10px] text-slate-500 font-bold text-center border-b border-slate-850 pb-2">
                <span className="text-left col-span-2">Product</span>
                {applicationCategories.map(cat => (
                  <span key={cat} title={cat}>{cat.substring(0, 3)}</span>
                ))}
              </div>

              {Object.entries(heatmapData).map(([prod, values]) => (
                <div key={prod} className="grid grid-cols-7 gap-1 items-center text-xs">
                  <span className="font-semibold text-slate-300 col-span-2 truncate">{prod}</span>
                  {values.map((v, i) => (
                    <div 
                      key={i} 
                      title={`${prod} x ${applicationCategories[i]}: ${v === 2 ? 'High' : v === 1 ? 'Medium' : 'Low'}`}
                      className={`h-6 rounded flex items-center justify-center font-bold text-[10px] ${
                        v === 2 ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' :
                        v === 1 ? 'bg-violet-500/10 text-violet-400 border border-violet-500/10' :
                        'bg-slate-950 text-slate-600'
                      }`}
                    >
                      {v === 2 ? 'H' : v === 1 ? 'M' : '-'}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between items-center text-[10px] text-slate-500 border-t border-slate-850 pt-4">
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 rounded bg-cyan-500/20 border border-cyan-500/30"></div>
                <span>H: High Fit</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 rounded bg-violet-500/10 border border-violet-500/10"></div>
                <span>M: Moderate Fit</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 rounded bg-slate-950"></div>
                <span>-: Low Fit</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/30 backdrop-blur-md border border-slate-800 rounded-xl p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-3">
              <Sparkles className="w-4 h-4 text-violet-400" /> AI Formulation Assistant
            </h3>
            <div className="p-3 bg-violet-950/20 rounded-lg border border-violet-800/30">
              <p className="text-xs text-violet-300 leading-relaxed">
                Looking to replace gelatin in fruit preparations? Try blending **AquaPectin-HM** (0.4%) with **AquaXan-80** (0.05%) at pH 3.2-3.5 for a thermo-reversible gel structure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
