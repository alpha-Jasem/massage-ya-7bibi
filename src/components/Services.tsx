import { motion } from 'framer-motion'
import { Clock, Sparkles } from 'lucide-react'
import { SERVICES } from '../data/mockData'

export function Services() {
  return (
    <section id="services" style={{ padding: '80px 24px', background: '#F6EFE5' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <h2 style={{
            fontSize: 'clamp(24px, 3.5vw, 40px)', fontWeight: 800,
            color: '#2A1D15', marginBottom: 12,
            fontFamily: "'IBM Plex Sans Arabic', Tajawal",
          }}>
            خدمات تساعد جسمك يرتاح
          </h2>
          <p style={{ fontSize: 15, color: '#6B5848', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
            كل جلسة مصممة لاحتياج مختلف — المساعد الذكي يختار الأنسب لك
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="services-grid">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: '#FFF8EE', border: '1px solid #E6D8C7',
                borderRadius: 24, padding: '28px 24px',
                display: 'flex', flexDirection: 'column',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
              }}
              whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(42,29,21,0.1)', borderColor: '#C7A45A' }}
            >
              <div style={{ fontSize: 40, marginBottom: 16 }}>{s.icon}</div>
              <h3 style={{
                fontSize: 18, fontWeight: 700, color: '#2A1D15', marginBottom: 10,
                fontFamily: "'IBM Plex Sans Arabic', Tajawal",
              }}>
                {s.name}
              </h3>
              <p style={{ fontSize: 14, color: '#6B5848', lineHeight: 1.7, marginBottom: 16, flex: 1, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                {s.description}
              </p>

              <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  background: 'rgba(123,138,99,0.1)', color: '#7B8A63',
                  padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600,
                  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                }}>
                  <Sparkles size={11} />
                  {s.bestFor}
                </span>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  background: 'rgba(199,164,90,0.1)', color: '#9F7B38',
                  padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600,
                  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                }}>
                  <Clock size={11} />
                  {s.durationOptions.join('، ')} دقيقة
                </span>
              </div>

              <a
                href="#assistant"
                style={{
                  display: 'block', textAlign: 'center',
                  background: 'linear-gradient(135deg, #C7A45A, #9F7B38)',
                  color: '#fff', padding: '11px', borderRadius: 999,
                  textDecoration: 'none', fontSize: 14, fontWeight: 700,
                  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                احجز هذه الجلسة
              </a>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .services-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 560px) { .services-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
