import { useState } from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, Calendar, Users, Settings, Clock, MessageSquare, X, UserX, UserCheck } from 'lucide-react'
import { MOCK_BOOKINGS, MOCK_CUSTOMERS, WHATSAPP_LOGS, SERVICES, type Booking } from '../data/mockData'

type AdminTab = 'overview' | 'bookings' | 'services' | 'hours' | 'customers' | 'whatsapp'

const STATUS_COLOR: Record<string, string> = {
  'مؤكد': '#C7A45A',
  'حضر': '#7B8A63',
  'ملغي': '#E07070',
  'لم يحضر': '#A09080',
}

export function AdminDashboard() {
  const [tab, setTab] = useState<AdminTab>('overview')
  const [bookings, setBookings] = useState<Booking[]>(MOCK_BOOKINGS)
  const [services, setServices] = useState(SERVICES.map(s => ({ ...s, priceValue: '' })))

  const updateStatus = (id: string, status: Booking['status']) => {
    setBookings(b => b.map(x => x.id === id ? { ...x, status } : x))
  }

  const NAV: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'نظرة عامة', icon: <LayoutDashboard size={16} /> },
    { id: 'bookings', label: 'الحجوزات', icon: <Calendar size={16} /> },
    { id: 'services', label: 'الخدمات', icon: <Settings size={16} /> },
    { id: 'hours', label: 'أوقات العمل', icon: <Clock size={16} /> },
    { id: 'customers', label: 'العملاء', icon: <Users size={16} /> },
    { id: 'whatsapp', label: 'واتساب', icon: <MessageSquare size={16} /> },
  ]

  const KPIs = [
    { label: 'حجوزات اليوم', value: bookings.filter(b => b.date === 'اليوم').length, color: '#C7A45A' },
    { label: 'حجوزات الأسبوع', value: bookings.length, color: '#7B8A63' },
    { label: 'الإيراد المتوقع', value: '—', color: '#9F7B38' },
    { label: 'أكثر خدمة مطلوبة', value: 'مساج علاجي', color: '#6B5848', small: true },
    { label: 'عملاء جدد', value: MOCK_CUSTOMERS.length, color: '#2A1D15' },
    { label: 'حجوزات ملغاة', value: bookings.filter(b => b.status === 'ملغي').length, color: '#E07070' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#F6EFE5', fontFamily: "'IBM Plex Sans Arabic', Tajawal" }}>
      {/* Topbar */}
      <div style={{
        background: 'linear-gradient(135deg,#2A1D15,#3D2B1F)',
        padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 22 }}>🌿</span>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#C7A45A' }}>لوحة مكان هادئ</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Admin Dashboard</div>
          </div>
        </div>
        <a href="/" style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>← الموقع</a>
      </div>

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 58px)' }}>
        {/* Sidebar */}
        <div style={{
          width: 200, background: '#FFF8EE', borderLeft: '1px solid #E6D8C7',
          padding: '20px 12px', display: 'flex', flexDirection: 'column', gap: 4, flexShrink: 0,
        }}>
          {NAV.map(n => (
            <button
              key={n.id}
              onClick={() => setTab(n.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 12px', borderRadius: 10, border: 'none', cursor: 'pointer',
                background: tab === n.id ? 'rgba(199,164,90,0.12)' : 'transparent',
                color: tab === n.id ? '#9F7B38' : '#6B5848',
                fontWeight: tab === n.id ? 700 : 500,
                fontSize: 14, fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                textAlign: 'right',
              }}
            >
              {n.icon}
              {n.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: '28px 24px', overflow: 'auto' }}>

          {/* Overview */}
          {tab === 'overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#2A1D15', marginBottom: 24 }}>نظرة عامة</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 32 }}>
                {KPIs.map(k => (
                  <div key={k.label} style={{
                    background: '#FFF8EE', border: '1px solid #E6D8C7',
                    borderRadius: 16, padding: '20px',
                  }}>
                    <div style={{ fontSize: 12, color: '#6B5848', marginBottom: 8 }}>{k.label}</div>
                    <div style={{ fontSize: k.small ? 16 : 28, fontWeight: 800, color: k.color }}>
                      {k.value}
                    </div>
                  </div>
                ))}
              </div>

              <h3 style={{ fontSize: 16, fontWeight: 700, color: '#2A1D15', marginBottom: 16 }}>آخر الحجوزات</h3>
              <div style={{ background: '#FFF8EE', border: '1px solid #E6D8C7', borderRadius: 16, overflow: 'hidden' }}>
                <BookingTable bookings={bookings.slice(0, 3)} onStatus={updateStatus} compact />
              </div>
            </motion.div>
          )}

          {/* Bookings */}
          {tab === 'bookings' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#2A1D15', marginBottom: 24 }}>الحجوزات</h2>
              <div style={{ background: '#FFF8EE', border: '1px solid #E6D8C7', borderRadius: 16, overflow: 'hidden' }}>
                <BookingTable bookings={bookings} onStatus={updateStatus} />
              </div>
            </motion.div>
          )}

          {/* Services */}
          {tab === 'services' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#2A1D15', marginBottom: 24 }}>إدارة الخدمات</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {services.map((s, i) => (
                  <div key={s.id} style={{
                    background: '#FFF8EE', border: '1px solid #E6D8C7',
                    borderRadius: 16, padding: '20px 24px',
                    display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap',
                  }}>
                    <span style={{ fontSize: 28, flexShrink: 0 }}>{s.icon}</span>
                    <div style={{ flex: 1, minWidth: 140 }}>
                      <div style={{ fontSize: 15, fontWeight: 700, color: '#2A1D15' }}>{s.name}</div>
                      <div style={{ fontSize: 13, color: '#6B5848' }}>{s.description}</div>
                    </div>
                    <input
                      placeholder="السعر (ريال)"
                      value={services[i].priceValue}
                      onChange={e => setServices(sv => sv.map((x, j) => j === i ? { ...x, priceValue: e.target.value } : x))}
                      style={{
                        width: 120, padding: '8px 12px', border: '1.5px solid #E6D8C7',
                        borderRadius: 10, fontSize: 14, color: '#2A1D15', background: '#F6EFE5',
                        outline: 'none', fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                      }}
                    />
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 13, color: '#6B5848' }}>متاحة</span>
                      <div
                        onClick={() => setServices(sv => sv.map((x, j) => j === i ? { ...x, available: !x.available } : x))}
                        style={{
                          width: 40, height: 22, borderRadius: 999, cursor: 'pointer',
                          background: services[i].available ? '#7B8A63' : '#E6D8C7',
                          position: 'relative', transition: 'background 0.2s',
                        }}
                      >
                        <div style={{
                          position: 'absolute', top: 3, width: 16, height: 16, borderRadius: '50%',
                          background: '#fff', transition: 'left 0.2s, right 0.2s',
                          right: services[i].available ? 3 : 'auto',
                          left: services[i].available ? 'auto' : 3,
                        }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Working hours */}
          {tab === 'hours' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#2A1D15', marginBottom: 24 }}>أوقات العمل</h2>
              <div style={{ background: '#FFF8EE', border: '1px solid #E6D8C7', borderRadius: 16, padding: '24px' }}>
                {['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'].map(day => (
                  <div key={day} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 0', borderBottom: '1px solid #E6D8C7' }}>
                    <span style={{ width: 70, fontSize: 14, fontWeight: 600, color: '#2A1D15' }}>{day}</span>
                    <input type="time" defaultValue="10:00" style={inputStyle} />
                    <span style={{ color: '#6B5848', fontSize: 13 }}>إلى</span>
                    <input type="time" defaultValue="22:00" style={inputStyle} />
                  </div>
                ))}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 20 }}>
                  <div>
                    <label style={labelStyle}>عدد الغرف</label>
                    <input type="number" defaultValue={3} style={{ ...inputStyle, width: '100%' }} />
                  </div>
                  <div>
                    <label style={labelStyle}>عدد الموظفين</label>
                    <input type="number" defaultValue={3} style={{ ...inputStyle, width: '100%' }} />
                  </div>
                </div>
                <button style={{
                  marginTop: 20, background: 'linear-gradient(135deg,#C7A45A,#9F7B38)',
                  color: '#fff', border: 'none', padding: '11px 28px',
                  borderRadius: 999, fontSize: 14, fontWeight: 700, cursor: 'pointer',
                  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
                }}>
                  حفظ التغييرات
                </button>
              </div>
            </motion.div>
          )}

          {/* Customers */}
          {tab === 'customers' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#2A1D15', marginBottom: 24 }}>العملاء</h2>
              <div style={{ background: '#FFF8EE', border: '1px solid #E6D8C7', borderRadius: 16, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: '#F6EFE5', borderBottom: '1px solid #E6D8C7' }}>
                      {['الاسم', 'الجوال', 'آخر حجز', 'الزيارات', 'الخدمة المفضلة'].map(h => (
                        <th key={h} style={thStyle}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_CUSTOMERS.map((c, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid #E6D8C7' }}>
                        <td style={tdStyle}><strong>{c.name}</strong></td>
                        <td style={{ ...tdStyle, direction: 'ltr', textAlign: 'left' }}>{c.phone}</td>
                        <td style={tdStyle}>{c.lastBooking}</td>
                        <td style={tdStyle}>{c.visits}</td>
                        <td style={tdStyle}>{c.favoriteService}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* WhatsApp */}
          {tab === 'whatsapp' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#2A1D15', marginBottom: 24 }}>سجل واتساب</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {WHATSAPP_LOGS.map(log => (
                  <div key={log.id} style={{
                    background: '#FFF8EE', border: '1px solid #E6D8C7',
                    borderRadius: 14, padding: '16px 20px',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: '50%', background: '#25D366',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 16, flexShrink: 0,
                      }}>💬</div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: '#2A1D15' }}>{log.type}</div>
                        <div style={{ fontSize: 13, color: '#6B5848' }}>للعميل: {log.customer}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontSize: 12, color: '#7B8A63', fontWeight: 600 }}>{log.status}</div>
                      <div style={{ fontSize: 11, color: '#A09080' }}>{log.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  padding: '8px 12px', border: '1.5px solid #E6D8C7',
  borderRadius: 10, fontSize: 14, color: '#2A1D15', background: '#F6EFE5',
  outline: 'none', fontFamily: "'IBM Plex Sans Arabic', Tajawal",
}

const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 12, fontWeight: 700,
  color: '#6B5848', marginBottom: 6,
  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
}

const thStyle: React.CSSProperties = {
  padding: '12px 16px', textAlign: 'right',
  fontSize: 12, fontWeight: 700, color: '#6B5848',
  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
}

const tdStyle: React.CSSProperties = {
  padding: '14px 16px', fontSize: 14, color: '#2A1D15',
  fontFamily: "'IBM Plex Sans Arabic', Tajawal",
}

function BookingTable({ bookings, onStatus, compact }: { bookings: Booking[], onStatus: (id: string, s: Booking['status']) => void, compact?: boolean }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr style={{ background: '#F6EFE5', borderBottom: '1px solid #E6D8C7' }}>
          {['العميل', 'الجوال', 'الخدمة', compact ? 'الوقت' : 'المدة', 'الحالة', 'إجراء'].map(h => (
            <th key={h} style={thStyle}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {bookings.map(b => (
          <tr key={b.id} style={{ borderBottom: '1px solid #E6D8C7' }}>
            <td style={tdStyle}><strong>{b.customer_name}</strong></td>
            <td style={{ ...tdStyle, direction: 'ltr', textAlign: 'left', fontSize: 12 }}>{b.customer_phone}</td>
            <td style={tdStyle}>{b.service_name}</td>
            <td style={tdStyle}>{compact ? `${b.date} ${b.time}` : `${b.duration_minutes} د`}</td>
            <td style={tdStyle}>
              <span style={{
                padding: '4px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700,
                background: `${STATUS_COLOR[b.status]}18`,
                color: STATUS_COLOR[b.status],
              }}>
                {b.status}
              </span>
            </td>
            <td style={tdStyle}>
              <div style={{ display: 'flex', gap: 6 }}>
                <button onClick={() => onStatus(b.id, 'حضر')} title="حضر" style={actionBtn('#7B8A63')}><UserCheck size={13} /></button>
                <button onClick={() => onStatus(b.id, 'ملغي')} title="إلغاء" style={actionBtn('#E07070')}><X size={13} /></button>
                <button onClick={() => onStatus(b.id, 'لم يحضر')} title="لم يحضر" style={actionBtn('#A09080')}><UserX size={13} /></button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function actionBtn(color: string): React.CSSProperties {
  return {
    width: 28, height: 28, borderRadius: 8, border: `1px solid ${color}30`,
    background: `${color}10`, color, cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }
}
