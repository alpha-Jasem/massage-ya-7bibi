import { motion } from 'framer-motion'
import { Zap, MessageCircle, MapPin, Leaf } from 'lucide-react'
const TRUST = [
  { icon: <Zap size={14} />, label: 'حجز سريع' },
  { icon: <MessageCircle size={14} />, label: 'تأكيد واتساب' },
  { icon: <MapPin size={14} />, label: 'حي الكوثر بجدة' },
  { icon: <Leaf size={14} />, label: 'تجربة هادئة ومنظمة' },
]

export function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 100,
        paddingBottom: 60,
        background: 'linear-gradient(160deg, #F6EFE5 0%, #FFF8EE 50%, #F0E8D8 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: '10%', left: '5%', width: 300, height: 300, borderRadius: '50%', background: 'rgba(199,164,90,0.06)', pointerEvents: 'none' }} className="breathe" />
      <div style={{ position: 'absolute', bottom: '10%', right: '3%', width: 200, height: 200, borderRadius: '50%', background: 'rgba(123,138,99,0.07)', pointerEvents: 'none' }} className="breathe" />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }} className="hero-grid">

          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(199,164,90,0.12)', border: '1px solid rgba(199,164,90,0.3)',
              borderRadius: 999, padding: '6px 16px', marginBottom: 28,
            }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#7B8A63', display: 'inline-block' }} className="breathe" />
              <span style={{ fontSize: 13, color: '#7B8A63', fontWeight: 600, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                مساعد ذكي يحجز لك خلال دقيقة
              </span>
            </div>

            <h1 style={{
              fontSize: 'clamp(28px, 4vw, 52px)',
              fontWeight: 800,
              color: '#2A1D15',
              lineHeight: 1.3,
              marginBottom: 20,
              fontFamily: "'IBM Plex Sans Arabic', Tajawal",
            }}>
              ادخل مكان هادئ…
              <br />
              <span style={{ color: '#C7A45A' }}>واخرج بجسم أخف</span>
              <br />
              وراحة أعمق
            </h1>

            <p style={{
              fontSize: 16, color: '#6B5848', lineHeight: 1.8,
              marginBottom: 36, maxWidth: 480,
              fontFamily: "'IBM Plex Sans Arabic', Tajawal",
            }}>
              تعب، شد عضلي، ضغط يومي، أو تحتاج تفصل عن الزحمة؟
              مساعد مكان هادئ الذكي يساعدك تختار الجلسة المناسبة
              ويحجز لك الموعد خلال أقل من دقيقة.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 40 }}>
              <a
                href="#assistant"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: 'linear-gradient(135deg, #C7A45A, #9F7B38)',
                  color: '#fff', padding: '14px 28px', borderRadius: 999,
                  textDecoration: 'none', fontSize: 16, fontWeight: 700,
                  boxShadow: '0 6px 24px rgba(199,164,90,0.4)',
                  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                  transition: 'transform 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <MessageCircle size={18} />
                احجز مع المساعد الذكي
              </a>
              <a
                href="#services"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: 'transparent', border: '1.5px solid #C7A45A',
                  color: '#9F7B38', padding: '14px 28px', borderRadius: 999,
                  textDecoration: 'none', fontSize: 16, fontWeight: 600,
                  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                }}
              >
                شاهد الخدمات
              </a>
            </div>

            {/* Trust badges */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {TRUST.map(t => (
                <div key={t.label} style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  background: '#FFF8EE', border: '1px solid #E6D8C7',
                  borderRadius: 999, padding: '7px 14px',
                  fontSize: 13, color: '#6B5848', fontWeight: 500,
                  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                }}>
                  <span style={{ color: '#C7A45A' }}>{t.icon}</span>
                  {t.label}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            style={{ position: 'relative' }}
          >
            {/* Main card */}
            <div style={{
              background: 'linear-gradient(145deg, #2A1D15, #3D2B1F)',
              borderRadius: 28, padding: 32,
              boxShadow: '0 40px 80px rgba(42,29,21,0.25)',
              position: 'relative', overflow: 'hidden',
            }} className="float">
              {/* Spa atmosphere overlay */}
              <div style={{
                position: 'absolute', top: 0, right: 0, bottom: 0, left: 0,
                background: 'radial-gradient(ellipse at 70% 30%, rgba(199,164,90,0.15), transparent 60%)',
                pointerEvents: 'none',
              }} />

              {/* Status bar */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                marginBottom: 24, position: 'relative',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#7B8A63' }} className="breathe" />
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                    مساعد مكان هادئ الذكي
                  </span>
                </div>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', fontFamily: 'monospace' }}>متصل الآن</span>
              </div>

              {/* Spa visual elements */}
              <div style={{
                background: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: '20px',
                marginBottom: 20, textAlign: 'center',
              }}>
                <div style={{ fontSize: 48, marginBottom: 8, lineHeight: 1 }}>🌿</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                  بيئة هادئة · إضاءة دافئة · روائح عطرية
                </div>
              </div>

              {/* Chat preview */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{
                  background: 'rgba(199,164,90,0.15)', borderRadius: '16px 16px 4px 16px',
                  padding: '10px 14px', alignSelf: 'flex-start', maxWidth: '85%',
                }}>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 1.5, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                    وش تحتاج اليوم؟ استرخاء، علاج شد، أو راحة بعد ضغط؟ 🌿
                  </p>
                </div>
                <div style={{
                  background: 'rgba(255,255,255,0.1)', borderRadius: '16px 16px 16px 4px',
                  padding: '10px 14px', alignSelf: 'flex-end', maxWidth: '75%',
                }}>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                    عندي شد في الظهر والرقبة
                  </p>
                </div>
                <div style={{
                  background: 'rgba(199,164,90,0.15)', borderRadius: '16px 16px 4px 16px',
                  padding: '10px 14px', alignSelf: 'flex-start', maxWidth: '90%',
                }}>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: 1.5, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                    ✓ أنسب خيار لك جلسة مساج علاجي 60 دقيقة. اختار وقت مناسب؟
                  </p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div style={{
              position: 'absolute', bottom: -20, left: -20,
              background: '#FFF8EE', border: '1px solid #E6D8C7',
              borderRadius: 16, padding: '12px 18px',
              boxShadow: '0 8px 24px rgba(42,29,21,0.12)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span style={{ fontSize: 24 }}>⭐</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#2A1D15', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>حجز تلقائي</div>
                <div style={{ fontSize: 11, color: '#6B5848', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>بدون انتظار موظف</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  )
}
