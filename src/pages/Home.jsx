import { useNavigate } from 'react-router-dom';
import { moduleConfig } from '../App';

/* ── per-module metadata (concepts, icons, read estimate) ── */
const moduleDetails = {
  abap: {
    icon: '⚙',
    readEst: '~3.5h read',
    subtitle: 'Core Language',
    concepts: [
      'Data Types & Inline Declarations',
      'Internal Tables & Table Expressions',
      'OO ABAP: Inheritance, Interfaces, Events',
      'Modern ABAP SQL with CTEs',
      'Unit Testing with CL_ABAP_TESTDOUBLE',
    ],
  },
  cds: {
    icon: '◆',
    readEst: '~3h read',
    subtitle: 'Core Data Services',
    concepts: [
      'View Entities vs Classic CDS Views',
      'Associations, Joins & Path Expressions',
      '@UI, @Semantics, @ObjectModel Annotations',
      'AMDP Table Functions & SQLScript',
      'Access Control (DCL) & PFCG Aspects',
    ],
  },
  rap: {
    icon: '▶',
    readEst: '~4h read',
    subtitle: 'RESTful Application Programming',
    concepts: [
      'Managed vs Unmanaged Business Objects',
      'BDEF: All Keywords & Feature Control',
      'Determinations, Validations & Actions',
      'Draft Handling & EML Testing',
      'RAP Authorization & Numbering',
    ],
  },
  odata: {
    icon: '◉',
    readEst: '~3h read',
    subtitle: 'V2 & V4 Services',
    concepts: [
      'V2 MPC & DPC Classes Deep Dive',
      'OData V4 Advantages & Lambda Operators',
      '$apply Aggregation & Nested $expand',
      'Batch Requests with Content-ID',
      'ETag-based Optimistic Locking',
    ],
  },
  fiori: {
    icon: '✦',
    readEst: '~2.5h read',
    subtitle: 'Design & Configuration',
    concepts: [
      'All Floorplans: LROP, ALP, OVP, Worklist',
      '@UI Annotations Complete Reference',
      'Fiori Elements Extensibility',
      'Launchpad Admin: Catalogs, Tiles, Spaces',
      'Fiori on BTP vs On-Premise',
    ],
  },
  ui5: {
    icon: '◻',
    readEst: '~4h read',
    subtitle: 'OpenUI5 Development',
    concepts: [
      'MVC Architecture & Component Lifecycle',
      'OData V4 Model: Batch, ETag, Actions',
      'Data Binding: Property, Aggregation, Expression',
      'Custom Controls with Renderer API',
      'OPA5 Testing with Page Object Pattern',
    ],
  },
};

const LEARNING_PATH = [
  { mod: 'abap',  num: '01', label: 'ABAP Core' },
  { mod: 'cds',   num: '02', label: 'CDS + HANA' },
  { mod: 'rap',   num: '03', label: 'RAP BOs' },
  { mod: 'odata', num: '04', label: 'OData' },
  { mod: 'fiori', num: '05', label: 'Fiori UX' },
  { mod: 'ui5',   num: '06', label: 'UI5 Dev' },
];

const TCODES = [
  { code: 'SE80',                  desc: 'Object Navigator (ABAP Workbench)' },
  { code: 'SE11',                  desc: 'Data Dictionary (tables, types, domains)' },
  { code: 'SE37',                  desc: 'Function Builder — create/edit FMs' },
  { code: 'SE24',                  desc: 'Class Builder — global ABAP classes' },
  { code: 'SE38',                  desc: 'ABAP Editor — programs & reports' },
  { code: 'ST05',                  desc: 'Performance trace — SQL/RFC analysis' },
  { code: 'SM30',                  desc: 'Table View Maintenance' },
  { code: 'SM50',                  desc: 'Process Overview — active work processes' },
  { code: 'STRUST',                desc: 'Trust Manager — SSL certificates' },
  { code: 'SMICM',                 desc: 'ICM Monitor — HTTP/HTTPS connections' },
  { code: '/IWFND/MAINT_SERVICE',  desc: 'OData service activation (Gateway)' },
  { code: '/IWBEP/REG_SERVICE',    desc: 'OData backend service registration' },
  { code: '/IWFND/ERROR_LOG',      desc: 'OData Gateway error log' },
  { code: '/IWFND/GW_CLIENT',      desc: 'OData service testing client' },
  { code: '/UI5/APP_INDEX_CALC',   desc: 'Recalculate SAPUI5 app index (BSP)' },
  { code: '/UI2/FLPD_CONF',        desc: 'Fiori Launchpad Designer (customer)' },
  { code: 'SU01',                  desc: 'User Maintenance' },
  { code: 'PFCG',                  desc: 'Role Maintenance — authorization objects' },
];

/* ── CSS variable map so card accents match the original palette ── */
const COLOR_VARS = `
  :root {
    --mod-abap:  #F0A500;
    --mod-cds:   #1ABC9C;
    --mod-rap:   #00C8FF;
    --mod-odata: #2ECC71;
    --mod-fiori: #9B59B6;
    --mod-ui5:   #0070F2;
  }
`;

export default function Home() {
  const navigate = useNavigate();

  /* Build a quick lookup: id -> color */
  const colorOf = (id) => moduleConfig.find((m) => m.id === id)?.color ?? '#888';

  return (
    <>
      {/* Inject CSS custom-property overrides */}
      <style>{COLOR_VARS}</style>

      <div className="home-main">

        {/* ── HERO ─────────────────────────────────────────── */}
        <section className="hero" style={{ paddingTop: '3rem' }}>
          <div className="hero-eyebrow">SAP Technical Consultant Series</div>
          <h1>SAP Technical Consultant — Complete Reference</h1>
          <p>
            From CDS to RAP, OData to UI5 — everything a senior SAP developer needs in one structured
            reference. S/4HANA 2023 · BTP ABAP Environment · ABAP 7.58
          </p>
          <hr className="hero-rule" />

          {/* Stats row */}
          <div className="hero-stats">
            {[
              { num: '6',    label: 'Modules' },
              { num: '62',   label: 'Chapters' },
              { num: '180+', label: 'Code Examples' },
              { num: '~18h', label: 'Estimated Read' },
            ].map(({ num, label }) => (
              <div key={label} style={{ textAlign: 'left' }}>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', fontWeight: 700 }}>
                  {num}
                </div>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', opacity: 0.6 }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── LEARNING PATH ────────────────────────────────── */}
        <section style={{ margin: '3rem 0 2rem' }}>
          <div
            className="section-eyebrow"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              opacity: 0.55,
              marginBottom: '0.5rem',
            }}
          >
            Recommended Learning Path
          </div>
          <h2 className="section-title" style={{ border: 'none', padding: 0, marginBottom: '0.75rem' }}>
            ABAP → CDS → RAP → OData → Fiori → UI5
          </h2>
          <p style={{ marginBottom: '1.5rem' }}>
            Follow this sequence to build competency from language fundamentals to full-stack Fiori development.
          </p>

          {/* Path diagram */}
          <div
            className="learning-path"
            style={{ overflowX: 'auto' }}
          >
            <div
              className="path-diagram"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 'max-content' }}
            >
              {LEARNING_PATH.map((node, idx) => {
                const color = colorOf(node.mod);
                return (
                  <span key={node.mod} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      onClick={() => navigate(`/${node.mod}`)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.5rem',
                      }}
                    >
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: '50%',
                          border: `2px solid ${color}`,
                          color: color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: "'JetBrains Mono', monospace",
                          fontWeight: 700,
                          fontSize: '0.85rem',
                        }}
                      >
                        {node.num}
                      </div>
                      <div style={{ color: color, fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                        {node.label}
                      </div>
                    </button>
                    {idx < LEARNING_PATH.length - 1 && (
                      <span style={{ color: 'var(--text-3, #666)', fontSize: '1.1rem', marginBottom: '1.2rem' }}>→</span>
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── MODULE CARDS GRID ────────────────────────────── */}
        <section style={{ margin: '3rem 0' }}>
          <div
            className="section-eyebrow"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              opacity: 0.55,
              marginBottom: '0.5rem',
            }}
          >
            Modules
          </div>
          <h2 className="section-title">Select a Module</h2>

          <div className="module-cards-grid">
            {moduleConfig.map((mod) => {
              const detail = moduleDetails[mod.id];
              if (!detail) return null;
              return (
                <div
                  key={mod.id}
                  className="module-card"
                  style={{ '--mc': mod.color }}
                >
                  {/* Card header */}
                  <div className="module-card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <div className="module-card-icon" style={{ fontSize: '1.5rem' }}>{detail.icon}</div>
                    <div className="module-card-meta" style={{ textAlign: 'right', fontSize: '0.72rem', opacity: 0.65 }}>
                      <div className="topics">{mod.chapters} chapters</div>
                      <div className="read-est">{detail.readEst}</div>
                    </div>
                  </div>

                  {/* Title block */}
                  <div style={{ marginBottom: '0.75rem' }}>
                    <div className="module-card-title" style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.1rem' }}>
                      {mod.label}
                    </div>
                    <div className="module-card-subtitle" style={{ color: mod.color, fontSize: '0.8rem' }}>
                      {detail.subtitle}
                    </div>
                  </div>

                  {/* Concept list */}
                  <div className="module-card-concepts" style={{ marginBottom: '1rem' }}>
                    {detail.concepts.map((c) => (
                      <div
                        key={c}
                        className="concept-item"
                        style={{ fontSize: '0.78rem', padding: '0.2rem 0', borderBottom: '1px solid rgba(128,128,128,0.15)' }}
                      >
                        {c}
                      </div>
                    ))}
                  </div>

                  {/* Open module link */}
                  <button
                    className="module-card-link"
                    onClick={() => navigate(mod.path)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: mod.color,
                      fontWeight: 600,
                      fontSize: '0.85rem',
                      padding: 0,
                      textAlign: 'left',
                    }}
                  >
                    Open Module →
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── QUICK REFERENCE — Transaction Codes ─────────── */}
        <section style={{ margin: '3rem 0' }}>
          <div
            className="section-eyebrow"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.72rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              opacity: 0.55,
              marginBottom: '0.5rem',
            }}
          >
            Quick Reference
          </div>
          <h2 className="section-title">Transaction Codes &amp; Shortcuts</h2>

          <div
            className="quick-ref-card"
            style={{
              background: 'var(--bg-surface, #0d1b2e)',
              border: '1px solid var(--border, rgba(255,255,255,0.08))',
              borderRadius: '0.75rem',
              padding: '1.5rem',
            }}
          >
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border, rgba(255,255,255,0.08))' }}>
              Transaction Codes
            </h3>

            {/* Monospace code block grid */}
            <pre
              style={{
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                fontSize: '0.78rem',
                lineHeight: 1.7,
                margin: 0,
                whiteSpace: 'pre',
                overflowX: 'auto',
                background: 'var(--bg-raised, rgba(0,0,0,0.25))',
                border: '1px solid var(--border, rgba(255,255,255,0.06))',
                borderRadius: '0.5rem',
                padding: '1rem 1.25rem',
              }}
            >
              {TCODES.map(({ code, desc }) => (
                <span key={code} style={{ display: 'block' }}>
                  <span style={{ color: 'var(--accent, #00C8FF)', fontWeight: 600, display: 'inline-block', minWidth: '26ch' }}>
                    {code}
                  </span>
                  <span style={{ color: 'var(--text-2, #a0b4c8)' }}>{desc}</span>
                </span>
              ))}
            </pre>
          </div>
        </section>

      </div>
    </>
  );
}
