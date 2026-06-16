export const BUSINESS = {
  name: 'مكان هادئ للمساج',
  nameEn: 'Quiet Place Spa',
  city: 'جدة',
  area: 'حي الكوثر',
  address: 'جدة - حي الكوثر - شارع سليمان بن هشام - JFRB3500',
  phone: '+966544591911',
  phoneDisplay: '+966 54 459 1911',
  whatsapp: 'https://wa.me/966544591911',
  mapsUrl: 'https://maps.google.com/?q=جدة+حي+الكوثر+شارع+سليمان+بن+هشام',
}

export interface Service {
  id: string
  name: string
  description: string
  bestFor: string
  durationOptions: number[]
  price: string
  icon: string
  available: boolean
  keywords: string[]
}

export const SERVICES: Service[] = [
  {
    id: 'relaxation',
    name: 'مساج استرخائي',
    description: 'لتهدئة الأعصاب، تخفيف التوتر، واستعادة الهدوء بعد يوم طويل.',
    bestFor: 'التوتر والإرهاق',
    durationOptions: [30, 45, 60, 90],
    price: 'يحددها المركز',
    icon: '🌸',
    available: true,
    keywords: ['تعب', 'ضغط', 'توتر', 'استرخاء', 'إرهاق', 'تعبان', 'ضاغط', 'نوم'],
  },
  {
    id: 'therapeutic',
    name: 'مساج علاجي',
    description: 'مناسب للشد العضلي وآلام الظهر والرقبة والكتف.',
    bestFor: 'الشد والألم',
    durationOptions: [45, 60, 90],
    price: 'يحددها المركز',
    icon: '💆',
    available: true,
    keywords: ['شد', 'ألم', 'ظهر', 'رقبة', 'كتف', 'آلام', 'وجع', 'مؤلم'],
  },
  {
    id: 'deep',
    name: 'مساج عميق',
    description: 'جلسة تركّز على العضلات المتعبة وتساعد على تخفيف الإجهاد.',
    bestFor: 'الإجهاد العضلي',
    durationOptions: [45, 60, 90],
    price: 'يحددها المركز',
    icon: '🔥',
    available: true,
    keywords: ['إجهاد', 'عضلات', 'متعب', 'عميق', 'شديد'],
  },
  {
    id: 'sports',
    name: 'مساج رياضي',
    description: 'مناسب بعد التمارين أو العمل البدني لتخفيف تعب العضلات.',
    bestFor: 'الرياضيين والإجهاد',
    durationOptions: [45, 60, 90],
    price: 'يحددها المركز',
    icon: '⚡',
    available: true,
    keywords: ['رياضة', 'تمرين', 'جيم', 'رياضي', 'تعب بعد التمرين'],
  },
  {
    id: 'care',
    name: 'جلسة عناية واسترخاء',
    description: 'تجربة هادئة تجمع بين الراحة والعناية الشخصية.',
    bestFor: 'راحة كاملة',
    durationOptions: [60, 90],
    price: 'يحددها المركز',
    icon: '✨',
    available: true,
    keywords: ['عناية', 'راحة', 'كاملة', 'دلال', 'تجربة'],
  },
]

export const AVAILABLE_SLOTS = [
  { label: 'اليوم 6:30 مساءً', date: 'اليوم', time: '6:30 مساءً' },
  { label: 'اليوم 8:00 مساءً', date: 'اليوم', time: '8:00 مساءً' },
  { label: 'غداً 5:00 مساءً', date: 'غداً', time: '5:00 مساءً' },
  { label: 'غداً 9:00 مساءً', date: 'غداً', time: '9:00 مساءً' },
]

export interface Booking {
  id: string
  customer_name: string
  customer_phone: string
  service_name: string
  duration_minutes: number
  price: string
  date: string
  time: string
  status: 'مؤكد' | 'حضر' | 'ملغي' | 'لم يحضر'
  notes: string
  created_at: string
}

export const MOCK_BOOKINGS: Booking[] = [
  { id: '1', customer_name: 'أحمد م.', customer_phone: '0501234567', service_name: 'مساج علاجي', duration_minutes: 60, price: '—', date: 'اليوم', time: '6:30 مساءً', status: 'مؤكد', notes: 'ألم في الظهر', created_at: '2026-06-16' },
  { id: '2', customer_name: 'خالد ع.', customer_phone: '0559876543', service_name: 'مساج استرخائي', duration_minutes: 45, price: '—', date: 'اليوم', time: '8:00 مساءً', status: 'مؤكد', notes: '', created_at: '2026-06-16' },
  { id: '3', customer_name: 'سعد ب.', customer_phone: '0543216789', service_name: 'مساج رياضي', duration_minutes: 60, price: '—', date: 'غداً', time: '5:00 مساءً', status: 'مؤكد', notes: 'بعد تمرين', created_at: '2026-06-16' },
  { id: '4', customer_name: 'فيصل ن.', customer_phone: '0566543210', service_name: 'جلسة عناية واسترخاء', duration_minutes: 90, price: '—', date: 'غداً', time: '9:00 مساءً', status: 'مؤكد', notes: '', created_at: '2026-06-16' },
]

export const MOCK_CUSTOMERS = [
  { name: 'أحمد م.', phone: '0501234567', lastBooking: 'اليوم', visits: 3, favoriteService: 'مساج علاجي' },
  { name: 'خالد ع.', phone: '0559876543', lastBooking: 'اليوم', visits: 1, favoriteService: 'مساج استرخائي' },
  { name: 'سعد ب.', phone: '0543216789', lastBooking: 'غداً', visits: 5, favoriteService: 'مساج رياضي' },
  { name: 'فيصل ن.', phone: '0566543210', lastBooking: 'غداً', visits: 2, favoriteService: 'جلسة عناية' },
]

export const WHATSAPP_LOGS = [
  { id: '1', type: 'تأكيد حجز', customer: 'أحمد م.', time: 'منذ 5 دقائق', status: 'تم الإرسال' },
  { id: '2', type: 'تذكير موعد', customer: 'خالد ع.', time: 'منذ ساعة', status: 'تم الإرسال' },
  { id: '3', type: 'رسالة بعد الزيارة', customer: 'محمد ر.', time: 'أمس', status: 'تم الإرسال' },
  { id: '4', type: 'عرض لعميل سابق', customer: 'عبدالله ك.', time: 'أمس', status: 'تم الإرسال' },
]
