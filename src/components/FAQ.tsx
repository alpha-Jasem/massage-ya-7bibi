import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  { q: 'كيف أحجز موعد؟', a: 'تقدر تحجز مباشرة من المساعد الذكي داخل الموقع، تختار الخدمة والوقت ويتم تأكيد الموعد.' },
  { q: 'هل يوصلني تأكيد على واتساب؟', a: 'نعم، بعد تأكيد الحجز يتم إرسال ملخص الموعد على واتساب.' },
  { q: 'ما الفرق بين المساج الاسترخائي والعلاجي؟', a: 'الاسترخائي مناسب للتوتر والراحة العامة، أما العلاجي فهو أفضل للشد العضلي وآلام الظهر والرقبة.' },
  { q: 'هل أقدر أغير الموعد؟', a: 'نعم، تقدر تتواصل عبر واتساب لتعديل الموعد حسب الأوقات المتاحة.' },
  { q: 'أين موقع المركز؟', a: 'في جدة، حي الكوثر، شارع سليمان بن هشام — JFRB3500.' },
  { q: 'هل المساعد يختار لي الخدمة؟', a: 'نعم، يسألك عن احتياجك ويرشح لك الجلسة الأنسب بناءً على ما تحس فيه.' },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" style={{ padding: '80px 24px', background: '#F6EFE5' }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          <h2 style={{ fontSize: 'clamp(24px,3.5vw,40px)', fontWeight: 800, color: '#2A1D15', marginBottom: 12, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
            الأسئلة الشائعة
          </h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              style={{
                background: '#FFF8EE', border: '1px solid',
                borderColor: open === i ? '#C7A45A' : '#E6D8C7',
                borderRadius: 16, overflow: 'hidden',
                transition: 'border-color 0.2s',
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', padding: '18px 20px',
                  background: 'none', border: 'none', cursor: 'pointer', textAlign: 'right',
                }}
              >
                <span style={{ fontSize: 15, fontWeight: 700, color: '#2A1D15', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                  {faq.q}
                </span>
                <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown size={18} color={open === i ? '#C7A45A' : '#6B5848'} />
                </motion.div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ padding: '0 20px 18px', borderTop: '1px solid #E6D8C7' }}>
                      <p style={{ fontSize: 14, color: '#6B5848', lineHeight: 1.7, marginTop: 14, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
