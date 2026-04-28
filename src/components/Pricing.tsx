import { Check } from 'lucide-react'

const plans = [
  {
    name: 'الفحص الأساسي',
    price: '299',
    currency: 'درهم',
    description: 'للسيارات الاقتصادية',
    features: [
      'فحص 75 نقطة أساسية',
      'فحص المحرك والتروس',
      'فحص الفرامل والتعليق',
      'فحص الهيكل الخارجي',
      'تقرير مكتوب',
      'صور基本ية',
    ],
    notIncluded: [
      'فحص الكمبيوتر',
      'فحص الطريق',
      'ضمان الفحص',
    ],
    popular: false,
  },
  {
    name: 'الفحص الشامل',
    price: '499',
    currency: 'درهم',
    description: 'الأكثر طلباً - الأفضل قيمة',
    features: [
      'فحص 150 نقطة شاملة',
      'فحص جميع الأنظمة',
      'فحص الكمبيوتر',
      'فحص الطريق',
      'تقرير مفصل مع صور',
      'ضمان الفحص 30 يوم',
      'توصيات الصيانة',
      'دعم فني مجاني',
    ],
    notIncluded: [],
    popular: true,
  },
  {
    name: 'الفحص الذهبي',
    price: '799',
    currency: 'درهم',
    description: 'للمستثمرين والمطاعيم',
    features: [
      'فحص 200+ نقطة',
      'كل مميزات الفحص الشامل',
      'تقييم سعر السوق',
      'مفاضلة مع سيارات مشابهة',
      'تقرير تنفيذي PDF',
      'ضمان الفحص 90 يوم',
      'متابعة售后ية شهرية',
      'استشارات مجانية',
    ],
    notIncluded: [],
    popular: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-blue-700 font-bold mb-4 tracking-wide">الأسعار</span>
          <h2 className="section-title">باقات الفحص</h2>
          <p className="section-subtitle">
            اختر الباقة المناسبة لاحتياجاتك
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-3xl overflow-hidden card-hover ${
                plan.popular ? 'ring-2 ring-blue-700 relative' : ''
              }`}
            >
              {plan.popular && (
                <div className="bg-blue-700 text-white text-center py-2 font-bold">
                  الأكثر طلباً
                </div>
              )}

              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>

                <div className="mb-8">
                  <span className="text-5xl font-extrabold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600 mr-2">{plan.currency}</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                  {plan.notIncluded.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3 opacity-50">
                      <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-gray-400 text-xs">✕</span>
                      </div>
                      <span className="text-gray-500">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`block text-center py-4 rounded-xl font-bold transition-all duration-300 ${
                    plan.popular
                      ? 'btn-primary'
                      : 'border-2 border-gray-300 text-gray-700 hover:border-blue-700 hover:text-blue-700'
                  }`}
                >
                  احجز هذه الباقة
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="text-center mt-12">
          <p className="text-gray-600">
            * الأسعار قابلة للتغيير حسب نوع وحالة السيارة
            <br />
            * فحص أكثر من سيارة في نفس الموقع خصم خاص
          </p>
        </div>
      </div>
    </section>
  )
}
