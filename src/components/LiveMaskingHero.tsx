'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const DEMO_SAMPLES = [
  {
    raw: 'Authorization: Bearer sk-proj-9k2mX4nVqR8pL1wY7jBdC3eF5gH6iJ',
    masked: 'Authorization: Bearer sk-[KEY_ID_4829]',
  },
  {
    raw: 'X-User-Email: sarah.chen@acme-corp.com',
    masked: 'X-User-Email: [EMAIL_ENTITY_0291]',
  },
  {
    raw: 'X-Patient-ID: SSN-784-22-9310 / DOB: 1987-03-14',
    masked: 'X-Patient-ID: [SSN_ENTITY_7731] / DOB: [DATE_ENTITY_0042]',
  },
  {
    raw: 'X-Credit-Card: 4532-1187-3456-7890 exp 09/27',
    masked: 'X-Credit-Card: [CARD_ENTITY_5512] exp [DATE_ENTITY_0043]',
  },
]

export default function LiveMaskingHero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const headlineOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.85])
  const redactedOpacity = useTransform(scrollYProgress, [0, 0.25, 0.3], [0, 0, 1])
  const rawOpacity = useTransform(scrollYProgress, [0, 0.25, 0.3], [1, 1, 0])

  const [demoIndex, setDemoIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setDemoIndex((i) => (i + 1) % DEMO_SAMPLES.length)
        setVisible(true)
      }, 350)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const current = DEMO_SAMPLES[demoIndex]

  return (
    <section
      ref={ref}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '64px 24px',
        position: 'relative',
        zIndex: 1,
        textAlign: 'center',
      }}
    >
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          border: '1px solid rgba(94, 106, 210, 0.35)',
          borderRadius: '100px',
          padding: '4px 12px',
          marginBottom: '32px',
          background: 'rgba(94, 106, 210, 0.08)',
        }}
      >
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#5E6AD2',
            display: 'inline-block',
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontSize: '12px',
            fontWeight: 500,
            color: '#5E6AD2',
            letterSpacing: '0.02em',
          }}
        >
          EU AI Act · Article 5, 10, 12
        </span>
      </motion.div>

      {/* Headline */}
      <motion.div
        style={{ opacity: headlineOpacity, marginBottom: '24px', maxWidth: '760px' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h1
          style={{
            fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: 700,
            letterSpacing: '-0.035em',
            lineHeight: 1.05,
            color: '#e2e2e6',
            margin: 0,
          }}
        >
          Enterprise AI Gateway
        </h1>
        <div
          style={{
            fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: 700,
            letterSpacing: '-0.035em',
            lineHeight: 1.05,
            position: 'relative',
            display: 'inline-block',
            marginTop: '4px',
          }}
        >
          <motion.span
            style={{
              color: '#e2e2e6',
              opacity: rawOpacity,
              position: 'absolute',
              inset: 0,
              whiteSpace: 'nowrap',
            }}
          >
            with real-time compliance
          </motion.span>
          <motion.span
            style={{
              color: '#5E6AD2',
              opacity: redactedOpacity,
              fontFamily: 'monospace',
              fontSize: '0.72em',
              whiteSpace: 'nowrap',
            }}
          >
            [COMPLIANCE_ENGINE]
          </motion.span>
          {/* Invisible placeholder to hold layout height */}
          <span style={{ visibility: 'hidden', whiteSpace: 'nowrap' }}>
            with real-time compliance
          </span>
        </div>
      </motion.div>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        style={{
          color: '#6b7280',
          fontSize: 'clamp(15px, 2vw, 18px)',
          lineHeight: 1.65,
          maxWidth: '540px',
          margin: '0 0 40px',
        }}
      >
        Drop-in replacement for OpenAI and Anthropic APIs. PII redacted at the proxy layer.
        Zero application changes required.
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}
      >
        <CtaButton primary href="#">
          Deploy Gateway
        </CtaButton>
        <CtaButton primary={false} href="#">
          View Docs
        </CtaButton>
      </motion.div>

      {/* Live Demo Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        style={{
          marginTop: '56px',
          background: '#0a0a0c',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          borderRadius: '10px',
          padding: '16px 24px',
          maxWidth: '620px',
          width: '100%',
          textAlign: 'left',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '12px',
          }}
        >
          <div style={{ display: 'flex', gap: '5px' }}>
            {['#ff5f57', '#febc2e', '#28c840'].map((c) => (
              <div
                key={c}
                style={{ width: '10px', height: '10px', borderRadius: '50%', background: c }}
              />
            ))}
          </div>
          <span style={{ fontSize: '11px', color: '#6b7280', fontFamily: 'monospace' }}>
            live proxy intercept · PII shield active
          </span>
          <div
            style={{
              marginLeft: 'auto',
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#22c55e',
              boxShadow: '0 0 6px #22c55e',
            }}
          />
        </div>

        <div style={{ fontFamily: 'monospace', fontSize: '13px', lineHeight: 1.7 }}>
          <div style={{ color: '#6b7280' }}>POST /v1/chat/completions HTTP/1.1</div>
          <div style={{ color: '#6b7280' }}>Host: gateway.shieldlayer.io</div>
          <div
            style={{
              color: '#e2e2e6',
              transition: 'opacity 0.35s ease',
              opacity: visible ? 1 : 0,
            }}
          >
            <span style={{ color: '#6b7280' }}>→ raw: </span>
            <span style={{ color: '#e2e2e6', opacity: 0.5 }}>{current.raw}</span>
          </div>
          <div
            style={{
              color: '#5E6AD2',
              transition: 'opacity 0.35s ease',
              opacity: visible ? 1 : 0,
            }}
          >
            <span style={{ color: '#6b7280' }}>← redacted: </span>
            <span>{current.masked}</span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function CtaButton({
  children,
  primary,
  href,
}: {
  children: React.ReactNode
  primary: boolean
  href: string
}) {
  const base: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: 500,
    padding: '10px 24px',
    borderRadius: '8px',
    textDecoration: 'none',
    letterSpacing: '-0.01em',
    transition: 'opacity 0.15s ease, background 0.15s ease',
    cursor: 'pointer',
  }

  const styles: React.CSSProperties = primary
    ? { ...base, background: '#5E6AD2', color: '#fff', border: 'none' }
    : {
        ...base,
        background: 'transparent',
        color: '#e2e2e6',
        border: '1px solid rgba(255, 255, 255, 0.12)',
      }

  return (
    <a
      href={href}
      style={styles}
      onMouseEnter={(e) => {
        ;(e.currentTarget as HTMLAnchorElement).style.opacity = '0.82'
      }}
      onMouseLeave={(e) => {
        ;(e.currentTarget as HTMLAnchorElement).style.opacity = '1'
      }}
    >
      {children}
    </a>
  )
}
