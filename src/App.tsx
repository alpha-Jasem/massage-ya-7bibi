import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { PainSection } from './components/PainSection'
import { Services } from './components/Services'
import { Pricing } from './components/Pricing'
import { AIChatBooking } from './components/AIChatBooking'
import { WhyUs } from './components/WhyUs'
import { Reviews } from './components/Reviews'
import { LocationCard } from './components/LocationCard'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/FinalCTA'
import { AdminDashboard } from './components/AdminDashboard'
import { BUSINESS } from './data/mockData'
import { MessageCircle } from 'lucide-react'

const isAdmin = typeof window !== 'undefined' && window.location.pathname === '/admin'

function Footer() {
  return (
    <footer style={{
      background: '#2A1D15', padding: '40px 24px',
      textAlign: 'center', fontFamily: "'IBM Plex Sans Arabic', Tajawal",
    }}>
      <div style={{ fontSize: 22, marginBottom: 8 }}>🌿</div>
      <div style={{ fontSize: 16, fontWeight: 700, color: '#C7A45A', marginBottom: 4 }}>مكان هادئ للمساج</div>
      <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginBottom: 20 }}>
        {BUSINESS.address}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
        <a href="#assistant" style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>احجز موعد</a>
        <a href="#services" style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>الخدمات</a>
        <a href="#faq" style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>الأسئلة الشائعة</a>
        <a href="/admin" style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>لوحة التحكم</a>
      </div>
      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.2)', marginTop: 24 }}>
        © 2026 مكان هادئ للمساج — جميع الحقوق محفوظة
      </div>
    </footer>
  )
}

function App() {
  if (isAdmin) return <AdminDashboard />

  return (
    <div dir="rtl">
      <Header />
      <main>
        <Hero />
        <PainSection />
        <Services />
        <Pricing />
        <AIChatBooking />
        <WhyUs />
        <Reviews />
        <LocationCard />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />

      {/* Floating WhatsApp */}
      <a
        href={BUSINESS.whatsapp}
        target="_blank"
        rel="noreferrer"
        style={{
          position: 'fixed', bottom: 24, left: 24,
          width: 56, height: 56, borderRadius: '50%',
          background: '#25D366', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          textDecoration: 'none', boxShadow: '0 8px 24px rgba(37,211,102,0.45)',
          zIndex: 999, transition: 'transform 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        title="تواصل واتساب"
      >
        <MessageCircle size={26} fill="#fff" />
      </a>
    </div>
  )
}

export default App
