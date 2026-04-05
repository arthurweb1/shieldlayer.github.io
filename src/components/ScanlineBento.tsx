import React from 'react'

interface BentoCard {
  title: string
  body: string
  icon: React.ReactNode
  colSpan: string
}

function ShieldIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5E6AD2" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function ScaleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5E6AD2" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 3 21 3 21 8" />
      <line x1="4" y1="20" x2="21" y2="3" />
      <polyline points="21 16 21 21 16 21" />
      <line x1="15" y1="15" x2="21" y2="21" />
      <line x1="4" y1="4" x2="9" y2="9" />
      <path d="M3 6l3 6H3z" transform="translate(0 8)" />
      <path d="M15 6l3 6h-3z" transform="translate(3 8)" />
      <line x1="3" y1="20" x2="21" y2="20" />
    </svg>
  )
}

function ScalesIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5E6AD2" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="3" x2="12" y2="21" />
      <path d="M5 6l7-3 7 3" />
      <path d="M5 12l-2 5h4l-2-5z" />
      <path d="M19 12l-2 5h4l-2-5z" />
      <line x1="5" y1="17" x2="19" y2="17" />
    </svg>
  )
}

function DatabaseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5E6AD2" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  )
}

function FingerprintIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5E6AD2" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12C2 6.5 6.5 2 12 2a10 10 0 0 1 8 4" />
      <path d="M5 19.5C5.5 18 6 15 6 12c0-1.7.7-3.3 1.8-4.5" />
      <path d="M17.5 21C17 20 16 18 16 12c0-2.2-1.8-4-4-4s-4 1.8-4 4" />
      <path d="M12 12c0 3.7-1 7-3 9" />
      <path d="M12 12c0 2 .5 4 1.5 6" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5E6AD2" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function ChartBarIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5E6AD2" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
      <line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  )
}

const CARDS: BentoCard[] = [
  {
    title: 'Privacy Engine',
    body: 'Presidio NER pipeline. 47 entity types. Real-time [ENTITY_ID] substitution with RAM-Vault TTL-300 key storage.',
    icon: <ShieldIcon />,
    colSpan: 'col-span-12 md:col-span-6',
  },
  {
    title: 'Guardian Judge',
    body: 'EU AI Act Art. 5 / 10 / 12 enforcement. Non-compliant stream chunks intercepted and rewritten before client delivery.',
    icon: <ScalesIcon />,
    colSpan: 'col-span-12 md:col-span-6',
  },
  {
    title: 'Semantic Cache',
    body: 'FAISS vector cache. Semantically equivalent prompts resolved without upstream API calls. P99 <8ms cache hit.',
    icon: <DatabaseIcon />,
    colSpan: 'col-span-12 md:col-span-4',
  },
  {
    title: 'Forensic Audit',
    body: 'SHA-256 chained audit trail. Tamper-evident logs. GDPR Article 30 compliant processing records.',
    icon: <FingerprintIcon />,
    colSpan: 'col-span-12 md:col-span-4',
  },
  {
    title: "Dead-Man's Switch",
    body: 'Session keys auto-zero via ctypes.memset on TTL expiry or connection drop. No key persistence.',
    icon: <ClockIcon />,
    colSpan: 'col-span-12 md:col-span-4',
  },
  {
    title: 'Privacy Grade',
    body: 'Real-time risk scoring. CISO dashboard metrics. Quantified PII exposure reduction per session.',
    icon: <ChartBarIcon />,
    colSpan: 'col-span-12 md:col-span-6',
  },
]

function Card({ card }: { card: BentoCard }) {
  return (
    <div
      className={`scanline-card ${card.colSpan}`}
      style={{
        background: '#0a0a0c',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        borderRadius: '12px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
      }}
    >
      <div
        style={{
          width: '40px',
          height: '40px',
          background: 'rgba(94, 106, 210, 0.1)',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {card.icon}
      </div>
      <div>
        <h3
          style={{
            color: '#e2e2e6',
            fontWeight: 500,
            fontSize: '15px',
            margin: '0 0 6px',
            letterSpacing: '-0.01em',
          }}
        >
          {card.title}
        </h3>
        <p
          style={{
            color: '#6b7280',
            fontSize: '13.5px',
            lineHeight: 1.65,
            margin: 0,
          }}
        >
          {card.body}
        </p>
      </div>
    </div>
  )
}

export default function ScanlineBento() {
  return (
    <div
      className="grid grid-cols-12"
      style={{ gap: '12px' }}
    >
      {CARDS.map((card) => (
        <Card key={card.title} card={card} />
      ))}
    </div>
  )
}
