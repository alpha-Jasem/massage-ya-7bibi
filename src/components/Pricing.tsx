import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const PLANS = [
  {
    name: 'جلسة قصيرة',
    price: 'يحددها المركز',
    desc: 'خيار مناسب لراحة سريعة وتخفيف التوتر.',
    features: ['مساج استرخائي أو علاجي', 'مدة مرنة', 'تأكيد واتساب'],
    badge: null,
  },
  {
    name: 'جلسة كاملة',
    price: 'يحددها المركز',
    desc: 'الأفضل لمن يعاني من شد أو تعب واضح بالجسم.',
    features: ['جميع أنواع المساج', 'مدة 60–90 دقيقة', 'تأكيد واتساب', 'تذكير قبل الموعد', 'متابعة بعد الجلسة'],
    badge: 'الأكثر طلباً',
  },
  {
    name: 'جلسة عناية',
    price: 'يحددها المركز',
    desc: 'تجربة راحة وعناية تناسب من يبحث عن هدوء كامل.',
    features: ['جلسة عناية واسترخاء', 'مدة 60–90 دقيقة', 'تأكيد واتساب', 'تجربة متكاملة'],
    badge: null,
  },
]

export function Pricing() {
  return (
    <section id="pricing" style={{ padding: '80px 24px', background: '#FFF8EE' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 56 }}
        >
          <h2 style={{ fontSize: 'clamp(24px,3.5vw,40px)', fontWeight: 800, color: '#2A1D15', marginBottom: 12, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
            أسعار واضحة حسب الجلسة
          </h2>
          <p style={{ fontSize: 15, color: '#6B5848', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
            الأسعار تُحدد من المركز — ابدأ بالتواصل لمعرفة التفاصيل
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }} className="pricing-grid">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: plan.badge ? 'linear-gradient(145deg, #2A1D15, #3D2B1F)' : '#F6EFE5',
                border: plan.badge ? '2px solid #C7A45A' : '1px solid #E6D8C7',
                borderRadius: 24, padding: '32px 24px',
                position: 'relative', overflow: 'hidden',
                display: 'flex', flexDirection: 'column',
              }}
            >
              {plan.badge && (
                <div style={{
                  position: 'absolute', top: 16, left: 16,
                  background: 'linear-gradient(135deg,#C7A45A,#9F7B38)',
                  color: '#fff', padding: '4px 12px', borderRadius: 999,
                  fontSize: 12, fontWeight: 700, fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                }}>
                  {plan.badge}
                </div>
              )}

              <h3 style={{
                fontSize: 20, fontWeight: 700, marginBottom: 8, marginTop: plan.badge ? 28 : 0,
                color: plan.badge ? '#C7A45A' : '#2A1D15',
                fontFamily: "'IBM Plex Sans Arabic', Tajawal",
              }}>
                {plan.name}
              </h3>

              <div style={{
                fontSize: 15, fontWeight: 600, marginBottom: 16,
                color: plan.badge ? 'rgba(255,255,255,0.5)' : '#9F7B38',
                fontFamily: "'IBM Plex Sans Arabic', Tajawal",
              }}>
                {plan.price}
              </div>

              <p style={{
                fontSize: 14, lineHeight: 1.6, marginBottom: 24,
                color: plan.badge ? 'rgba(255,255,255,0.65)' : '#6B5848',
                fontFamily: "'IBM Plex Sans Arabic', Tajawal",
              }}>
                {plan.desc}
              </p>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28, flex: 1 }}>
                {plan.features.map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                    <Check size={14} color={plan.badge ? '#C7A45A' : '#7B8A63'} strokeWidth={2.5} />
                    <span style={{ fontSize: 14, color: plan.badge ? 'rgba(255,255,255,0.8)' : '#6B5848' }}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#assistant"
                style={{
                  display: 'block', textAlign: 'center',
                  background: plan.badge ? 'linear-gradient(135deg,#C7A45A,#9F7B38)' : 'transparent',
                  border: plan.badge ? 'none' : '1.5px solid #C7A45A',
                  color: plan.badge ? '#fff' : '#9F7B38',
                  padding: '12px', borderRadius: 999,
                  textDecoration: 'none', fontSize: 14, fontWeight: 700,
                  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                }}
              >
                احجز الجلسة
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ delay: 0.4 }}
          style={{ textAlign: 'center', marginTop: 32, fontSize: 14, color: '#6B5848', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}
        >
          مو متأكد أي جلسة تناسبك؟{' '}
          <a href="#assistant" style={{ color: '#C7A45A', fontWeight: 700, textDecoration: 'none' }}>
            المساعد الذكي يرشح لك الأفضل حسب احتياجك
          </a>
        </motion.p>
      </div>
      <style>{`
        @media (max-width: 768px) { .pricing-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
