'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type LogEntry = {
  id: number
  method: 'POST'
  path: '/v1/chat/completions' | '/v1/embeddings' | '/anthropic/messages'
  latency: number
  entities: number
  grade: 'A' | 'B'
  masked: true
}

const PATHS: LogEntry['path'][] = [
  '/v1/chat/completions',
  '/v1/embeddings',
  '/anthropic/messages',
]

let counter = 0

function generateEntry(): LogEntry {
  counter += 1
  return {
    id: counter,
    method: 'POST',
    path: PATHS[counter % PATHS.length],
    latency: 18 + Math.floor(Math.random() * 72),
    entities: 1 + Math.floor(Math.random() * 6),
    grade: Math.random() > 0.25 ? 'A' : 'B',
    masked: true,
  }
}

export default function LiveTrafficMonitor() {
  const [entries, setEntries] = useState<LogEntry[]>(() => [
    generateEntry(),
    generateEntry(),
    generateEntry(),
  ])
  const [totalRequests, setTotalRequests] = useState(entries.length)
  const [totalEntities, setTotalEntities] = useState(
    entries.reduce((s, e) => s + e.entities, 0),
  )
  const [totalLatency, setTotalLatency] = useState(
    entries.reduce((s, e) => s + e.latency, 0),
  )

  useEffect(() => {
    const interval = setInterval(() => {
      const next = generateEntry()
      setEntries((prev) => [next, ...prev].slice(0, 7))
      setTotalRequests((n) => n + 1)
      setTotalEntities((n) => n + next.entities)
      setTotalLatency((n) => n + next.latency)
    }, 1400)
    return () => clearInterval(interval)
  }, [])

  const avgLatency =
    totalRequests > 0 ? Math.round(totalLatency / totalRequests) : 0

  return (
    <div
      style={{
        background: '#0a0a0c',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        borderRadius: '12px',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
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
          Live Gateway Traffic
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
          <PulsingDot />
          <span style={{ fontSize: '12px', color: '#22c55e', fontWeight: 500 }}>
            Active
          </span>
        </div>
      </div>

      {/* Column headers */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '56px 1fr 80px 140px 50px',
          padding: '8px 20px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
          gap: '12px',
        }}
      >
        {['Method', 'Path', 'Latency', 'Entities', 'Grade'].map((h) => (
          <span
            key={h}
            style={{
              fontSize: '11px',
              color: '#4b5563',
              fontWeight: 500,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            {h}
          </span>
        ))}
      </div>

      {/* Rows */}
      <div style={{ minHeight: '244px' }}>
        <AnimatePresence initial={false}>
          {entries.map((entry) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '56px 1fr 80px 140px 50px',
                padding: '10px 20px',
                gap: '12px',
                alignItems: 'center',
                borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
              }}
            >
              {/* Method badge */}
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(94, 106, 210, 0.15)',
                  color: '#818cf8',
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                  padding: '2px 7px',
                  borderRadius: '100px',
                  width: 'fit-content',
                }}
              >
                {entry.method}
              </span>

              {/* Path */}
              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: '12px',
                  color: '#6b7280',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {entry.path}
              </span>

              {/* Latency */}
              <span
                style={{
                  fontSize: '12px',
                  color: '#5E6AD2',
                  fontVariantNumeric: 'tabular-nums',
                  fontFamily: 'monospace',
                }}
              >
                {entry.latency}ms
              </span>

              {/* Entities */}
              <span style={{ fontSize: '12px', color: '#4b5563' }}>
                {entry.entities} {entry.entities === 1 ? 'entity' : 'entities'} masked
              </span>

              {/* Grade */}
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background:
                    entry.grade === 'A'
                      ? 'rgba(34, 197, 94, 0.12)'
                      : 'rgba(234, 179, 8, 0.12)',
                  color: entry.grade === 'A' ? '#22c55e' : '#ca8a04',
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '2px 8px',
                  borderRadius: '4px',
                  width: 'fit-content',
                }}
              >
                {entry.grade}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Stats bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          padding: '12px 20px',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          flexWrap: 'wrap',
        }}
      >
        <StatItem label="Requests processed" value={totalRequests.toLocaleString()} />
        <Divider />
        <StatItem label="Entities masked" value={totalEntities.toLocaleString()} />
        <Divider />
        <StatItem label="Avg latency" value={`${avgLatency}ms`} />
      </div>
    </div>
  )
}

function PulsingDot() {
  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-flex',
        width: '8px',
        height: '8px',
      }}
    >
      <span
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: '50%',
          background: '#22c55e',
          opacity: 0.6,
          animation: 'ping 1.4s cubic-bezier(0, 0, 0.2, 1) infinite',
        }}
      />
      <span
        style={{
          position: 'relative',
          display: 'inline-flex',
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: '#22c55e',
        }}
      />
      <style>{`
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
      `}</style>
    </span>
  )
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <span
        style={{
          fontSize: '12px',
          fontWeight: 600,
          color: '#e2e2e6',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {value}
      </span>
      <span style={{ fontSize: '12px', color: '#4b5563' }}>{label}</span>
    </div>
  )
}

function Divider() {
  return (
    <span
      style={{
        display: 'inline-block',
        width: '1px',
        height: '12px',
        background: 'rgba(255, 255, 255, 0.08)',
      }}
    />
  )
}
