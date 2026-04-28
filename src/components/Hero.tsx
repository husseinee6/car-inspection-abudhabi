import { Shield, Clock, Award, Phone } from 'lucide-react'

export default function Hero() {
  const stats = [
    { value: '+5000', label: 'سيارة تم فحصها' },
    { value: '98%', label: 'نسبة رضا العملاء' },
    { value: '24/7', label: 'خدمة متواصلة' },
  ]

  const features = [
    {
      icon: Shield,
      title: 'ضمان الجودة',
      description: 'فحص شامل يغطي جميع جوانب السيارة',
    },
    {
      icon: Clock,
      title: 'سرعة الإنجاز',
      description: 'تقرير مفصل خلال 24 ساعة',
    },
    {
      icon: Award,
      title: 'خبراء معتمدين',
      description: 'فريق من المهندسين المتخصصين',
    },
  ]

  return (
    <section className="relative pt-20 min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-bl from-blue-900 via-blue-800 to-blue-700" />
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100" height="100" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-40 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm">متاحون الآن في أبوظبي</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              لا تشتري سيارة
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-yellow-300 to-yellow-500">
                {' '}
                قبل ما تفحصها
              </span>
            </h1>

            <p className="text-xl text-blue-100 mb-8 max-w-xl">
              خدمة فحص سيارات احترافية قبل الشراء في أبوظبي. نكشف لك الحقيقة الكاملة
              عن حالة السيارة体制机制 رضوخ لأموالك.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="#contact"
                className="bg-gradient-to-l from-yellow-400 to-yellow-500 text-gray-900 px-8 py-4 rounded-xl font-bold text-lg
                         hover:shadow-xl hover:shadow-yellow-400/30 transition-all duration-300 transform hover:-translate-y-1 text-center"
              >
                احجز فحص الآن
              </a>
              <a
                href="tel:+971507245242"
                className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold
                         hover:bg-white/20 transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
                <span>+971 50 724 5242</span>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-extrabold text-yellow-400">{stat.value}</div>
                  <div className="text-sm text-blue-100">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Features Card */}
          <div className="relative">
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">مميزات خدمتنا</h3>
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-blue-700" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{feature.title}</h4>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Car Inspection Image Placeholder */}
              <div className="mt-8 bg-gradient-to-l from-gray-100 to-gray-50 rounded-2xl p-6 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                    </svg>
                  </div>
                  <p className="text-gray-600 font-medium">فحص شامل 150 نقطة</p>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
              متاح اليوم
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
