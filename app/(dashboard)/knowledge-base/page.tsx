'use client';

import { useState, useMemo } from 'react';
import {
  Search, Filter, BookOpen, Layers, Droplets, FlaskConical,
  Globe, ChevronDown, ChevronRight, Info, Star, Zap,
  Shield, CheckCircle, AlertCircle, ArrowUpDown, Tag,
  Microscope, Beaker, Network
} from 'lucide-react';

const hydrocolloids = [
  {
    id: 1,
    name: 'Xanthan Gum',
    eNumber: 'E415',
    type: 'Polysaccharide',
    source: 'Microbial',
    origin: '🦠',
    charge: 'Anionic',
    solubility: 'Cold/Hot water',
    gelForming: false,
    usageRange: '0.05–0.5%',
    viscosityRange: '1200–1600 cPs (1%)',
    pHStability: '3–10',
    thermoReversible: 'No',
    description: 'Produced by fermentation of Xanthomonas campestris. Exceptional pseudoplastic behaviour, outstanding stability across pH and temperature.',
    applications: ['Salad Dressings', 'Sauces', 'Bakery', 'Beverages', 'Ice Cream', 'Gluten-Free'],
    synergies: ['Guar Gum', 'LBG', 'Konjac'],
    regulatory: ['GRAS', 'EU', 'FSSAI', 'Halal'],
    color: '#8b5cf6',
    properties: {
      freezeThaw: 'Excellent',
      heatStability: 'Excellent',
      saltTolerance: 'High',
      shearRecovery: 'High',
    },
  },
  {
    id: 2,
    name: 'CMC',
    fullName: 'Carboxymethyl Cellulose',
    eNumber: 'E466',
    type: 'Polysaccharide',
    source: 'Synthetic',
    origin: '🏭',
    charge: 'Anionic',
    solubility: 'Cold water',
    gelForming: false,
    usageRange: '0.1–1.0%',
    viscosityRange: '800–3500 cPs (2%)',
    pHStability: '5–9',
    thermoReversible: 'No',
    description: 'Semi-synthetic cellulose derivative with high water-binding capacity. Widely used in food, pharma, and personal care.',
    applications: ['Ice Cream', 'Baked Goods', 'Beverages', 'Dairy Desserts'],
    synergies: ['Xanthan Gum', 'Carrageenan', 'Guar Gum'],
    regulatory: ['GRAS', 'EU', 'FSSAI'],
    color: '#06b6d4',
    properties: {
      freezeThaw: 'Good',
      heatStability: 'Good',
      saltTolerance: 'Medium',
      shearRecovery: 'Medium',
    },
  },
  {
    id: 3,
    name: 'Guar Gum',
    eNumber: 'E412',
    type: 'Polysaccharide',
    source: 'Plant',
    origin: '🌱',
    charge: 'Non-ionic',
    solubility: 'Cold water',
    gelForming: false,
    usageRange: '0.1–1.0%',
    viscosityRange: '3500–6000 cPs (1%)',
    pHStability: '4–10.5',
    thermoReversible: 'No',
    description: 'Galactomannan from Cyamopsis tetragonoloba seeds. Extremely high viscosity even at low concentrations, cost-effective thickener.',
    applications: ['Ice Cream', 'Noodles', 'Pet Food', 'Baked Goods', 'Beverages', 'Dairy'],
    synergies: ['Xanthan Gum', 'Carrageenan', 'CMC'],
    regulatory: ['GRAS', 'EU', 'FSSAI', 'Kosher'],
    color: '#10b981',
    properties: {
      freezeThaw: 'Poor',
      heatStability: 'Fair',
      saltTolerance: 'High',
      shearRecovery: 'Low',
    },
  },
  {
    id: 4,
    name: 'Carrageenan (κ)',
    fullName: 'Kappa-Carrageenan',
    eNumber: 'E407',
    type: 'Polysaccharide',
    source: 'Marine',
    origin: '🌊',
    charge: 'Anionic',
    solubility: 'Hot water (>70°C)',
    gelForming: true,
    usageRange: '0.02–0.5%',
    viscosityRange: 'Gelling (firm gel)',
    pHStability: '4–9',
    thermoReversible: 'Yes',
    description: 'Extracted from red seaweed Kappaphycus alvarezii. Forms strong, brittle, thermo-reversible gels in presence of K+ ions.',
    applications: ['Dairy Gels', 'Chocolate Milk', 'Ham/Meat', 'Pet Food', 'Water Jellies'],
    synergies: ['LBG', 'Konjac', 'Guar Gum'],
    regulatory: ['GRAS', 'EU', 'FSSAI'],
    color: '#06b6d4',
    properties: {
      freezeThaw: 'Poor',
      heatStability: 'Good (set)',
      saltTolerance: 'K+ enhances',
      shearRecovery: 'N/A (gel)',
    },
  },
  {
    id: 5,
    name: 'Pectin (HM)',
    fullName: 'High Methoxyl Pectin',
    eNumber: 'E440',
    type: 'Polysaccharide',
    source: 'Plant',
    origin: '🍋',
    charge: 'Anionic',
    solubility: 'Hot water',
    gelForming: true,
    usageRange: '0.1–1.5%',
    viscosityRange: 'Gelling (pH<3.5, >55% sugar)',
    pHStability: '2.5–4.5',
    thermoReversible: 'Yes',
    description: 'Extracted from citrus peel or apple pomace. Requires high sugar and low pH for gelling. Essential for jams, jellies, and fruit preparations.',
    applications: ['Jams & Jellies', 'Fruit Preparations', 'Yoghurt', 'Confectionery', 'Beverages'],
    synergies: ['CMC', 'Xanthan Gum'],
    regulatory: ['GRAS', 'EU', 'FSSAI', 'Kosher', 'Halal'],
    color: '#f59e0b',
    properties: {
      freezeThaw: 'Fair',
      heatStability: 'Fair',
      saltTolerance: 'Low',
      shearRecovery: 'N/A (gel)',
    },
  },
  {
    id: 6,
    name: 'Agar',
    fullName: 'Agar-Agar',
    eNumber: 'E406',
    type: 'Polysaccharide',
    source: 'Marine',
    origin: '🌊',
    charge: 'Non-ionic',
    solubility: 'Hot water (>85°C)',
    gelForming: true,
    usageRange: '0.1–3.0%',
    viscosityRange: 'Firm rigid gel at 0.5%',
    pHStability: '5–8',
    thermoReversible: 'Yes (sets 35–40°C)',
    description: 'From red algae (Gracilaria/Gelidium). Unique: melts at ~85°C but sets at 35°C. Extremely clear, firm, brittle gels. Vegetarian gelatin substitute.',
    applications: ['Confectionery', 'Microbiological Media', 'Desserts', 'Clarification', 'Asian Sweets'],
    synergies: ['LBG', 'Xanthan Gum'],
    regulatory: ['GRAS', 'EU', 'FSSAI', 'Kosher', 'Halal', 'Vegan'],
    color: '#8b5cf6',
    properties: {
      freezeThaw: 'Poor',
      heatStability: 'Excellent (set)',
      saltTolerance: 'High',
      shearRecovery: 'N/A (gel)',
    },
  },
  {
    id: 7,
    name: 'Gelatin',
    eNumber: '—',
    type: 'Protein',
    source: 'Animal',
    origin: '🐄',
    charge: 'Amphoteric',
    solubility: 'Warm water (>40°C)',
    gelForming: true,
    usageRange: '0.5–8.0%',
    viscosityRange: 'Soft–firm gel (bloom-dependent)',
    pHStability: '4–9',
    thermoReversible: 'Yes (~32°C)',
    description: 'Collagen hydrolysate from bovine/porcine sources. Unique melt-in-mouth property near body temperature. Gold standard for confectionery gels.',
    applications: ['Gummy Confectionery', 'Panna Cotta', 'Marshmallows', 'Capsules', 'Aspic'],
    synergies: ['Carrageenan', 'Pectin', 'Agar'],
    regulatory: ['GRAS', 'EU', 'FSSAI'],
    color: '#f43f5e',
    properties: {
      freezeThaw: 'Poor',
      heatStability: 'Melts >35°C',
      saltTolerance: 'Medium',
      shearRecovery: 'N/A (gel)',
    },
  },
  {
    id: 8,
    name: 'LBG',
    fullName: 'Locust Bean Gum',
    eNumber: 'E410',
    type: 'Polysaccharide',
    source: 'Plant',
    origin: '🌿',
    charge: 'Non-ionic',
    solubility: 'Hot water (>80°C)',
    gelForming: false,
    usageRange: '0.05–0.5%',
    viscosityRange: '1800–3500 cPs (1%)',
    pHStability: '3–11',
    thermoReversible: 'N/A',
    description: 'Galactomannan from Ceratonia siliqua. Synergistic with xanthan/carrageenan to form elastic gels. Superior freeze-thaw stability when combined.',
    applications: ['Ice Cream', 'Cream Cheese', 'Dairy Desserts', 'Pet Food', 'Meat Processing'],
    synergies: ['Xanthan Gum', 'Carrageenan (κ)', 'Agar'],
    regulatory: ['GRAS', 'EU', 'FSSAI', 'Kosher'],
    color: '#10b981',
    properties: {
      freezeThaw: 'Excellent (synergy)',
      heatStability: 'Good',
      saltTolerance: 'High',
      shearRecovery: 'Medium',
    },
  },
];

const comparisonProperties = [
  { key: 'eNumber', label: 'E-Number' },
  { key: 'charge', label: 'Charge' },
  { key: 'source', label: 'Source' },
  { key: 'solubility', label: 'Solubility' },
  { key: 'usageRange', label: 'Usage %' },
  { key: 'pHStability', label: 'pH Stability' },
  { key: 'thermoReversible', label: 'Thermo-Rev.' },
  { key: 'gelForming', label: 'Gel Forming' },
];

const typeFilters = ['All', 'Polysaccharide', 'Protein'];
const sourceFilters = ['All', 'Microbial', 'Plant', 'Marine', 'Animal', 'Synthetic'];
const functionFilters = ['All', 'Thickener', 'Gelling', 'Stabilizer'];

export default function KnowledgeBasePage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [functionFilter, setFunctionFilter] = useState('All');
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [showComparison, setShowComparison] = useState(false);

  const filtered = useMemo(() => {
    return hydrocolloids.filter((h) => {
      const matchSearch =
        h.name.toLowerCase().includes(search.toLowerCase()) ||
        (h.fullName || '').toLowerCase().includes(search.toLowerCase()) ||
        h.eNumber.toLowerCase().includes(search.toLowerCase()) ||
        h.applications.some((a) => a.toLowerCase().includes(search.toLowerCase()));
      const matchType = typeFilter === 'All' || h.type === typeFilter;
      const matchSource = sourceFilter === 'All' || h.source === sourceFilter;
      const matchFunction =
        functionFilter === 'All' ||
        (functionFilter === 'Gelling' && h.gelForming) ||
        (functionFilter === 'Thickener' && !h.gelForming) ||
        functionFilter === 'Stabilizer';
      return matchSearch && matchType && matchSource && matchFunction;
    });
  }, [search, typeFilter, sourceFilter, functionFilter]);

  return (
    <div style={{ minHeight: '100vh', background: '#0a0f1e', padding: '32px 24px' }}>
      {/* Hero */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
          <div style={{
            width: '52px', height: '52px', borderRadius: '14px',
            background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <BookOpen size={26} color="#fff" />
          </div>
          <div>
            <h1 className="gradient-text-brand" style={{ fontSize: '28px', fontWeight: 800, margin: 0 }}>
              Hydrocolloid Knowledge Base
            </h1>
            <p style={{ color: '#64748b', margin: '4px 0 0', fontSize: '14px' }}>
              8 hydrocolloids &nbsp;·&nbsp; 24 applications &nbsp;·&nbsp; Complete reference
            </p>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {['GRAS Certified', 'EU Approved', 'FSSAI Listed', 'ISO 22000'].map((badge) => (
              <span key={badge} style={{
                padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 600,
                background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)',
                color: '#10b981',
              }}>{badge}</span>
            ))}
          </div>
        </div>

        {/* Synergy Map Note */}
        <div style={{
          padding: '12px 18px', borderRadius: '10px',
          background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)',
          display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0',
        }}>
          <Network size={16} color="#8b5cf6" />
          <span style={{ color: '#a78bfa', fontSize: '13px', fontWeight: 500 }}>
            Synergy Map: Xanthan ↔ Guar · Xanthan ↔ LBG · Carrageenan κ ↔ LBG · Agar ↔ LBG · Gelatin ↔ Pectin
          </span>
        </div>
      </div>

      {/* Search + Filters */}
      <div style={{
        background: 'rgba(13,20,33,0.9)', border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '14px', padding: '20px', marginBottom: '28px',
        display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center',
      }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
          <Search size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, E-number, application..."
            style={{
              width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              color: '#f1f5f9', fontSize: '14px', outline: 'none', boxSizing: 'border-box',
            }}
          />
        </div>
        {[
          { label: 'Type', options: typeFilters, value: typeFilter, setter: setTypeFilter },
          { label: 'Source', options: sourceFilters, value: sourceFilter, setter: setSourceFilter },
          { label: 'Function', options: functionFilters, value: functionFilter, setter: setFunctionFilter },
        ].map(({ label, options, value, setter }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#64748b', fontSize: '13px', whiteSpace: 'nowrap' }}>{label}:</span>
            <select
              value={value}
              onChange={(e) => setter(e.target.value)}
              style={{
                padding: '8px 28px 8px 12px', borderRadius: '8px',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                color: '#f1f5f9', fontSize: '13px', cursor: 'pointer', outline: 'none',
              }}
            >
              {options.map((o) => <option key={o} value={o} style={{ background: '#0d1421' }}>{o}</option>)}
            </select>
          </div>
        ))}
        <button
          onClick={() => setShowComparison(!showComparison)}
          style={{
            padding: '9px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: 600,
            fontSize: '13px', display: 'flex', alignItems: 'center', gap: '7px',
            background: showComparison ? 'rgba(6,182,212,0.15)' : 'rgba(255,255,255,0.04)',
            border: `1px solid ${showComparison ? 'rgba(6,182,212,0.4)' : 'rgba(255,255,255,0.08)'}`,
            color: showComparison ? '#06b6d4' : '#94a3b8',
          }}
        >
          <ArrowUpDown size={14} />
          Compare Matrix
        </button>
        <span style={{ color: '#64748b', fontSize: '13px', marginLeft: 'auto' }}>
          Showing {filtered.length} of {hydrocolloids.length}
        </span>
      </div>

      {/* Hydrocolloid Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
        gap: '20px',
        marginBottom: '36px',
      }}>
        {filtered.map((h) => {
          const isExpanded = expandedCard === h.id;
          return (
            <div
              key={h.id}
              className="glass-card"
              style={{
                borderRadius: '16px', overflow: 'hidden',
                border: `1px solid rgba(255,255,255,0.06)`,
                transition: 'all 0.2s ease',
              }}
            >
              {/* Card Header */}
              <div style={{
                padding: '20px 20px 16px',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                background: `linear-gradient(135deg, ${h.color}10, transparent)`,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                      <span style={{ fontSize: '20px' }}>{h.origin}</span>
                      <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#f1f5f9' }}>
                        {h.name}
                      </h3>
                    </div>
                    {h.fullName && (
                      <p style={{ margin: '0 0 8px', fontSize: '12px', color: '#64748b' }}>{h.fullName}</p>
                    )}
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{
                        padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 700,
                        background: 'rgba(255,255,255,0.08)', color: '#cbd5e1',
                      }}>{h.eNumber}</span>
                      <span style={{
                        padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600,
                        background: h.type === 'Polysaccharide' ? 'rgba(139,92,246,0.15)' : 'rgba(245,158,11,0.15)',
                        color: h.type === 'Polysaccharide' ? '#a78bfa' : '#fbbf24',
                        border: `1px solid ${h.type === 'Polysaccharide' ? 'rgba(139,92,246,0.3)' : 'rgba(245,158,11,0.3)'}`,
                      }}>{h.type}</span>
                      <span style={{
                        padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600,
                        background: 'rgba(6,182,212,0.1)', color: '#67e8f9',
                        border: '1px solid rgba(6,182,212,0.2)',
                      }}>{h.source}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      padding: '6px 12px', borderRadius: '8px',
                      background: h.gelForming ? 'rgba(139,92,246,0.15)' : 'rgba(6,182,212,0.1)',
                      border: `1px solid ${h.gelForming ? 'rgba(139,92,246,0.3)' : 'rgba(6,182,212,0.2)'}`,
                    }}>
                      <span style={{
                        fontSize: '11px', fontWeight: 600,
                        color: h.gelForming ? '#a78bfa' : '#06b6d4',
                      }}>{h.gelForming ? '🫙 Gelling' : '🌊 Thickener'}</span>
                    </div>
                    <p style={{ margin: '8px 0 0', fontSize: '12px', color: '#64748b' }}>Usage: {h.usageRange}</p>
                  </div>
                </div>
              </div>

              {/* Properties Pills */}
              <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                  {[
                    { label: 'Charge', value: h.charge, color: h.charge === 'Anionic' ? '#f43f5e' : h.charge === 'Non-ionic' ? '#10b981' : '#f59e0b' },
                    { label: 'Solubility', value: h.solubility, color: '#06b6d4' },
                    { label: 'pH', value: h.pHStability, color: '#8b5cf6' },
                  ].map(({ label, value, color }) => (
                    <div key={label} style={{
                      padding: '5px 10px', borderRadius: '8px', background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}>
                      <span style={{ fontSize: '10px', color: '#64748b', display: 'block' }}>{label}</span>
                      <span style={{ fontSize: '12px', fontWeight: 600, color }}>{value}</span>
                    </div>
                  ))}
                </div>
                <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8', lineHeight: 1.5 }}>
                  {h.description}
                </p>
              </div>

              {/* Applications */}
              <div style={{ padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <p style={{ margin: '0 0 8px', fontSize: '11px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Applications</p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {h.applications.slice(0, 4).map((app) => (
                    <span key={app} style={{
                      padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 500,
                      background: 'rgba(255,255,255,0.06)', color: '#cbd5e1',
                    }}>{app}</span>
                  ))}
                  {h.applications.length > 4 && (
                    <span style={{ padding: '4px 10px', borderRadius: '6px', fontSize: '11px', color: '#64748b' }}>
                      +{h.applications.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              {/* Synergies */}
              <div style={{ padding: '12px 20px', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <p style={{ margin: '0 0 8px', fontSize: '11px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                  <Zap size={11} style={{ display: 'inline', marginRight: '4px', color: '#f59e0b' }} />
                  Synergies
                </p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {h.synergies.map((s) => (
                    <span key={s} style={{
                      padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 500,
                      background: 'rgba(245,158,11,0.08)', color: '#fbbf24',
                      border: '1px solid rgba(245,158,11,0.2)',
                    }}>⚡ {s}</span>
                  ))}
                </div>
              </div>

              {/* Regulatory + Expand */}
              <div style={{ padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {h.regulatory.map((r) => (
                    <span key={r} style={{
                      padding: '3px 8px', borderRadius: '5px', fontSize: '10px', fontWeight: 700,
                      background: 'rgba(16,185,129,0.12)', color: '#10b981',
                      border: '1px solid rgba(16,185,129,0.25)',
                    }}>{r}</span>
                  ))}
                </div>
                <button
                  onClick={() => setExpandedCard(isExpanded ? null : h.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px',
                    borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: 600,
                    background: 'rgba(6,182,212,0.08)', border: '1px solid rgba(6,182,212,0.2)',
                    color: '#06b6d4',
                  }}
                >
                  {isExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                  {isExpanded ? 'Less' : 'Detail'}
                </button>
              </div>

              {/* Expanded Detail Table */}
              {isExpanded && (
                <div style={{ padding: '0 20px 16px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  <p style={{ margin: '14px 0 10px', fontSize: '11px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                    Quick Property Reference
                  </p>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                    <tbody>
                      {[
                        ['Viscosity Range', h.viscosityRange],
                        ['Freeze-Thaw Stability', h.properties.freezeThaw],
                        ['Heat Stability', h.properties.heatStability],
                        ['Salt Tolerance', h.properties.saltTolerance],
                        ['Shear Recovery', h.properties.shearRecovery],
                        ['Thermo-Reversible', h.thermoReversible],
                      ].map(([param, val]) => (
                        <tr key={param} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                          <td style={{ padding: '7px 0', color: '#64748b', width: '48%' }}>{param}</td>
                          <td style={{ padding: '7px 0', color: '#f1f5f9', fontWeight: 500 }}>{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Comparison Matrix */}
      {showComparison && (
        <div style={{
          background: 'rgba(13,20,33,0.9)', border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '16px', padding: '24px', marginBottom: '32px', overflowX: 'auto',
        }}>
          <h3 style={{ margin: '0 0 20px', fontSize: '16px', fontWeight: 700, color: '#f1f5f9', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ArrowUpDown size={16} color="#06b6d4" />
            Property Comparison Matrix — All 8 Hydrocolloids
          </h3>
          <table className="data-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', minWidth: '900px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <th style={{ padding: '10px 14px', textAlign: 'left', color: '#64748b', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase' }}>Hydrocolloid</th>
                {comparisonProperties.map((p) => (
                  <th key={p.key} style={{ padding: '10px 12px', textAlign: 'left', color: '#64748b', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{p.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {hydrocolloids.map((h, idx) => (
                <tr
                  key={h.id}
                  style={{
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                    background: idx % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent',
                  }}
                >
                  <td style={{ padding: '10px 14px', fontWeight: 600, color: '#f1f5f9', whiteSpace: 'nowrap' }}>
                    <span style={{ marginRight: '6px' }}>{h.origin}</span>{h.name}
                  </td>
                  {comparisonProperties.map((p) => {
                    const val = p.key === 'gelForming' ? (h.gelForming ? '✅ Yes' : '❌ No') : (h as any)[p.key];
                    return (
                      <td key={p.key} style={{ padding: '10px 12px', color: '#94a3b8' }}>{val}</td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Stats Footer */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px',
      }}>
        {[
          { label: 'Hydrocolloids', value: '8', icon: <FlaskConical size={18} color="#8b5cf6" />, color: '#8b5cf6' },
          { label: 'Applications Covered', value: '24+', icon: <Layers size={18} color="#06b6d4" />, color: '#06b6d4' },
          { label: 'Regulatory Certifications', value: '6', icon: <Shield size={18} color="#10b981" />, color: '#10b981' },
          { label: 'Synergy Pairs Mapped', value: '12', icon: <Network size={18} color="#f59e0b" />, color: '#f59e0b' },
        ].map((stat) => (
          <div key={stat.label} className="kpi-card" style={{
            padding: '18px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '14px',
          }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '10px',
              background: `${stat.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{stat.icon}</div>
            <div>
              <p style={{ margin: 0, fontSize: '22px', fontWeight: 800, color: '#f1f5f9' }}>{stat.value}</p>
              <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
