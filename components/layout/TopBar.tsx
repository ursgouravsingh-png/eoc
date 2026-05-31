'use client'

import { useState } from 'react'
import { Search, Bell, Plus, Command, X } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'

const MODULE_LABELS: Record<string, string> = {
  '/dashboard': 'Executive Dashboard',
  '/crm': 'CRM & Customers',
  '/products': 'Products & Formulations',
  '/knowledge-base': 'Hydrocolloid Knowledge Base',
  '/suppliers': 'Suppliers & Procurement',
  '/manufacturing': 'Manufacturing & Quality',
  '/sales': 'Sales Pipeline',
  '/leads': 'Lead Tracking',
  '/research': 'R&D Management',
  '/phd': 'PhD & Publications',
  '/documents': 'Documents',
  '/finance': 'Finance & Analytics',
  '/strategy': 'Strategy & Goals',
  '/tasks': 'Tasks & Projects',
  '/ai-copilot': 'AI Copilot',
  '/productivity': 'Personal Productivity',
}

const NOTIFICATIONS = [
  { id: 1, text: 'Harish Bansal lead score reached 88 — qualify now', time: '5m ago', dot: '#10b981' },
  { id: 2, text: 'Batch AX-2024-003 QC pending review', time: '1h ago', dot: '#f59e0b' },
  { id: 3, text: 'Chapter 3 milestone: 5,000 words reached', time: '2h ago', dot: '#8b5cf6' },
  { id: 4, text: 'Paper under review at Food Hydrocolloids', time: '1d ago', dot: '#06b6d4' },
]

export default function TopBar() {
  const pathname = usePathname()
  const router = useRouter()
  const [showNotif, setShowNotif] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const pageTitle = MODULE_LABELS[pathname] || 'AC-EOS'
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <header className="h-[60px] border-b border-white/5 bg-[#0a0f1e]/80 backdrop-blur-md flex items-center px-6 gap-4 sticky top-0 z-10 flex-shrink-0">
      {/* Page title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-[15px] font-semibold text-white truncate">{pageTitle}</h1>
        <p className="text-[11px] text-slate-500 leading-none mt-0.5 hidden sm:block">{today}</p>
      </div>

      {/* Search bar */}
      <div className="relative hidden md:flex items-center w-[280px]">
        <Search size={14} className="absolute left-3 text-slate-500 pointer-events-none" />
        <input
          type="text"
          placeholder="Search AC-EOS..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="search-input pl-9 pr-8"
        />
        <div className="absolute right-3 flex items-center gap-1">
          <Command size={10} className="text-slate-600" />
          <span className="text-[10px] text-slate-600">K</span>
        </div>
      </div>

      {/* Quick Add */}
      <button
        onClick={() => router.push('/ai-copilot')}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[13px] font-medium hover:bg-cyan-500/20 transition-all hover:border-cyan-500/40 group"
      >
        <Plus size={14} className="group-hover:rotate-90 transition-transform duration-200" />
        <span className="hidden sm:inline">Quick Add</span>
      </button>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => setShowNotif(!showNotif)}
          className="relative w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-all"
        >
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400 animate-pulse-slow" />
        </button>

        {showNotif && (
          <div className="absolute right-0 top-10 w-80 glass-card border border-white/8 rounded-xl shadow-2xl z-50 overflow-hidden animate-slide-up">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <span className="text-sm font-semibold text-white">Notifications</span>
              <div className="flex items-center gap-2">
                <span className="status-badge badge-info text-[10px]">{NOTIFICATIONS.length} new</span>
                <button onClick={() => setShowNotif(false)} className="text-slate-500 hover:text-white">
                  <X size={14} />
                </button>
              </div>
            </div>
            <div className="divide-y divide-white/5">
              {NOTIFICATIONS.map(n => (
                <div key={n.id} className="px-4 py-3 hover:bg-white/3 transition-colors cursor-pointer flex gap-3">
                  <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: n.dot }} />
                  <div>
                    <p className="text-[13px] text-slate-300 leading-snug">{n.text}</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center text-[12px] font-bold text-white cursor-pointer hover:ring-2 hover:ring-cyan-500/30 transition-all flex-shrink-0">
        KG
      </div>
    </header>
  )
}
