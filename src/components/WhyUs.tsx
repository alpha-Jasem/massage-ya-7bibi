import { motion } from 'framer-motion'

const REASONS = [
  { icon: '⚡', title: 'حجز سريع بدون انتظار', desc: 'اختار الجلسة والوقت خلال أقل من دقيقة.' },
  { icon: '🤖', title: 'مساعد ذكي يختار لك', desc: 'يرشح لك الجلسة حسب التعب أو الألم.' },
  { icon: '💬', title: 'تأكيد تلقائي على واتساب', desc: 'يوصلك ملخص الحجز مباشرة.' },
  { icon: '📍', title: 'موقع واضح في حي الكوثر', desc: 'تقدر تفتح الاتجاهات بسهولة.' },
  { icon: '🌿', title: 'تجربة هادئة ومنظمة', desc: 'من أول الحجز إلى نهاية الجلسة.' },
]

export function WhyUs() {
  return (
    <section style={{ padding: '80px 24px', background: '#FFF8EE' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <h2 style={{ fontSize: 'clamp(24px,3.5vw,40px)', fontWeight: 800, color: '#2A1D15', marginBottom: 12, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
            ليش مكان هادئ؟
          </h2>
          <p style={{ fontSize: 15, color: '#6B5848', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
            مو بس مساج — تجربة متكاملة من الحجز للجلسة
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 16 }} className="why-grid">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              style={{
                background: '#F6EFE5', border: '1px solid #E6D8C7',
                borderRadius: 20, padding: '24px 16px', textAlign: 'center',
                transition: 'transform 0.2s, border-color 0.2s',
              }}
              whileHover={{ y: -4, borderColor: '#C7A45A' }}
            >
              <div style={{ fontSize: 36, marginBottom: 12 }}>{r.icon}</div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: '#2A1D15', marginBottom: 8, lineHeight: 1.4, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                {r.title}
              </h3>
              <p style={{ fontSize: 13, color: '#6B5848', lineHeight: 1.6, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                {r.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .why-grid { grid-template-columns: repeat(3,1fr) !important; } }
        @media (max-width: 560px) { .why-grid { grid-template-columns: 1fr 1fr !important; } }
      `}</style>
    </section>
  )
}
