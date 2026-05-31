'use client';

import { useState } from 'react';
import {
  CheckSquare, Square, MoreVertical, ChevronDown, ChevronUp,
  Folder, Calendar, Clock, AlertCircle, Target, FileText,
  Plus, Filter, Search, TrendingUp, Users, BookOpen,
  CheckCircle2, Circle, Layers
} from 'lucide-react';

const TASKS = [
  {
    id: 1, title: 'Follow up with Hindustan Foods', desc: 'Send revised pricing proposal and confirm meeting for next week',
    module: 'CRM', priority: 'High', due: '2026-05-31', status: 'In Progress', hours: 1.5, done: false,
  },
  {
    id: 2, title: 'IndiaMART Lead Responses', desc: 'Reply to 12 pending inquiries on IndiaMART portal before EOD',
    module: 'Leads', priority: 'High', due: '2026-05-31', status: 'Pending', hours: 2, done: false,
  },
  {
    id: 3, title: 'Xanthan Rheology Analysis', desc: 'Complete viscosity profiling of AquaXan-80 batch #24 at 0.5–2% concentration',
    module: 'Research', priority: 'High', due: '2026-06-08', status: 'In Progress', hours: 4, done: false,
  },
  {
    id: 4, title: 'Write PhD Chapter 3', desc: 'Draft methodology section — minimum 1500 words on experimental design',
    module: 'PhD', priority: 'High', due: '2026-06-30', status: 'In Progress', hours: 6, done: false,
  },
  {
    id: 5, title: 'Q2 Financial Report', desc: 'Prepare quarterly P&L, balance sheet snapshot, and cashflow summary',
    module: 'Finance', priority: 'High', due: '2026-07-10', status: 'Pending', hours: 3, done: false,
  },
  {
    id: 6, title: 'Update Product Spec Sheets', desc: 'Revise AquaXan-FG spec sheet with latest COA data and application notes',
    module: 'Manufacturing', priority: 'Medium', due: '2026-06-15', status: 'Pending', hours: 2.5, done: false,
  },
  {
    id: 7, title: 'Onboard Supreme Gums Partnership', desc: 'Complete supplier KYC, NDA signing and first PO draft',
    module: 'Suppliers', priority: 'Medium', due: '2026-07-01', status: 'Pending', hours: 2, done: false,
  },
  {
    id: 8, title: 'Submit Paper to LWT Journal', desc: 'Final proofread and submit xanthan stability paper to LWT - Food Science & Technology',
    module: 'PhD', priority: 'Medium', due: '2026-08-15', status: 'Pending', hours: 3, done: false,
  },
  {
    id: 9, title: 'ISO 22000 Gap Assessment', desc: 'Complete internal audit gap assessment for clause 8.1–8.6',
    module: 'Operations', priority: 'Critical', due: '2026-05-28', status: 'Overdue', hours: 5, done: false,
  },
  {
    id: 10, title: 'LinkedIn Content Calendar', desc: 'Plan 4 posts for June — product launches, research highlights, founder insights',
    module: 'Marketing', priority: 'Low', due: '2026-06-03', status: 'Pending', hours: 1, done: false,
  },
  {
    id: 11, title: 'GST Filing June', desc: 'Compile invoices and submit GSTR-1 for May period',
    module: 'Finance', priority: 'Critical', due: '2026-05-29', status: 'Overdue', hours: 2, done: false,
  },
  {
    id: 12, title: 'Batch Production Log Review', desc: 'Audit last 5 batch logs for compliance and yield variance',
    module: 'Manufacturing', priority: 'Medium', due: '2026-06-10', status: 'In Progress', hours: 1.5, done: false,
  },
];

const PROJECTS = [
  {
    id: 1, title: 'ISO 22000 Implementation', module: 'Operations', progress: 60,
    startDate: '2026-03-01', endDate: '2026-09-30', team: ['GK', 'RP', 'SM'],
    tasks: { total: 24, done: 14 }, status: 'On Track', color: '#06b6d4',
    desc: 'Full FSMS implementation aligned to ISO 22000:2018 standard for facility certification.',
  },
  {
    id: 2, title: 'PhD Thesis Completion', module: 'Research', progress: 45,
    startDate: '2026-01-01', endDate: '2026-12-31', team: ['GK'],
    tasks: { total: 18, done: 8 }, status: 'At Risk', color: '#8b5cf6',
    desc: 'Complete doctoral thesis on rheological properties of food-grade xanthan gum systems.',
  },
  {
    id: 3, title: 'New Product Dev — AquaXan-FG', module: 'Products', progress: 30,
    startDate: '2026-04-01', endDate: '2026-10-31', team: ['GK', 'NS'],
    tasks: { total: 20, done: 6 }, status: 'In Progress', color: '#10b981',
    desc: 'Develop food-grade xanthan variant with enhanced cold-water dispersibility for FMCG clients.',
  },
];

const SOPS = [
  { id: 1, title: 'Batch Production Protocol', category: 'Manufacturing', version: 'v2.1', updated: '2026-04-10', status: 'Active' },
  { id: 2, title: 'Quality Control Testing Procedure', category: 'Quality', version: 'v3.0', updated: '2026-05-02', status: 'Active' },
  { id: 3, title: 'Customer Onboarding SOP', category: 'CRM', version: 'v1.5', updated: '2026-03-18', status: 'Active' },
  { id: 4, title: 'Lead Qualification Framework', category: 'Sales', version: 'v1.2', updated: '2026-02-25', status: 'Active' },
  { id: 5, title: 'Experiment Documentation Standard', category: 'Research', version: 'v2.0', updated: '2026-04-30', status: 'Active' },
  { id: 6, title: 'Purchase Order Process', category: 'Finance', version: 'v1.0', updated: '2026-01-15', status: 'Under Review' },
];

const PRIORITY_COLORS: Record<string, string> = {
  Critical: '#f43f5e',
  High: '#f97316',
  Medium: '#f59e0b',
  Low: '#94a3b8',
};

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  'In Progress': { bg: 'rgba(6,182,212,0.15)', text: '#06b6d4' },
  'Pending': { bg: 'rgba(100,116,139,0.2)', text: '#94a3b8' },
  'Overdue': { bg: 'rgba(244,63,94,0.15)', text: '#f43f5e' },
  'Done': { bg: 'rgba(16,185,129,0.15)', text: '#10b981' },
};

const MODULE_COLORS: Record<string, { bg: string; text: string }> = {
  CRM: { bg: 'rgba(6,182,212,0.15)', text: '#06b6d4' },
  Research: { bg: 'rgba(139,92,246,0.15)', text: '#8b5cf6' },
  PhD: { bg: 'rgba(139,92,246,0.15)', text: '#8b5cf6' },
  Finance: { bg: 'rgba(16,185,129,0.15)', text: '#10b981' },
  Manufacturing: { bg: 'rgba(14,165,233,0.15)', text: '#0ea5e9' },
  Suppliers: { bg: 'rgba(245,158,11,0.15)', text: '#f59e0b' },
  Leads: { bg: 'rgba(249,115,22,0.15)', text: '#f97316' },
  Operations: { bg: 'rgba(6,182,212,0.15)', text: '#06b6d4' },
  Marketing: { bg: 'rgba(236,72,153,0.15)', text: '#ec4899' },
};

function getDueColor(due: string, status: string) {
  if (status === 'Overdue') return '#f43f5e';
  const today = '2026-05-31';
  if (due === today) return '#f59e0b';
  return '#64748b';
}

export default function TasksPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [openSop, setOpenSop] = useState<number | null>(null);
  const [checkedTasks, setCheckedTasks] = useState<Set<number>>(new Set());

  const tabs = ['All', 'Critical', 'High', 'Medium', 'Low'];

  const filtered = activeTab === 'All' ? TASKS : TASKS.filter(t => t.priority === activeTab);

  const stats = [
    { label: 'Total Tasks', value: 15, icon: CheckSquare, color: '#06b6d4' },
    { label: 'Due Today', value: 7, icon: Calendar, color: '#f59e0b' },
    { label: 'In Progress', value: 5, icon: TrendingUp, color: '#8b5cf6' },
    { label: 'Overdue', value: 3, icon: AlertCircle, color: '#f43f5e' },
    { label: 'Projects Active', value: 3, icon: Layers, color: '#10b981' },
  ];

  return (
    <div style={{ padding: '32px', minHeight: '100vh', background: '#0a0f1e' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckSquare size={20} color="#fff" />
            </div>
            <h1 className="gradient-text-brand" style={{ fontSize: '28px', fontWeight: 800, margin: 0 }}>
              Task & Project Hub
            </h1>
          </div>
          <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>Manage tasks, projects, and SOPs across all modules</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
          background: 'linear-gradient(135deg, #06b6d4, #0891b2)', border: 'none', borderRadius: '10px',
          color: '#fff', fontSize: '14px', fontWeight: 600, cursor: 'pointer',
        }}>
          <Plus size={16} /> New Task
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px', marginBottom: '32px' }}>
        {stats.map(s => (
          <div key={s.label} className="glass-card" style={{ padding: '20px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)', background: '#0d1421' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: `${s.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <s.icon size={18} color={s.color} />
              </div>
            </div>
            <div style={{ fontSize: '32px', fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tasks Section */}
      <div className="glass-card" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)', background: '#0d1421', marginBottom: '28px', overflow: 'hidden' }}>
        {/* Tasks Header */}
        <div style={{ padding: '24px 24px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <CheckSquare size={20} color="#06b6d4" />
              <h2 style={{ color: '#f1f5f9', fontSize: '18px', fontWeight: 700, margin: 0 }}>Active Tasks</h2>
              <span style={{ background: 'rgba(6,182,212,0.15)', color: '#06b6d4', borderRadius: '20px', padding: '2px 10px', fontSize: '12px', fontWeight: 600 }}>
                {TASKS.length}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#94a3b8', fontSize: '13px', cursor: 'pointer' }}>
                <Filter size={14} /> Filter
              </button>
              <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', color: '#94a3b8', fontSize: '13px', cursor: 'pointer' }}>
                <Search size={14} /> Search
              </button>
            </div>
          </div>

          {/* Priority Tabs */}
          <div style={{ display: 'flex', gap: '4px' }}>
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '8px 18px', borderRadius: '8px 8px 0 0', border: 'none', cursor: 'pointer',
                  background: activeTab === tab ? 'rgba(6,182,212,0.15)' : 'transparent',
                  color: activeTab === tab ? '#06b6d4' : '#64748b',
                  fontSize: '13px', fontWeight: activeTab === tab ? 700 : 500,
                  borderBottom: activeTab === tab ? '2px solid #06b6d4' : '2px solid transparent',
                  transition: 'all 0.2s',
                }}
              >
                {tab}
                {tab !== 'All' && (
                  <span style={{ marginLeft: '6px', fontSize: '11px', opacity: 0.8 }}>
                    ({TASKS.filter(t => t.priority === tab).length})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Task List */}
        <div style={{ padding: '8px 0' }}>
          {filtered.map((task, idx) => {
            const isChecked = checkedTasks.has(task.id);
            const moduleStyle = MODULE_COLORS[task.module] || { bg: 'rgba(100,116,139,0.2)', text: '#94a3b8' };
            const statusStyle = STATUS_COLORS[task.status] || STATUS_COLORS['Pending'];
            const dueColor = getDueColor(task.due, task.status);

            return (
              <div
                key={task.id}
                style={{
                  display: 'flex', alignItems: 'center', gap: '16px',
                  padding: '14px 24px',
                  borderBottom: idx < filtered.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  background: isChecked ? 'rgba(16,185,129,0.04)' : 'transparent',
                  transition: 'background 0.2s',
                  cursor: 'default',
                }}
                onMouseEnter={e => { if (!isChecked) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = isChecked ? 'rgba(16,185,129,0.04)' : 'transparent'; }}
              >
                {/* Checkbox */}
                <button
                  onClick={() => setCheckedTasks(prev => {
                    const n = new Set(prev);
                    n.has(task.id) ? n.delete(task.id) : n.add(task.id);
                    return n;
                  })}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: isChecked ? '#10b981' : '#475569', flexShrink: 0 }}
                >
                  {isChecked ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                </button>

                {/* Priority Dot */}
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: PRIORITY_COLORS[task.priority], flexShrink: 0 }} />

                {/* Title & Desc */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: isChecked ? '#475569' : '#f1f5f9', textDecoration: isChecked ? 'line-through' : 'none', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {task.title}
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {task.desc}
                  </div>
                </div>

                {/* Module Chip */}
                <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: moduleStyle.bg, color: moduleStyle.text, flexShrink: 0, whiteSpace: 'nowrap' }}>
                  {task.module}
                </span>

                {/* Due Date */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0, minWidth: '90px' }}>
                  <Calendar size={12} color={dueColor} />
                  <span style={{ fontSize: '12px', color: dueColor, fontWeight: 500 }}>
                    {task.due === '2026-05-31' ? 'Today' : task.due.replace('2026-', '')}
                  </span>
                </div>

                {/* Status */}
                <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: statusStyle.bg, color: statusStyle.text, flexShrink: 0, whiteSpace: 'nowrap' }}>
                  {task.status}
                </span>

                {/* Hours */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0, minWidth: '50px' }}>
                  <Clock size={12} color="#475569" />
                  <span style={{ fontSize: '12px', color: '#64748b' }}>{task.hours}h</span>
                </div>

                {/* Action Menu */}
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#475569', padding: '4px', flexShrink: 0 }}>
                  <MoreVertical size={16} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Projects Section */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <Target size={20} color="#8b5cf6" />
          <h2 style={{ color: '#f1f5f9', fontSize: '18px', fontWeight: 700, margin: 0 }}>Active Projects</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {PROJECTS.map(proj => (
            <div key={proj.id} className="glass-card" style={{ padding: '24px', borderRadius: '16px', border: `1px solid ${proj.color}30`, background: '#0d1421', position: 'relative', overflow: 'hidden' }}>
              {/* Top accent */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: proj.color }} />

              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div>
                  <h3 style={{ color: '#f1f5f9', fontSize: '15px', fontWeight: 700, margin: '0 0 6px' }}>{proj.title}</h3>
                  <span style={{ padding: '2px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: `${proj.color}20`, color: proj.color }}>
                    {proj.module}
                  </span>
                </div>
                <span style={{
                  fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '20px',
                  background: proj.status === 'On Track' ? 'rgba(16,185,129,0.15)' : proj.status === 'At Risk' ? 'rgba(244,63,94,0.15)' : 'rgba(6,182,212,0.15)',
                  color: proj.status === 'On Track' ? '#10b981' : proj.status === 'At Risk' ? '#f43f5e' : '#06b6d4',
                }}>
                  {proj.status}
                </span>
              </div>

              <p style={{ color: '#64748b', fontSize: '12px', margin: '0 0 16px', lineHeight: 1.6 }}>{proj.desc}</p>

              {/* Progress */}
              <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontSize: '12px', color: '#94a3b8' }}>{proj.tasks.done}/{proj.tasks.total} tasks</span>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: proj.color }}>{proj.progress}%</span>
                </div>
                <div style={{ height: '6px', borderRadius: '3px', background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${proj.progress}%`, borderRadius: '3px', background: `linear-gradient(90deg, ${proj.color}, ${proj.color}aa)`, transition: 'width 0.5s ease' }} />
                </div>
              </div>

              {/* Dates & Team */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ fontSize: '11px', color: '#475569' }}>
                  <Calendar size={11} style={{ display: 'inline', marginRight: '4px' }} />
                  {proj.startDate} → {proj.endDate}
                </div>
                <div style={{ display: 'flex', gap: '4px' }}>
                  {proj.team.map(m => (
                    <div key={m} style={{ width: '26px', height: '26px', borderRadius: '50%', background: `linear-gradient(135deg, #06b6d4, #8b5cf6)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, color: '#fff', border: '2px solid #0d1421' }}>
                      {m}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SOP Library */}
      <div className="glass-card" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)', background: '#0d1421', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <BookOpen size={20} color="#06b6d4" />
          <h2 style={{ color: '#f1f5f9', fontSize: '18px', fontWeight: 700, margin: 0 }}>SOP Library</h2>
          <span style={{ background: 'rgba(6,182,212,0.15)', color: '#06b6d4', borderRadius: '20px', padding: '2px 10px', fontSize: '12px', fontWeight: 600 }}>{SOPS.length} SOPs</span>
        </div>
        <div>
          {SOPS.map((sop, idx) => (
            <div key={sop.id} style={{ borderBottom: idx < SOPS.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
              <button
                onClick={() => setOpenSop(openSop === sop.id ? null : sop.id)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: '16px',
                  padding: '16px 24px', background: 'none', border: 'none', cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(6,182,212,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FileText size={16} color="#06b6d4" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#f1f5f9', marginBottom: '2px' }}>{sop.title}</div>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>{sop.category} · {sop.version} · Updated {sop.updated}</div>
                </div>
                <span style={{
                  padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600,
                  background: sop.status === 'Active' ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)',
                  color: sop.status === 'Active' ? '#10b981' : '#f59e0b',
                }}>
                  {sop.status}
                </span>
                <div style={{ color: '#475569', marginLeft: '8px' }}>
                  {openSop === sop.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
              </button>
              {openSop === sop.id && (
                <div style={{ padding: '0 24px 20px 76px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '10px', padding: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <p style={{ color: '#94a3b8', fontSize: '13px', margin: '0 0 12px', lineHeight: 1.6 }}>
                      Standard operating procedure document for {sop.title.toLowerCase()}. This SOP provides step-by-step guidance for team members to ensure consistent, compliant execution of {sop.category.toLowerCase()} workflows.
                    </p>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button style={{ padding: '6px 14px', background: 'rgba(6,182,212,0.15)', border: '1px solid rgba(6,182,212,0.3)', borderRadius: '8px', color: '#06b6d4', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>View Document</button>
                      <button style={{ padding: '6px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#94a3b8', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>Download PDF</button>
                      <button style={{ padding: '6px 14px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#94a3b8', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>Edit</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
