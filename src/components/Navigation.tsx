'use client'

export default function Navigation() {
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: '56px',
        background: 'rgba(5, 5, 6, 0.8)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: '24px',
        paddingRight: '24px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span
          style={{
            fontWeight: 600,
            fontSize: '15px',
            color: '#e2e2e6',
            letterSpacing: '-0.01em',
          }}
        >
          ShieldLayer
        </span>
        <span
          style={{
            fontWeight: 600,
            fontSize: '15px',
            color: '#5E6AD2',
            letterSpacing: '-0.01em',
          }}
        >
          {' '}Max
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        <NavLink href="#docs">Docs</NavLink>
        <NavLink href="#pricing">Pricing</NavLink>
        <a
          href="https://github.com/arthurweb1/shieldlayer-max"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: '#6b7280',
            fontSize: '14px',
            fontWeight: 400,
            textDecoration: 'none',
            transition: 'color 0.15s ease, font-variation-settings 0.15s ease',
            fontVariationSettings: "'wght' 400",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.color = '#e2e2e6'
            el.style.fontVariationSettings = "'wght' 600"
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLAnchorElement
            el.style.color = '#6b7280'
            el.style.fontVariationSettings = "'wght' 400"
          }}
        >
          GitHub
        </a>
        <a
          href="#"
          style={{
            background: '#5E6AD2',
            color: '#fff',
            fontSize: '13px',
            fontWeight: 500,
            padding: '6px 14px',
            borderRadius: '6px',
            textDecoration: 'none',
            letterSpacing: '-0.01em',
            transition: 'opacity 0.15s ease',
            display: 'inline-block',
          }}
          onMouseEnter={(e) => {
            ;(e.currentTarget as HTMLAnchorElement).style.opacity = '0.85'
          }}
          onMouseLeave={(e) => {
            ;(e.currentTarget as HTMLAnchorElement).style.opacity = '1'
          }}
        >
          Get Access
        </a>
      </div>
    </nav>
  )
}

function NavLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      style={{
        color: '#6b7280',
        fontSize: '14px',
        fontWeight: 400,
        textDecoration: 'none',
        transition: 'color 0.15s ease, font-variation-settings 0.15s ease',
        fontVariationSettings: "'wght' 400",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLAnchorElement
        el.style.color = '#e2e2e6'
        el.style.fontVariationSettings = "'wght' 600"
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLAnchorElement
        el.style.color = '#6b7280'
        el.style.fontVariationSettings = "'wght' 400"
      }}
    >
      {children}
    </a>
  )
}
