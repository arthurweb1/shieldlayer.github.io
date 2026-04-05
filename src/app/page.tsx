'use client'

import Navigation from '@/components/Navigation'
import InertiaSpotlight from '@/components/InertiaSpotlight'
import LiveMaskingHero from '@/components/LiveMaskingHero'
import ScanlineBento from '@/components/ScanlineBento'
import LiveTrafficMonitor from '@/components/LiveTrafficMonitor'
import LiveDemoChat from '@/components/LiveDemoChat'
import PricingSection from '@/components/PricingSection'
import DocsSection from '@/components/DocsSection'

const METRICS = [
  { value: '<47ms', label: 'proxy overhead' },
  { value: '99.4%', label: 'PII detection rate' },
  { value: 'Art. 5/10/12', label: 'compliant' },
]

const GITHUB_URL = 'https://github.com/arthurweb1/shieldlayer-max'

export default function Page() {
  return (
    <>
      <Navigation />
      <InertiaSpotlight />

      <main style={{ position: 'relative', zIndex: 1 }}>
        {/* Hero */}
        <LiveMaskingHero />

        {/* GitHub link below hero CTAs */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '-40px',
            marginBottom: '40px',
          }}
        >
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '13px',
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
            View on GitHub &#8594;
          </a>
        </div>

        {/* Live Traffic Monitor */}
        <section
          style={{
            maxWidth: '1140px',
            margin: '0 auto',
            padding: '0 24px 80px',
          }}
        >
          <LiveTrafficMonitor />
        </section>

        {/* Bento section */}
        <section
          style={{
            padding: '96px 24px',
            maxWidth: '1140px',
            margin: '0 auto',
          }}
        >
          <div style={{ marginBottom: '56px', textAlign: 'center' }}>
            <h2
              style={{
                fontSize: 'clamp(24px, 4vw, 42px)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: '#e2e2e6',
                margin: '0 0 16px',
                lineHeight: 1.1,
              }}
            >
              Infrastructure-grade controls,{' '}
              <span style={{ color: '#6b7280', fontWeight: 400 }}>zero integration lift.</span>
            </h2>
            <p
              style={{
                color: '#6b7280',
                fontSize: '16px',
                lineHeight: 1.65,
                maxWidth: '520px',
                margin: '0 auto',
              }}
            >
              Every layer of the AI stack hardened — from request ingress to response delivery —
              without touching your application code.
            </p>
          </div>

          <ScanlineBento />
        </section>

        {/* Live Demo Chat */}
        <section
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            padding: '96px 24px',
          }}
        >
          <LiveDemoChat />
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            padding: '96px 24px',
          }}
        >
          <PricingSection />
        </section>

        {/* Docs */}
        <section
          id="docs"
          style={{
            maxWidth: '1100px',
            margin: '0 auto',
            padding: '0 24px 96px',
          }}
        >
          <DocsSection />
        </section>

        {/* Metrics strip */}
        <section
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
            padding: '56px 24px',
          }}
        >
          <div
            style={{
              maxWidth: '860px',
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0',
              flexWrap: 'wrap',
            }}
          >
            {METRICS.map((m, i) => (
              <div
                key={m.label}
                style={{
                  flex: '1 1 200px',
                  textAlign: 'center',
                  padding: '24px 32px',
                  borderRight:
                    i < METRICS.length - 1 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                }}
              >
                <div
                  style={{
                    fontSize: 'clamp(28px, 4vw, 44px)',
                    fontWeight: 700,
                    color: '#5E6AD2',
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                    marginBottom: '8px',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {m.value}
                </div>
                <div
                  style={{
                    fontSize: '13px',
                    color: '#6b7280',
                    letterSpacing: '0.01em',
                  }}
                >
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA section */}
        <section
          style={{
            padding: '112px 24px',
            textAlign: 'center',
            maxWidth: '660px',
            margin: '0 auto',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(26px, 4vw, 46px)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: '#e2e2e6',
              margin: '0 0 20px',
              lineHeight: 1.1,
            }}
          >
            Production-ready in 15 minutes.
          </h2>
          <p
            style={{
              color: '#6b7280',
              fontSize: '16px',
              lineHeight: 1.65,
              margin: '0 0 40px',
            }}
          >
            Point{' '}
            <code
              style={{
                fontFamily: 'monospace',
                fontSize: '14px',
                background: 'rgba(94, 106, 210, 0.1)',
                color: '#5E6AD2',
                padding: '2px 7px',
                borderRadius: '4px',
                border: '1px solid rgba(94, 106, 210, 0.2)',
              }}
            >
              base_url
            </code>{' '}
            at the gateway. Every request proxied, audited, and compliance-checked automatically.
          </p>
          <a
            href="#"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#5E6AD2',
              color: '#fff',
              fontSize: '15px',
              fontWeight: 500,
              padding: '12px 32px',
              borderRadius: '8px',
              textDecoration: 'none',
              letterSpacing: '-0.01em',
              transition: 'opacity 0.15s ease',
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLAnchorElement).style.opacity = '0.82'
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLAnchorElement).style.opacity = '1'
            }}
          >
            Start Free Trial
          </a>
        </section>

        {/* Footer */}
        <footer
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            padding: '28px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            maxWidth: '1140px',
            margin: '0 auto',
          }}
        >
          <span style={{ color: '#6b7280', fontSize: '13px' }}>
            &copy; {new Date().getFullYear()} ShieldLayer. All rights reserved.
          </span>
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            {['Privacy', 'Terms'].map((label) => (
              <a
                key={label}
                href="#"
                style={{
                  color: '#6b7280',
                  fontSize: '13px',
                  textDecoration: 'none',
                  transition: 'color 0.15s ease',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLAnchorElement).style.color = '#e2e2e6'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLAnchorElement).style.color = '#6b7280'
                }}
              >
                {label}
              </a>
            ))}
            <a
              href="https://github.com/arthurweb1/shieldlayer-max"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#6b7280',
                fontSize: '13px',
                textDecoration: 'none',
                transition: 'color 0.15s ease',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.color = '#e2e2e6'
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.color = '#6b7280'
              }}
            >
              arthurweb1/shieldlayer-max
            </a>
            <a
              href="https://github.com/arthurweb1/shieldlayer.github.io"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#6b7280',
                fontSize: '13px',
                textDecoration: 'none',
                transition: 'color 0.15s ease',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.color = '#e2e2e6'
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.color = '#6b7280'
              }}
            >
              arthurweb1/shieldlayer.github.io
            </a>
          </div>
        </footer>
      </main>
    </>
  )
}
