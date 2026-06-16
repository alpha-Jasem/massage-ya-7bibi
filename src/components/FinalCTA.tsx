import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { BUSINESS } from '../data/mockData'

export function FinalCTA() {
  return (
    <section style={{ padding: '80px 24px', background: 'linear-gradient(145deg,#2A1D15,#3D2B1F)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '20%', right: '10%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(199,164,90,0.07)', pointerEvents: 'none' }} className="breathe" />
      <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: 200, height: 200, borderRadius: '50%', background: 'rgba(123,138,99,0.08)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
        >
          <div style={{ fontSize: 52, marginBottom: 20 }}>🌿</div>
          <h2 style={{
            fontSize: 'clamp(26px,4vw,44px)', fontWeight: 800,
            color: '#fff', marginBottom: 16, lineHeight: 1.3,
            fontFamily: "'IBM Plex Sans Arabic', Tajawal",
          }}>
            جاهز تدخل مكان هادئ؟
          </h2>
          <p style={{
            fontSize: 16, color: 'rgba(255,255,255,0.65)', lineHeight: 1.7,
            marginBottom: 40, fontFamily: "'IBM Plex Sans Arabic', Tajawal",
          }}>
            ابدأ الحجز الآن وخلي جسمك ياخذ الراحة اللي يستاهلها.
          </p>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="#assistant"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'linear-gradient(135deg,#C7A45A,#9F7B38)',
                color: '#fff', padding: '15px 32px', borderRadius: 999,
                textDecoration: 'none', fontSize: 16, fontWeight: 700,
                boxShadow: '0 8px 28px rgba(199,164,90,0.45)',
                fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                transition: 'transform 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              احجز الآن
            </a>
            <a
              href={BUSINESS.whatsapp}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: '#25D366', color: '#fff',
                padding: '15px 32px', borderRadius: 999,
                textDecoration: 'none', fontSize: 16, fontWeight: 700,
                fontFamily: "'IBM Plex Sans Arabic', Tajawal",
              }}
            >
              <MessageCircle size={18} />
              تواصل واتساب
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
