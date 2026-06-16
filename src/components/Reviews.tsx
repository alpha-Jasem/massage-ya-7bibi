import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const REVIEWS = [
  { initials: 'أ.م', text: 'المكان هادئ فعلاً، والحجز كان سهل وسريع.', stars: 5, service: 'مساج استرخائي' },
  { initials: 'خ.ع', text: 'جربت جلسة للظهر والرقبة وحسيت بفرق واضح.', stars: 5, service: 'مساج علاجي' },
  { initials: 'س.ب', text: 'التعامل ممتاز والتجربة مريحة من البداية للنهاية.', stars: 5, service: 'جلسة عناية' },
  { initials: 'ف.ن', text: 'أكثر شيء عجبني الهدوء والتنظيم. رح أرجع.', stars: 5, service: 'مساج علاجي' },
]

export function Reviews() {
  return (
    <section style={{ padding: '80px 24px', background: '#F6EFE5' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          <h2 style={{ fontSize: 'clamp(24px,3.5vw,40px)', fontWeight: 800, color: '#2A1D15', marginBottom: 12, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
            تجارب العملاء
          </h2>
          <p style={{ fontSize: 15, color: '#6B5848', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
            ما يقوله من جربوا مكان هادئ
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }} className="reviews-grid">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              style={{
                background: '#FFF8EE', border: '1px solid #E6D8C7',
                borderRadius: 20, padding: '24px 20px',
                transition: 'transform 0.2s',
              }}
              whileHover={{ y: -4 }}
            >
              {/* Stars */}
              <div style={{ display: 'flex', gap: 3, marginBottom: 14 }}>
                {Array.from({ length: r.stars }).map((_, j) => (
                  <Star key={j} size={14} fill="#C7A45A" color="#C7A45A" />
                ))}
              </div>

              <p style={{
                fontSize: 14, color: '#2A1D15', lineHeight: 1.7,
                marginBottom: 16, fontStyle: 'italic',
                fontFamily: "'IBM Plex Sans Arabic', Tajawal",
              }}>
                "{r.text}"
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'linear-gradient(135deg,#C7A45A,#9F7B38)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700, color: '#fff',
                  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                }}>
                  {r.initials}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#2A1D15', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                    عميل محقق
                  </div>
                  <div style={{ fontSize: 11, color: '#7B8A63', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                    {r.service}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .reviews-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 560px) { .reviews-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
