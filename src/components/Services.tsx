import { CheckCircle, AlertTriangle, Droplet, Zap, Gauge, Monitor } from 'lucide-react'

const services = [
  {
    id: 1,
    title: 'الفحص الكامل',
    description: 'فحص شامل يغطي جميع أنظمة السيارة',
    icon: CheckCircle,
    features: [
      'فحص المحرك وعلبة التروس',
      'فحص نظام التعليق والمكابح',
      'فحص الكهرباء والإلكترونيات',
      'فحص الهيكل والطلاء',
      'فحص داخلية السيارة',
      'فحص أنظمة الأمان',
      'تقرير صور مفصل',
      'توصيات الصيانة',
    ],
    popular: true,
  },
  {
    id: 2,
    title: 'فحص الهيكل',
    description: 'فحص دقيق لدهان وكaredo الهيكل',
    icon: AlertTriangle,
    features: [
      'كشف التلاعب بالعداد',
      'فحص حوادث سابقة',
      'كشف الطبقات المتكررة',
      'فحص الصدأ والتآكل',
      'توثيق بالصور',
      'تقدير تكلفة الإصلاح',
    ],
    popular: false,
  },
  {
    id: 3,
    title: 'فحص ميكانيكي',
    description: 'فحص شامل للأنظمة الميكانيكية',
    icon: Droplet,
    features: [
      'فحص مستوى سوائل',
      'فحص التسريبات',
      'فحص نظام التبريد',
      'فحص نظام العادم',
      'فحص التربو والشاحن',
      'فحص ناقل الحركة',
    ],
    popular: false,
  },
  {
    id: 4,
    title: 'فحص كهربائي',
    description: 'فحص شامل للأنظمة الإلكترونية',
    icon: Zap,
    features: [
      'فحص البطارية',
      'فحص الدينامو',
      'فحص كمبيوتر السيارة',
      'فحص الحساسات',
      'فحص الأنوار',
      'فحص التكييف',
    ],
    popular: false,
  },
  {
    id: 5,
    title: 'فحص محرك',
    description: 'تشخيص دقيق لحالة المحرك',
    icon: Gauge,
    features: [
      'فحص ضغط الأسطوانات',
      'فحص زيت المحرك',
      'فحص الضوضاء غير الطبيعية',
      'فحص الأداء',
      'فحص استهلاك الوقود',
      'فحص نظام الحقن',
    ],
    popular: false,
  },
  {
    id: 6,
    title: 'فحص برمجي',
    description: 'فحص برمجيات السيارة وأنظمتها',
    icon: Monitor,
    features: [
      'فحص كمبيوتر المحرك',
      'فحص أكواد الأعطال',
      'فحص التحديثات',
      'فحص الشاشة والنظام',
      'فحص الكاميرات',
      'فحص نظام الملاحة',
    ],
    popular: false,
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-blue-700 font-bold mb-4 tracking-wide">خدماتنا</span>
          <h2 className="section-title">فحوصات احترافية شاملة</h2>
          <p className="section-subtitle">
            نقدم مجموعة متكاملة من خدمات الفحص لضمان سلامتك وشراء سيارة موثوقة
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className={`bg-white rounded-2xl p-8 card-hover relative overflow-hidden ${
                service.popular ? 'ring-2 ring-blue-700' : ''
              }`}
            >
              {service.popular && (
                <div className="absolute top-4 left-4 bg-blue-700 text-white text-xs font-bold px-3 py-1 rounded-full">
                  الأكثر طلباً
                </div>
              )}

              <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center mb-6">
                <service.icon className="w-7 h-7 text-blue-700" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>

              <ul className="space-y-3">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-700">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
