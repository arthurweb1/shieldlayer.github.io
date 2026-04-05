'use client'

import React from 'react'

type Tier = {
  name: string
  price: string
  priceNote?: string
  highlight?: boolean
  cta: string
  features: string[]
}

const TIERS: Tier[] = [
  {
    name: 'Open',
    price: 'Free',
    priceNote: 'forever',
    cta: 'Deploy Free',
    features: [
      '10,000 requests / month',
      'Presidio PII masking (15 entity types)',
      'Basic Guardian compliance check',
      'Community support',
    ],
  },
  {
    name: 'Pro',
    price: '$49',
    priceNote: '/ month',
    highlight: true,
    cta: 'Start Pro Trial',
    features: [
      '500,000 requests / month',
      'Full 47-entity Presidio NER',
      'Semantic Cache (FAISS)',
      'Guardian Judge — Art 5/10/12',
      '5 projects',
      'Email support',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    priceNote: 'pricing',
    cta: 'Contact Sales',
    features: [
      'Unlimited requests',
      "Dead-Man's Switch session keys",
      'SHA-256 Forensic Audit Trail',
      'CISO Privacy-Grade Dashboard',
      'On-premise deployment option',
      'SLA + dedicated support',
      'Custom data residency (EU/US)',
    ],
  },
]

export default function PricingSection() {
  return (
    <div>
      {/* Section heading */}
      <div style={{ marginBottom: '56px', textAlign: 'center' }}>
        <h2
          style={{
            fontSize: 'clamp(24px, 4vw, 42px)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: '#e2e2e6',
            margin: '0 0 12px',
            lineHeight: 1.1,
          }}
        >
          Transparent pricing.
        </h2>
        <p
          style={{
            color: '#6b7280',
            fontSize: '16px',
            lineHeight: 1.65,
            margin: 0,
          }}
        >
          Start free. Scale when you need to.
        </p>
      </div>

      {/* Cards grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          alignItems: 'start',
        }}
      >
        {TIERS.map((tier) => (
          <PricingCard key={tier.name} tier={tier} />
        ))}
      </div>
    </div>
  )
}

function PricingCard({ tier }: { tier: Tier }) {
  return (
    <div
      style={{
        background: '#0a0a0c',
        border: tier.highlight
          ? '1px solid #5E6AD2'
          : '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '12px',
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        position: 'relative',
      }}
    >
      {/* Most Popular pill */}
      {tier.highlight && (
        <div
          style={{
            position: 'absolute',
            top: '-12px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#5E6AD2',
            color: '#fff',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.04em',
            padding: '3px 12px',
            borderRadius: '100px',
            whiteSpace: 'nowrap',
          }}
        >
          Most Popular
        </div>
      )}

      {/* Name + price */}
      <div>
        <div
          style={{
            fontSize: '13px',
            fontWeight: 500,
            color: tier.highlight ? '#818cf8' : '#6b7280',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}
        >
          {tier.name}
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
          <span
            style={{
              fontSize: 'clamp(32px, 4vw, 44px)',
              fontWeight: 700,
              color: '#e2e2e6',
              letterSpacing: '-0.04em',
              lineHeight: 1,
            }}
          >
            {tier.price}
          </span>
          {tier.priceNote && (
            <span style={{ fontSize: '14px', color: '#6b7280' }}>
              {tier.priceNote}
            </span>
          )}
        </div>
      </div>

      {/* Feature list */}
      <ul
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          flex: 1,
        }}
      >
        {tier.features.map((f) => (
          <li
            key={f}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              fontSize: '14px',
              color: '#9ca3af',
              lineHeight: 1.5,
            }}
          >
            <CheckIcon />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <CtaButton highlight={tier.highlight ?? false} label={tier.cta} />
    </div>
  )
}

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0, marginTop: '1px' }}
    >
      <path
        d="M3 8.5L6.5 12L13 5"
        stroke="#5E6AD2"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CtaButton({ highlight, label }: { highlight: boolean; label: string }) {
  const filled: React.CSSProperties = {
    display: 'block',
    width: '100%',
    textAlign: 'center',
    background: '#5E6AD2',
    color: '#fff',
    fontSize: '14px',
    fontWeight: 500,
    padding: '11px 24px',
    borderRadius: '8px',
    textDecoration: 'none',
    letterSpacing: '-0.01em',
    transition: 'opacity 0.15s ease',
    cursor: 'pointer',
  }

  const ghost: React.CSSProperties = {
    display: 'block',
    width: '100%',
    textAlign: 'center',
    background: 'transparent',
    color: '#e2e2e6',
    fontSize: '14px',
    fontWeight: 500,
    padding: '11px 24px',
    borderRadius: '8px',
    textDecoration: 'none',
    letterSpacing: '-0.01em',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    transition: 'opacity 0.15s ease, border-color 0.15s ease',
    cursor: 'pointer',
  }

  return (
    <a
      href="#"
      style={highlight ? filled : ghost}
      onMouseEnter={(e) => {
        ;(e.currentTarget as HTMLAnchorElement).style.opacity = '0.82'
      }}
      onMouseLeave={(e) => {
        ;(e.currentTarget as HTMLAnchorElement).style.opacity = '1'
      }}
    >
      {label}
    </a>
  )
}
