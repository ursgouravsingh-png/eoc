'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  LayoutDashboard, Users, Package, BookOpen, Truck, Factory,
  TrendingUp, Target, FlaskConical, GraduationCap, FolderOpen,
  DollarSign, Compass, CheckSquare, Bot, Zap,
  ChevronLeft, ChevronRight, Droplets, Menu
} from 'lucide-react'
import { cn } from '@/lib/utils'

const moduleGroups = [
  {
    label: 'Overview',
    items: [
      { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, color: '#06b6d4' },
    ],
  },
  {
    label: 'Business',
    items: [
      { href: '/crm', label: 'CRM & Customers', icon: Users, color: '#10b981' },
      { href: '/sales', label: 'Sales Pipeline', icon: TrendingUp, color: '#ec4899' },
      { href: '/leads', label: 'Lead Tracking', icon: Target, color: '#14b8a6' },
      { href: '/finance', label: 'Finance & Analytics', icon: DollarSign, color: '#22c55e' },
    ],
  },
  {
    label: 'Operations',
    items: [
      { href: '/products', label: 'Products & Formulations', icon: Package, color: '#f59e0b' },
      { href: '/suppliers', label: 'Suppliers & Procurement', icon: Truck, color: '#f97316' },
      { href: '/manufacturing', label: 'Manufacturing & QC', icon: Factory, color: '#3b82f6' },
    ],
  },
  {
    label: 'Research',
    items: [
      { href: '/knowledge-base', label: 'Hydrocolloid KB', icon: BookOpen, color: '#8b5cf6' },
      { href: '/research', label: 'R&D Management', icon: FlaskConical, color: '#6366f1' },
      { href: '/phd', label: 'PhD & Publications', icon: GraduationCap, color: '#a855f7' },
    ],
  },
  {
    label: 'Management',
    items: [
      { href: '/tasks', label: 'Tasks & Projects', icon: CheckSquare, color: '#f43f5e' },
      { href: '/strategy', label: 'Strategy & Goals', icon: Compass, color: '#06b6d4' },
      { href: '/documents', label: 'Documents', icon: FolderOpen, color: '#64748b' },
    ],
  },
  {
    label: 'Intelligence',
    items: [
      { href: '/ai-copilot', label: 'AI Copilot', icon: Bot, color: '#06b6d4' },
      { href: '/productivity', label: 'Productivity', icon: Zap, color: '#fb923c' },
    ],
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        'flex flex-col h-screen bg-[#0d1421] border-r border-white/5 transition-all duration-300 flex-shrink-0 relative z-20',
        collapsed ? 'w-[60px]' : 'w-[220px]'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-white/5 min-h-[60px]">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-cyan-500/20">
          <Droplets size={16} className="text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <div className="text-sm font-bold text-white leading-none gradient-text-brand">AC-EOS</div>
            <div className="text-[10px] text-slate-500 mt-0.5 leading-none">Aqua Colloids OS</div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
        {moduleGroups.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <div className="text-[10px] font-semibold text-slate-600 uppercase tracking-widest px-2 mb-1">
                {group.label}
              </div>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={collapsed ? item.label : undefined}
                    className={cn(
                      'sidebar-link group',
                      isActive && 'active',
                      collapsed && 'justify-center px-0'
                    )}
                    style={isActive ? { color: item.color, borderColor: `${item.color}33`, background: `${item.color}15` } : {}}
                  >
                    <Icon
                      size={16}
                      className="flex-shrink-0 transition-colors"
                      style={{ color: isActive ? item.color : undefined }}
                    />
                    {!collapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User */}
      {!collapsed && (
        <div className="px-3 py-3 border-t border-white/5">
          <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0">
              KG
            </div>
            <div className="overflow-hidden flex-1 min-w-0">
              <div className="text-[12px] font-semibold text-white truncate">Kumar Gourav</div>
              <div className="text-[10px] text-slate-500 truncate">Food Technologist & CEO</div>
            </div>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-16 w-6 h-6 rounded-full bg-[#1a2238] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-500/50 transition-all z-30 shadow-lg"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  )
}
