'use client'

import React from 'react'

type DocCard = {
  title: string
  lines: string[]
}

const CARDS: DocCard[] = [
  {
    title: 'Quick Start',
    lines: [
      '# 1. Point base_url at the gateway',
      'client = OpenAI(',
      '    base_url="http://localhost:8000/v1",',
      '    api_key="your-key"',
      ')',
      '# 2. All requests now proxied, masked, audited',
    ],
  },
  {
    title: 'PII Redaction',
    lines: [
      '# Input',
      '"Contact John at john@acme.com or +1-555-0199"',
      '',
      '# Proxied output to upstream',
      '"Contact [PERSON_a3f2] at [EMAIL_ADDRESS_9c1d]',
      'or [PHONE_NUMBER_7b8e]"',
      '',
      '# Response restored for your app',
      '"Contact John at john@acme.com or +1-555-0199"',
    ],
  },
  {
    title: 'Streaming',
    lines: [
      '# Streaming works identically — chunks are',
      '# intercepted and filtered in-flight',
      'for chunk in client.chat.completions.create(',
      '    model="gpt-4o",',
      '    messages=[...],',
      '    stream=True',
      '):',
      '    print(chunk.choices[0].delta.content)',
    ],
  },
  {
    title: 'Compliance Config',
    lines: [
      '# .env',
      'GUARDIAN_RULES=art5,art10,art12',
      'AUDIT_LOG_PATH=./data/audit.jsonl',
      'REDIS_VAULT_TTL=300',
      'DEAD_MANS_TTL=300',
    ],
  },
]

function isComment(line: string): boolean {
  return line.trimStart().startsWith('#')
}

function CodeLine({ line }: { line: string }) {
  if (line === '') {
    return <div style={{ height: '1em' }} />
  }
  if (isComment(line)) {
    return (
      <div>
        <span style={{ color: '#5E6AD2', fontFamily: 'monospace', fontSize: '13px' }}>
          {line}
        </span>
      </div>
    )
  }
  return (
    <div>
      <span style={{ color: '#e2e2e6', fontFamily: 'monospace', fontSize: '13px' }}>
        {line}
      </span>
    </div>
  )
}

function DocCard({ card }: { card: DocCard }) {
  return (
    <div
      style={{
        background: '#0a0a0c',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        borderRadius: '12px',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          padding: '16px 20px 12px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <span
          style={{
            fontSize: '13px',
            fontWeight: 500,
            color: '#e2e2e6',
            letterSpacing: '-0.01em',
          }}
        >
          {card.title}
        </span>
      </div>
      <div
        style={{
          background: '#050506',
          padding: '16px 20px',
          lineHeight: 1.7,
        }}
      >
        {card.lines.map((line, i) => (
          <CodeLine key={i} line={line} />
        ))}
      </div>
    </div>
  )
}

export default function DocsSection() {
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
            margin: '0 0 20px',
            lineHeight: 1.1,
          }}
        >
          Up and running in minutes.
        </h2>
        <a
          href="#docs"
          style={{
            fontSize: '14px',
            color: '#6b7280',
            textDecoration: 'none',
            transition: 'color 0.15s ease',
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLAnchorElement).style.color = '#5E6AD2'
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLAnchorElement).style.color = '#6b7280'
          }}
        >
          &#8594; Full API Reference
        </a>
      </div>

      {/* 2x2 grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))',
          gap: '16px',
        }}
      >
        {CARDS.map((card) => (
          <DocCard key={card.title} card={card} />
        ))}
      </div>
    </div>
  )
}
