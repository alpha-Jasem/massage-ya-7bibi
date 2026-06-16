import { motion } from 'framer-motion'

const PAINS = [
  { icon: '🔴', title: 'شد في الرقبة والكتف', desc: 'ثقل وتوتر تحس فيه طول اليوم ولا يروح.' },
  { icon: '🔵', title: 'ألم في الظهر', desc: 'جلوس طويل أو حمل ثقيل يخلي الظهر يتعب.' },
  { icon: '🟡', title: 'إرهاق بعد الدوام', desc: 'جسمك تعب لكن نومك ما يريحك كفاية.' },
  { icon: '🟣', title: 'توتر وضغط', desc: 'الضغط اليومي يراكم في الجسم وما يروح بنفسه.' },
  { icon: '🟢', title: 'نوم غير مريح', desc: 'شد عضلي وتوتر يمنعك من نوم عميق ومريح.' },
  { icon: '🟤', title: 'جسم متعب يحتاج استرخاء', desc: 'جسمك بيطلب وقفة — استمع له قبل ما يتراكم.' },
]

export function PainSection() {
  return (
    <section style={{ padding: '80px 24px', background: '#FFF8EE' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <h2 style={{
            fontSize: 'clamp(24px, 3.5vw, 40px)', fontWeight: 800,
            color: '#2A1D15', marginBottom: 16,
            fontFamily: "'IBM Plex Sans Arabic', Tajawal",
          }}>
            جسمك يطلب راحة… لا تتجاهل الإشارة
          </h2>
          <p style={{ fontSize: 16, color: '#6B5848', maxWidth: 520, margin: '0 auto', lineHeight: 1.7, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
            الشد العضلي والتعب وضغط اليوم ما يختفون لوحدهم.
            جلسة مناسبة ممكن تغيّر يومك بالكامل.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="pain-grid">
          {PAINS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{
                background: '#F6EFE5', border: '1px solid #E6D8C7',
                borderRadius: 20, padding: '24px 20px',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(42,29,21,0.08)' }}
            >
              <div style={{ fontSize: 32, marginBottom: 12 }}>{p.icon}</div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: '#2A1D15', marginBottom: 8, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                {p.title}
              </h3>
              <p style={{ fontSize: 14, color: '#6B5848', lineHeight: 1.6, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
          style={{ textAlign: 'center', marginTop: 48 }}
        >
          <p style={{
            fontSize: 18, fontWeight: 700, color: '#9F7B38',
            marginBottom: 24, fontFamily: "'IBM Plex Sans Arabic', Tajawal",
          }}>
            كل يوم تأجل فيه الراحة، التعب يتراكم أكثر.
          </p>
          <a
            href="#assistant"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'linear-gradient(135deg, #C7A45A, #9F7B38)',
              color: '#fff', padding: '14px 32px', borderRadius: 999,
              textDecoration: 'none', fontSize: 15, fontWeight: 700,
              boxShadow: '0 6px 20px rgba(199,164,90,0.35)',
              fontFamily: "'IBM Plex Sans Arabic', Tajawal",
            }}
          >
            خل المساعد يرشح لك الجلسة المناسبة
          </a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) { .pain-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 560px) { .pain-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
