import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle, MapPin, MessageCircle } from 'lucide-react'
import { SERVICES, AVAILABLE_SLOTS, BUSINESS } from '../data/mockData'

type Step = 'need' | 'service' | 'duration' | 'slot' | 'info' | 'confirm' | 'done'

interface Message {
  id: string
  from: 'ai' | 'user'
  text: string
  options?: string[]
  isTyping?: boolean
}

interface Booking {
  service: string
  duration: number
  slot: string
  name: string
  phone: string
}

function detectService(text: string) {
  const t = text.toLowerCase()
  if (['شد', 'ألم', 'ظهر', 'رقبة', 'كتف', 'وجع', 'مؤلم'].some(k => t.includes(k))) return SERVICES[1]
  if (['رياضة', 'تمرين', 'جيم', 'رياضي'].some(k => t.includes(k))) return SERVICES[3]
  if (['عناية', 'دلال', 'راحة كاملة'].some(k => t.includes(k))) return SERVICES[4]
  if (['إجهاد', 'عضلات', 'عميق'].some(k => t.includes(k))) return SERVICES[2]
  return SERVICES[0]
}

export function AIChatBooking() {
  const [step, setStep] = useState<Step>('need')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0', from: 'ai',
      text: 'أهلاً بك في مكان هادئ 🌿 وش أكثر شيء تحتاجه اليوم؟',
      options: ['استرخاء وهدوء', 'شد عضلي أو ألم', 'إرهاق وضغط', 'مساج رياضي', 'راحة وعناية كاملة'],
    }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [booking, setBooking] = useState<Partial<Booking>>({})
  const [nameInput, setNameInput] = useState('')
  const [phoneInput, setPhoneInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const addAI = (text: string, options?: string[], delay = 800) => {
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(m => [...m, { id: Date.now().toString(), from: 'ai', text, options }])
    }, delay)
  }

  const addUser = (text: string) => {
    setMessages(m => [...m, { id: Date.now().toString() + 'u', from: 'user', text }])
  }

  const handleNeed = (text: string) => {
    addUser(text)
    const service = detectService(text)
    setBooking(b => ({ ...b, service: service.name }))
    setStep('duration')
    addAI(
      `✓ أنسب خيار لك هو "${service.name}" — ${service.description}\n\nاختار مدة الجلسة:`,
      service.durationOptions.map(d => `${d} دقيقة`)
    )
  }

  const handleDuration = (dur: string) => {
    addUser(dur)
    const mins = parseInt(dur)
    setBooking(b => ({ ...b, duration: mins }))
    setStep('slot')
    addAI('ممتاز! اختار الوقت المناسب لك:', AVAILABLE_SLOTS.map(s => s.label))
  }

  const handleSlot = (slot: string) => {
    addUser(slot)
    setBooking(b => ({ ...b, slot }))
    setStep('info')
    addAI('تمام 👍 بحتاج اسمك ورقم جوالك لتأكيد الحجز.')
  }

  const handleInfo = () => {
    if (!nameInput.trim() || !phoneInput.trim()) return
    const name = nameInput.trim()
    const phone = phoneInput.trim()
    addUser(`${name} — ${phone}`)
    setNameInput('')
    setPhoneInput('')
    setBooking(b => ({ ...b, name, phone }))
    setStep('confirm')
    addAI(
      `ممتاز يا ${name} 🌿 تأكيد حجزك:\n\n` +
      `📍 مكان هادئ للمساج — حي الكوثر، جدة\n` +
      `💆 ${booking.service}\n` +
      `⏱ ${booking.duration} دقيقة\n` +
      `🕐 ${booking.slot}\n` +
      `📱 ${phone}\n\nتؤكد الحجز؟`,
      ['نعم، أكد الحجز', 'تعديل']
    )
  }

  const handleConfirm = (choice: string) => {
    if (choice === 'تعديل') {
      addUser('أبغا أعدل')
      setStep('need')
      setBooking({})
      addAI('بالتأكيد! وش تحتاجه اليوم؟', ['استرخاء وهدوء', 'شد عضلي أو ألم', 'إرهاق وضغط', 'مساج رياضي', 'راحة وعناية كاملة'])
      return
    }
    addUser('نعم، أكد الحجز')
    setStep('done')
    addAI('تم حجز موعدك بنجاح ✅ بنرسل لك التأكيد على واتساب. ننتظرك في مكان هادئ 🌿')
  }

  const handleSend = () => {
    if (!input.trim()) return
    const text = input.trim()
    setInput('')
    if (step === 'need') handleNeed(text)
  }

  const handleOption = (opt: string) => {
    if (step === 'need') handleNeed(opt)
    else if (step === 'duration') handleDuration(opt)
    else if (step === 'slot') handleSlot(opt)
    else if (step === 'confirm') handleConfirm(opt)
  }

  return (
    <section id="assistant" style={{ padding: '80px 24px', background: '#F6EFE5' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          <h2 style={{ fontSize: 'clamp(24px,3.5vw,40px)', fontWeight: 800, color: '#2A1D15', marginBottom: 12, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
            مساعد مكان هادئ الذكي يحجز لك بدون انتظار
          </h2>
          <p style={{ fontSize: 15, color: '#6B5848', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
            جاوب على كم سؤال، والمساعد يختار الجلسة ويثبت موعدك مباشرة
          </p>
        </motion.div>

        {/* Chat window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            background: '#FFF8EE', border: '1px solid #E6D8C7',
            borderRadius: 28, overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(42,29,21,0.1)',
          }}
        >
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #2A1D15, #3D2B1F)',
            padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'rgba(199,164,90,0.2)', border: '2px solid rgba(199,164,90,0.4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
              }}>🌿</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#fff', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                  مساعد مكان هادئ الذكي
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#7B8A63' }} className="breathe" />
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>متصل الآن</span>
                </div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', fontFamily: 'monospace' }}>
              مكان هادئ للمساج
            </div>
          </div>

          {/* Messages */}
          <div style={{ height: 420, overflowY: 'auto', padding: '20px 20px 8px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <AnimatePresence>
              {messages.map(msg => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {msg.from === 'ai' ? (
                    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: '50%', flexShrink: 0, marginTop: 2,
                        background: 'linear-gradient(135deg,#C7A45A,#9F7B38)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                      }}>🌿</div>
                      <div style={{ maxWidth: '78%' }}>
                        <div style={{
                          background: '#F6EFE5', border: '1px solid #E6D8C7',
                          borderRadius: '4px 16px 16px 16px',
                          padding: '12px 16px', fontSize: 14, color: '#2A1D15',
                          lineHeight: 1.6, whiteSpace: 'pre-line',
                          fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                        }}>
                          {msg.text}
                        </div>
                        {msg.options && (
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                            {msg.options.map(opt => (
                              <button
                                key={opt}
                                onClick={() => handleOption(opt)}
                                style={{
                                  background: '#FFF8EE', border: '1.5px solid #C7A45A',
                                  color: '#9F7B38', padding: '7px 14px',
                                  borderRadius: 999, fontSize: 13, fontWeight: 600,
                                  cursor: 'pointer', fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                                  transition: 'all 0.2s',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.background = '#C7A45A'; e.currentTarget.style.color = '#fff' }}
                                onMouseLeave={e => { e.currentTarget.style.background = '#FFF8EE'; e.currentTarget.style.color = '#9F7B38' }}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <div style={{
                        background: 'linear-gradient(135deg,#C7A45A,#9F7B38)',
                        color: '#fff', borderRadius: '16px 4px 16px 16px',
                        padding: '12px 16px', maxWidth: '70%',
                        fontSize: 14, lineHeight: 1.5,
                        fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                      }}>
                        {msg.text}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing indicator */}
            {typing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'linear-gradient(135deg,#C7A45A,#9F7B38)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0,
                }}>🌿</div>
                <div style={{
                  background: '#F6EFE5', border: '1px solid #E6D8C7',
                  borderRadius: '4px 16px 16px 16px', padding: '14px 18px',
                  display: 'flex', gap: 5, alignItems: 'center',
                }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} className="typing-dot" style={{
                      width: 7, height: 7, borderRadius: '50%',
                      background: '#C7A45A', animationDelay: `${i * 0.2}s`,
                    }} />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Done state */}
            {step === 'done' && !typing && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                style={{
                  background: '#F6EFE5', border: '1.5px solid #C7A45A',
                  borderRadius: 20, padding: '20px', marginTop: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <CheckCircle size={20} color="#7B8A63" />
                  <span style={{ fontSize: 15, fontWeight: 700, color: '#2A1D15', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                    تم تأكيد الحجز ✅
                  </span>
                </div>
                <div style={{ fontSize: 13, color: '#6B5848', lineHeight: 1.8, marginBottom: 16, fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
                  <strong>الخدمة:</strong> {booking.service}<br />
                  <strong>المدة:</strong> {booking.duration} دقيقة<br />
                  <strong>الموعد:</strong> {booking.slot}<br />
                  <strong>الموقع:</strong> {BUSINESS.address}<br />
                  <strong>الحالة:</strong> مؤكد
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <a href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer" style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    background: '#F6EFE5', border: '1px solid #E6D8C7',
                    color: '#6B5848', padding: '9px 16px', borderRadius: 999,
                    textDecoration: 'none', fontSize: 13, fontWeight: 600,
                    fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                  }}>
                    <MapPin size={14} /> افتح الموقع على خرائط Google
                  </a>
                  <a href={BUSINESS.whatsapp} target="_blank" rel="noreferrer" style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    background: '#25D366', color: '#fff',
                    padding: '9px 16px', borderRadius: 999,
                    textDecoration: 'none', fontSize: 13, fontWeight: 600,
                    fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                  }}>
                    <MessageCircle size={14} /> تواصل واتساب
                  </a>
                </div>
              </motion.div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input area */}
          {step === 'info' ? (
            <div style={{ padding: '16px 20px', borderTop: '1px solid #E6D8C7', background: '#FFF8EE' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <input
                  value={nameInput}
                  onChange={e => setNameInput(e.target.value)}
                  placeholder="اسمك الكريم"
                  style={{
                    width: '100%', padding: '11px 16px',
                    border: '1.5px solid #E6D8C7', borderRadius: 12,
                    fontSize: 14, color: '#2A1D15', background: '#F6EFE5',
                    outline: 'none', fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                    boxSizing: 'border-box',
                  }}
                />
                <div style={{ display: 'flex', gap: 10 }}>
                  <input
                    value={phoneInput}
                    onChange={e => setPhoneInput(e.target.value)}
                    placeholder="رقم الجوال"
                    dir="ltr"
                    style={{
                      flex: 1, padding: '11px 16px',
                      border: '1.5px solid #E6D8C7', borderRadius: 12,
                      fontSize: 14, color: '#2A1D15', background: '#F6EFE5',
                      outline: 'none', fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                    }}
                  />
                  <button
                    onClick={handleInfo}
                    style={{
                      background: 'linear-gradient(135deg,#C7A45A,#9F7B38)',
                      color: '#fff', border: 'none', borderRadius: 12,
                      padding: '0 20px', cursor: 'pointer', fontSize: 14, fontWeight: 700,
                      fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                    }}
                  >
                    تأكيد
                  </button>
                </div>
              </div>
            </div>
          ) : step !== 'done' && step !== 'confirm' && step !== 'slot' && step !== 'duration' ? (
            <div style={{ padding: '14px 16px', borderTop: '1px solid #E6D8C7', background: '#FFF8EE', display: 'flex', gap: 10 }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="اكتب هنا أو اختر من الخيارات فوق…"
                style={{
                  flex: 1, padding: '11px 16px',
                  border: '1.5px solid #E6D8C7', borderRadius: 12,
                  fontSize: 14, color: '#2A1D15', background: '#F6EFE5',
                  outline: 'none', fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                }}
              />
              <button
                onClick={handleSend}
                style={{
                  width: 44, height: 44, borderRadius: 12, border: 'none',
                  background: 'linear-gradient(135deg,#C7A45A,#9F7B38)',
                  color: '#fff', cursor: 'pointer', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}
              >
                <Send size={16} />
              </button>
            </div>
          ) : null}
        </motion.div>
      </div>
    </section>
  )
}
