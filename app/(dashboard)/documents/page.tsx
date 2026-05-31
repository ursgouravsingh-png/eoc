'use client';

import { useState } from 'react';
import {
  FileText, Folder, Search, Upload, Cloud, Clock, Tag,
  File, ChevronRight, Grid3X3, List, Filter, Download,
  Star, MoreVertical, FolderOpen, Database, Eye,
} from 'lucide-react';

const FOLDERS = [
  { id: 1, name: 'Business', docs: 12, icon: '💼', color: '#06b6d4', desc: 'Contracts, proposals, partnerships' },
  { id: 2, name: 'Research & R&D', docs: 18, icon: '🔬', color: '#8b5cf6', desc: 'Lab reports, formulation data, experiments' },
  { id: 3, name: 'Quality & Manufacturing', docs: 8, icon: '🏭', color: '#0ea5e9', desc: 'Batch logs, QC procedures, certifications' },
  { id: 4, name: 'Finance & Legal', docs: 6, icon: '📊', color: '#10b981', desc: 'Invoices, GST filings, legal agreements' },
  { id: 5, name: 'Customer Files', docs: 4, icon: '🤝', color: '#f59e0b', desc: 'Client specs, order history, KYC docs' },
  { id: 6, name: 'PhD & Publications', docs: 10, icon: '🎓', color: '#a855f7', desc: 'Thesis chapters, papers, conference talks' },
];

const DOCS = [
  { id: 1, name: 'Product Spec Sheet - AquaXan-80', ext: 'PDF', folder: 'Business', size: '1.2 MB', modified: '2026-05-29', version: 'v3.1', starred: true },
  { id: 2, name: 'PhD Chapter 3 Draft', ext: 'DOCX', folder: 'PhD & Publications', size: '486 KB', modified: '2026-05-30', version: 'v0.4', starred: false },
  { id: 3, name: 'Q2 Financial Report', ext: 'XLSX', folder: 'Finance & Legal', size: '2.3 MB', modified: '2026-05-28', version: 'v1.0', starred: true },
  { id: 4, name: 'ISO 22000 Implementation Manual', ext: 'PDF', folder: 'Quality & Manufacturing', size: '5.7 MB', modified: '2026-05-20', version: 'v2.3', starred: false },
  { id: 5, name: 'Hindustan Foods Contract', ext: 'PDF', folder: 'Business', size: '820 KB', modified: '2026-05-15', version: 'v1.2', starred: true },
  { id: 6, name: 'Xanthan Rheology Data - June', ext: 'XLSX', folder: 'Research & R&D', size: '3.1 MB', modified: '2026-05-27', version: 'v2.0', starred: false },
  { id: 7, name: 'Supplier Evaluation Matrix', ext: 'XLSX', folder: 'Business', size: '340 KB', modified: '2026-05-24', version: 'v1.5', starred: false },
  { id: 8, name: 'Research Paper Draft', ext: 'DOCX', folder: 'PhD & Publications', size: '1.8 MB', modified: '2026-05-22', version: 'v2.0', starred: false },
];

const TAGS = [
  'Xanthan Gum', 'ISO 22000', 'Rheology', 'PhD', 'Customer', 'Finance', 'Manufacturing',
  'Proposal', 'Research', 'Quality', 'Contract', 'Formulation', 'Export', 'Lab Report',
];

const FILE_TYPE_COLORS: Record<string, { bg: string; color: string; label: string }> = {
  PDF: { bg: 'rgba(244,63,94,0.15)', color: '#f43f5e', label: 'PDF' },
  DOCX: { bg: 'rgba(59,130,246,0.15)', color: '#3b82f6', label: 'Word' },
  XLSX: { bg: 'rgba(16,185,129,0.15)', color: '#10b981', label: 'Excel' },
  PPTX: { bg: 'rgba(249,115,22,0.15)', color: '#f97316', label: 'PPT' },
};

const FILE_ICONS: Record<string, string> = {
  PDF: '📄', DOCX: '📝', XLSX: '📊', PPTX: '📑',
};

export default function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [isDragOver, setIsDragOver] = useState(false);

  const filters = ['All', 'PDF', 'Word', 'Excel', 'PowerPoint'];

  const filteredDocs = DOCS.filter(doc => {
    const matchSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || doc.folder.toLowerCase().includes(searchQuery.toLowerCase());
    const matchFilter = activeFilter === 'All' ||
      (activeFilter === 'PDF' && doc.ext === 'PDF') ||
      (activeFilter === 'Word' && doc.ext === 'DOCX') ||
      (activeFilter === 'Excel' && doc.ext === 'XLSX') ||
      (activeFilter === 'PowerPoint' && doc.ext === 'PPTX');
    return matchSearch && matchFilter;
  });

  const stats = [
    { label: 'Total Documents', value: '48', icon: FileText, color: '#06b6d4' },
    { label: 'Folders', value: '6', icon: Folder, color: '#8b5cf6' },
    { label: 'Storage Used', value: '2.4 GB', icon: Database, color: '#10b981' },
    { label: 'Recent (7d)', value: '8', icon: Clock, color: '#f59e0b' },
  ];

  return (
    <div style={{ padding: '32px', minHeight: '100vh', background: '#0a0f1e' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Folder size={20} color="#fff" />
            </div>
            <h1 className="gradient-text-violet" style={{ fontSize: '28px', fontWeight: 800, margin: 0 }}>
              Document Vault
            </h1>
          </div>
          <p style={{ color: '#64748b', fontSize: '14px', margin: 0 }}>Centralized repository for all AC-EOS documents and files</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
          background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', border: 'none', borderRadius: '10px',
          color: '#fff', fontSize: '14px', fontWeight: 600, cursor: 'pointer',
        }}>
          <Upload size={16} /> Upload Files
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '28px' }}>
        {stats.map(s => (
          <div key={s.label} className="glass-card" style={{ padding: '20px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.06)', background: '#0d1421' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: `${s.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <s.icon size={18} color={s.color} />
              </div>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search Bar */}
      <div style={{ position: 'relative', marginBottom: '28px' }}>
        <Search size={18} color="#475569" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', zIndex: 1 }} />
        <input
          type="text"
          placeholder="Search documents by name, folder, or tag..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          style={{
            width: '100%', padding: '14px 16px 14px 48px',
            background: '#0d1421', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px', color: '#f1f5f9', fontSize: '15px',
            outline: 'none', boxSizing: 'border-box',
            transition: 'border-color 0.2s',
          }}
          onFocus={e => { e.target.style.borderColor = '#06b6d4'; }}
          onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; }}
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#475569', cursor: 'pointer', fontSize: '18px', lineHeight: 1 }}>×</button>
        )}
      </div>

      {/* Folder Grid */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <FolderOpen size={18} color="#8b5cf6" />
          <h2 style={{ color: '#f1f5f9', fontSize: '16px', fontWeight: 700, margin: 0 }}>Folders</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {FOLDERS.map(folder => (
            <div
              key={folder.id}
              className="glass-card"
              style={{ padding: '20px', borderRadius: '14px', border: `1px solid ${folder.color}25`, background: '#0d1421', cursor: 'pointer', transition: 'all 0.2s', position: 'relative', overflow: 'hidden' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${folder.color}60`; (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = `${folder.color}25`; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: folder.color }} />
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${folder.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>
                  {folder.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#f1f5f9', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{folder.name}</div>
                  <div style={{ fontSize: '11px', color: '#64748b', marginBottom: '10px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{folder.desc}</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: folder.color }}>{folder.docs} docs</span>
                    <ChevronRight size={14} color="#475569" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upload Drop Zone */}
      <div
        style={{
          border: `2px dashed ${isDragOver ? '#8b5cf6' : 'rgba(139,92,246,0.3)'}`,
          borderRadius: '14px', padding: '28px', textAlign: 'center',
          background: isDragOver ? 'rgba(139,92,246,0.08)' : 'rgba(139,92,246,0.04)',
          cursor: 'pointer', marginBottom: '28px', transition: 'all 0.2s',
        }}
        onDragOver={e => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={() => setIsDragOver(false)}
      >
        <Upload size={28} color={isDragOver ? '#8b5cf6' : '#475569'} style={{ margin: '0 auto 12px' }} />
        <div style={{ fontSize: '14px', fontWeight: 600, color: isDragOver ? '#8b5cf6' : '#94a3b8', marginBottom: '4px' }}>
          Drop files here or click to upload
        </div>
        <div style={{ fontSize: '12px', color: '#475569' }}>Supports PDF, Word, Excel, PowerPoint — max 50MB per file</div>
      </div>

      {/* Recent Documents */}
      <div className="glass-card" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)', background: '#0d1421', marginBottom: '28px', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Clock size={18} color="#06b6d4" />
            <h2 style={{ color: '#f1f5f9', fontSize: '16px', fontWeight: 700, margin: 0 }}>Recent Documents</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* File type filter */}
            <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '3px', gap: '2px' }}>
              {filters.map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  style={{
                    padding: '5px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                    background: activeFilter === f ? 'rgba(6,182,212,0.2)' : 'transparent',
                    color: activeFilter === f ? '#06b6d4' : '#64748b',
                    fontSize: '12px', fontWeight: activeFilter === f ? 600 : 400,
                    transition: 'all 0.15s',
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
            <button
              onClick={() => setViewMode(v => v === 'grid' ? 'list' : 'grid')}
              style={{ padding: '7px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', cursor: 'pointer', color: '#64748b' }}
            >
              {viewMode === 'grid' ? <List size={16} /> : <Grid3X3 size={16} />}
            </button>
          </div>
        </div>

        {/* Document List */}
        <div>
          {/* Table Header */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 160px 120px 100px 90px 80px', gap: '16px', padding: '10px 24px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
            {['Name', 'Folder', 'Size', 'Modified', 'Version', ''].map(h => (
              <div key={h} style={{ fontSize: '11px', fontWeight: 600, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</div>
            ))}
          </div>

          {filteredDocs.map((doc, idx) => {
            const typeStyle = FILE_TYPE_COLORS[doc.ext] || FILE_TYPE_COLORS['PDF'];
            return (
              <div
                key={doc.id}
                style={{
                  display: 'grid', gridTemplateColumns: '1fr 160px 120px 100px 90px 80px', gap: '16px',
                  padding: '14px 24px', alignItems: 'center',
                  borderBottom: idx < filteredDocs.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  cursor: 'pointer', transition: 'background 0.15s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
              >
                {/* Name */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: typeStyle.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>
                    {FILE_ICONS[doc.ext]}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#f1f5f9', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{doc.name}</div>
                    <span style={{ padding: '1px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: 700, background: typeStyle.bg, color: typeStyle.color }}>{typeStyle.label}</span>
                  </div>
                  {doc.starred && <Star size={12} color="#f59e0b" fill="#f59e0b" style={{ flexShrink: 0 }} />}
                </div>

                {/* Folder */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden' }}>
                  <Folder size={12} color="#475569" />
                  <span style={{ fontSize: '12px', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{doc.folder}</span>
                </div>

                {/* Size */}
                <div style={{ fontSize: '12px', color: '#64748b' }}>{doc.size}</div>

                {/* Modified */}
                <div style={{ fontSize: '12px', color: '#64748b' }}>{doc.modified.replace('2026-', '')}</div>

                {/* Version */}
                <div>
                  <span style={{ padding: '2px 8px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, background: 'rgba(139,92,246,0.15)', color: '#8b5cf6' }}>
                    {doc.version}
                  </span>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end' }}>
                  <button style={{ padding: '5px', background: 'none', border: 'none', cursor: 'pointer', color: '#475569', borderRadius: '6px' }}><Eye size={14} /></button>
                  <button style={{ padding: '5px', background: 'none', border: 'none', cursor: 'pointer', color: '#475569', borderRadius: '6px' }}><Download size={14} /></button>
                  <button style={{ padding: '5px', background: 'none', border: 'none', cursor: 'pointer', color: '#475569', borderRadius: '6px' }}><MoreVertical size={14} /></button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tag Cloud */}
      <div className="glass-card" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)', background: '#0d1421', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <Tag size={18} color="#8b5cf6" />
          <h2 style={{ color: '#f1f5f9', fontSize: '16px', fontWeight: 700, margin: 0 }}>Browse by Tag</h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {TAGS.map(tag => (
            <button
              key={tag}
              style={{
                padding: '6px 14px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.05)', color: '#94a3b8', fontSize: '12px', fontWeight: 500,
                cursor: 'pointer', transition: 'all 0.15s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#8b5cf6'; (e.currentTarget as HTMLElement).style.color = '#8b5cf6'; (e.currentTarget as HTMLElement).style.background = 'rgba(139,92,246,0.1)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLElement).style.color = '#94a3b8'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'; }}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
