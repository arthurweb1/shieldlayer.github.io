'use client'

import { useEffect, useRef, useState } from 'react'

type MaskRule = {
  pattern: RegExp
  label: string
}

const MASK_RULES: MaskRule[] = [
  { pattern: /[\w.+\-]+@[\w\-]+\.[a-z]{2,}/gi, label: 'EMAIL' },
  { pattern: /(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/g, label: 'PHONE' },
  { pattern: /\b\d{4}[\s-]\d{4}[\s-]\d{4}[\s-]\d{4}\b/g, label: 'CREDIT_CARD' },
  { pattern: /\b\d{3}-\d{2}-\d{4}\b/g, label: 'US_SSN' },
  { pattern: /\b(\d{1,3}\.){3}\d{1,3}\b/g, label: 'IP_ADDRESS' },
  { pattern: /\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/gi, label: 'LOCATION' },
]

function toHex(n: number): string {
  return n.toString(16).padStart(4, '0')
}

type MaskedSegment =
  | { kind: 'text'; value: string }
  | { kind: 'token'; label: string; hex: string }

function applyMasking(input: string): { segments: MaskedSegment[]; count: number } {
  type Span = { start: number; end: number; label: string }
  const spans: Span[] = []

  for (const rule of MASK_RULES) {
    const re = new RegExp(rule.pattern.source, rule.pattern.flags)
    let m: RegExpExecArray | null
    while ((m = re.exec(input)) !== null) {
      spans.push({ start: m.index, end: m.index + m[0].length, label: rule.label })
    }
  }

  // Sort by start, resolve overlaps (first wins)
  spans.sort((a, b) => a.start - b.start)
  const merged: Span[] = []
  let cursor = 0
  for (const span of spans) {
    if (span.start < cursor) continue
    merged.push(span)
    cursor = span.end
  }

  const segments: MaskedSegment[] = []
  let pos = 0
  let counter = 0
  for (const span of merged) {
    if (span.start > pos) {
      segments.push({ kind: 'text', value: input.slice(pos, span.start) })
    }
    segments.push({ kind: 'token', label: span.label, hex: toHex(counter) })
    counter += 1
    pos = span.end
  }
  if (pos < input.length) {
    segments.push({ kind: 'text', value: input.slice(pos) })
  }

  return { segments, count: merged.length }
}

export default function LiveDemoChat() {
  const [input, setInput] = useState('')
  const [masked, setMasked] = useState<{ segments: MaskedSegment[]; count: number }>({
    segments: [],
    count: 0,
  })
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      if (input.trim() === '') {
        setMasked({ segments: [], count: 0 })
      } else {
        setMasked(applyMasking(input))
      }
    }, 80)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [input])

  const isEmpty = input.trim() === ''

  return (
    <div>
      {/* Section heading */}
      <div style={{ marginBottom: '48px', textAlign: 'center' }}>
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
          See it work.
        </h2>
        <p
          style={{
            color: '#6b7280',
            fontSize: '16px',
            lineHeight: 1.65,
            margin: 0,
          }}
        >
          Paste any text. Watch PII vanish before it reaches the model.
        </p>
      </div>

      {/* Split panel */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '0',
          background: '#0a0a0c',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          overflow: 'hidden',
        }}
      >
        {/* Left panel */}
        <div
          style={{
            borderRight: '1px solid rgba(255, 255, 255, 0.06)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <PanelHeader
            label="Your input"
            icon={<LockOpenIcon />}
            iconColor="#6b7280"
          />
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type anything — try 'Call me at +1-555-0134 or email sarah@company.com'"
            style={{
              flex: 1,
              minHeight: '200px',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              resize: 'none',
              padding: '16px 20px',
              fontFamily: 'monospace',
              fontSize: '13px',
              color: '#e2e2e6',
              lineHeight: 1.7,
            }}
          />
        </div>

        {/* Right panel */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <PanelHeader
            label="Gateway output"
            icon={<LockClosedIcon />}
            iconColor="#5E6AD2"
          />
          <div
            style={{
              flex: 1,
              minHeight: '200px',
              padding: '16px 20px',
              fontFamily: 'monospace',
              fontSize: '13px',
              lineHeight: 1.7,
              color: '#6b7280',
              wordBreak: 'break-word',
            }}
          >
            {isEmpty ? (
              <span style={{ color: '#374151' }}>Masked output appears here...</span>
            ) : (
              masked.segments.map((seg, i) => {
                if (seg.kind === 'text') {
                  return (
                    <span key={i} style={{ color: '#e2e2e6' }}>
                      {seg.value}
                    </span>
                  )
                }
                return (
                  <span
                    key={i}
                    style={{
                      background: 'rgba(94, 106, 210, 0.15)',
                      color: '#5E6AD2',
                      fontFamily: 'monospace',
                      padding: '1px 4px',
                      borderRadius: '3px',
                    }}
                  >
                    [{seg.label}_{seg.hex}]
                  </span>
                )
              })
            )}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div
        style={{
          marginTop: '16px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <span style={{ fontSize: '13px', color: '#4b5563' }}>
          {masked.count} {masked.count === 1 ? 'entity' : 'entities'} detected &middot; Protected by Presidio NER
        </span>
        <span style={{ fontSize: '12px', color: '#374151' }}>
          This is a client-side demo. The gateway processes all 47 entity types server-side.
        </span>
      </div>
    </div>
  )
}

function PanelHeader({
  label,
  icon,
  iconColor,
}: {
  label: string
  icon: React.ReactNode
  iconColor: string
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '12px 20px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      }}
    >
      <span style={{ color: iconColor, display: 'flex', alignItems: 'center' }}>
        {icon}
      </span>
      <span style={{ fontSize: '12px', fontWeight: 500, color: '#6b7280' }}>
        {label}
      </span>
    </div>
  )
}

function LockOpenIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 9.9-1" />
    </svg>
  )
}

function LockClosedIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}
