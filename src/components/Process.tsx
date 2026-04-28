import { Phone, Calendar, Car, FileText, Check } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'اتصل بنا',
    description: 'تواصل معنا هاتفياً أو عبر الواتساب لحجز موعد الفحص',
    icon: Phone,
  },
  {
    number: '02',
    title: 'حدد الموعد',
    description: 'نرشح لك أماكن الفحص المعتمدة أو نأتي لموقعك',
    icon: Calendar,
  },
  {
    number: '03',
    title: 'الفحص المبدئي',
    description: 'فحص أولي سريع لتحديد حالة السيارة الأساسية',
    icon: Car,
  },
  {
    number: '04',
    title: 'التقرير الشامل',
    description: 'استلم تقريراً مفصلاً مع الصور والتوصيات',
    icon: FileText,
  },
  {
    number: '05',
    title: 'قرارك الآمن',
    description: 'قرر شراء السيارة أو التفاوض بثقة بناءً على التقرير',
    icon: Check,
  },
]

export default function Process() {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-blue-700 font-bold mb-4 tracking-wide">آلية العمل</span>
          <h2 className="section-title">كيف نعمل؟</h2>
          <p className="section-subtitle">
            عملية بسيطة وشفافة في 5 خطوات فقط
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-l from-blue-700 to-blue-300 transform -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl p-6 shadow-lg card-hover text-center relative z-10">
                  {/* Step Number */}
                  <div className="absolute -top-4 right-1/2 transform translate-x-1/2 w-10 h-10 bg-blue-700 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {step.number}
                  </div>

                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-4 mt-4">
                    <step.icon className="w-8 h-8 text-blue-700" />
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-l from-blue-50 to-blue-100 rounded-2xl p-8">
            <div className="text-right">
              <h3 className="text-xl font-bold text-gray-900 mb-1">جاهز للفحص؟</h3>
              <p className="text-gray-600">فريقنا جاهز لخدمتك على مدار الساعة</p>
            </div>
            <a
              href="tel:+971507245242"
              className="btn-primary whitespace-nowrap"
            >
              اتصل الآن: +971 50 724 5242
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
