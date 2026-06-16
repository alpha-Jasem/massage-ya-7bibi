import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
const NAV = [
  { label: 'الرئيسية', href: '#home' },
  { label: 'الخدمات', href: '#services' },
  { label: 'الأسعار', href: '#pricing' },
  { label: 'المساعد الذكي', href: '#assistant' },
  { label: 'الموقع', href: '#location' },
  { label: 'الأسئلة الشائعة', href: '#faq' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      style={{
        position: 'fixed', top: 0, right: 0, left: 0, zIndex: 50,
        background: scrolled ? 'rgba(246,239,229,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid #E6D8C7' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>

          {/* Logo */}
          <a href="#home" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <span style={{ fontFamily: "'IBM Plex Sans Arabic', Tajawal", fontSize: 20, fontWeight: 700, color: '#2A1D15', lineHeight: 1.2 }}>
              مكان هادئ
            </span>
            <span style={{ fontSize: 11, color: '#C7A45A', fontWeight: 500, letterSpacing: '0.05em' }}>
              للمساج والعناية
            </span>
          </a>

          {/* Desktop Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="hidden-mobile">
            {NAV.map(item => (
              <a
                key={item.href}
                href={item.href}
                style={{
                  textDecoration: 'none', fontSize: 14, fontWeight: 500,
                  color: '#6B5848', transition: 'color 0.2s',
                  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#C7A45A')}
                onMouseLeave={e => (e.currentTarget.style.color = '#6B5848')}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <a
              href="#assistant"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'linear-gradient(135deg, #C7A45A, #9F7B38)',
                color: '#fff', padding: '10px 22px', borderRadius: 999,
                textDecoration: 'none', fontSize: 14, fontWeight: 600,
                boxShadow: '0 4px 16px rgba(199,164,90,0.35)',
                fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(199,164,90,0.45)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(199,164,90,0.35)' }}
            >
              احجز الآن
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setOpen(!open)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2A1D15', display: 'none' }}
              className="show-mobile"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div style={{
            background: '#FFF8EE', border: '1px solid #E6D8C7', borderRadius: 16,
            padding: '20px 24px', marginBottom: 16,
            display: 'flex', flexDirection: 'column', gap: 4,
          }}>
            {NAV.map(item => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{
                  textDecoration: 'none', fontSize: 16, fontWeight: 500,
                  color: '#2A1D15', padding: '12px 0',
                  borderBottom: '1px solid #E6D8C7',
                  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                }}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#assistant"
              onClick={() => setOpen(false)}
              style={{
                marginTop: 12, textAlign: 'center',
                background: 'linear-gradient(135deg, #C7A45A, #9F7B38)',
                color: '#fff', padding: '12px', borderRadius: 999,
                textDecoration: 'none', fontSize: 15, fontWeight: 600,
                fontFamily: "'IBM Plex Sans Arabic', Tajawal",
              }}
            >
              احجز الآن
            </a>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </header>
  )
}
