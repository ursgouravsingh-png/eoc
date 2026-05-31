import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number, currency = 'INR'): string {
  if (currency === 'INR') {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`
    if (value >= 1000) return `₹${(value / 1000).toFixed(1)}K`
    return `₹${value.toLocaleString('en-IN')}`
  }
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency }).format(value)
}

export function formatNumber(value: number): string {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`
  return value.toString()
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatRelativeTime(date: string | Date): string {
  const now = new Date()
  const d = new Date(date)
  const diffMs = now.getTime() - d.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMins < 1) return 'just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return formatDate(date)
}

export function getTrend(current: number, previous: number): { value: number; direction: 'up' | 'down' | 'flat' } {
  if (previous === 0) return { value: 0, direction: 'flat' }
  const change = ((current - previous) / previous) * 100
  return {
    value: Math.abs(parseFloat(change.toFixed(1))),
    direction: change > 0 ? 'up' : change < 0 ? 'down' : 'flat',
  }
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export const MODULE_COLORS: Record<string, string> = {
  dashboard: '#06b6d4',
  crm: '#10b981',
  products: '#f59e0b',
  'knowledge-base': '#8b5cf6',
  suppliers: '#f97316',
  manufacturing: '#3b82f6',
  sales: '#ec4899',
  leads: '#14b8a6',
  research: '#6366f1',
  phd: '#a855f7',
  documents: '#64748b',
  finance: '#22c55e',
  strategy: '#06b6d4',
  tasks: '#f43f5e',
  'ai-copilot': '#06b6d4',
  productivity: '#fb923c',
}
