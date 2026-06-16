import { motion } from 'framer-motion'
import { MapPin, MessageCircle, Navigation } from 'lucide-react'
import { BUSINESS } from '../data/mockData'

export function LocationCard() {
  return (
    <section id="location" style={{ padding: '80px 24px', background: '#FFF8EE' }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 40 }}
        >
          <h2 style={{ fontSize: 'clamp(24px,3.5vw,40px)', fontWeight: 800, color: '#2A1D15', marginBottom: 12, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
            موقعنا
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            background: '#F6EFE5', border: '1px solid #E6D8C7',
            borderRadius: 28, overflow: 'hidden',
            boxShadow: '0 16px 48px rgba(42,29,21,0.08)',
          }}
        >
          {/* Map placeholder */}
          <div style={{
            height: 240,
            background: 'linear-gradient(145deg, #2A1D15, #3D2B1F)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse at 50% 60%, rgba(199,164,90,0.2), transparent 65%)',
            }} />
            <div style={{
              width: 60, height: 60, borderRadius: '50%',
              background: 'rgba(199,164,90,0.2)', border: '2px solid rgba(199,164,90,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: 12, position: 'relative',
            }}>
              <MapPin size={28} color="#C7A45A" />
              <div style={{
                position: 'absolute', inset: -8, borderRadius: '50%',
                border: '1px solid rgba(199,164,90,0.2)',
              }} className="breathe" />
            </div>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, fontWeight: 700, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
              مكان هادئ للمساج
            </p>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
              جدة — حي الكوثر
            </p>
          </div>

          {/* Info */}
          <div style={{ padding: '28px 32px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 24 }}>
              <MapPin size={20} color="#C7A45A" style={{ marginTop: 2, flexShrink: 0 }} />
              <div>
                <p style={{ fontSize: 16, fontWeight: 700, color: '#2A1D15', marginBottom: 4, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                  {BUSINESS.name}
                </p>
                <p style={{ fontSize: 14, color: '#6B5848', lineHeight: 1.6, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                  {BUSINESS.address}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: 'linear-gradient(135deg,#C7A45A,#9F7B38)',
                  color: '#fff', padding: '12px 24px', borderRadius: 999,
                  textDecoration: 'none', fontSize: 14, fontWeight: 700,
                  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                  boxShadow: '0 4px 16px rgba(199,164,90,0.35)',
                }}
              >
                <Navigation size={16} />
                افتح في خرائط Google
              </a>
              <a
                href={BUSINESS.whatsapp}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: '#25D366', color: '#fff',
                  padding: '12px 24px', borderRadius: 999,
                  textDecoration: 'none', fontSize: 14, fontWeight: 700,
                  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                }}
              >
                <MessageCircle size={16} />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
