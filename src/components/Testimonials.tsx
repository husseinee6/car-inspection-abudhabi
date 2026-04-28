import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'أحمد محمد',
    role: 'رجل أعمال',
    location: 'أبوظبي',
    content: 'خدمة ممتازة! كشفوا لي أن السيارة فيها مشاكل في المحرك كان ممكن تكلفني آلاف. التقرير كان مفصل جداً مع صور واضحة. أنصح الجميع.',
    rating: 5,
    car: 'BMW 520i 2022',
  },
  {
    id: 2,
    name: 'سارة خالد',
    role: 'موظفة',
    location: 'العين',
    content: 'كنت مرتابة من شراء سيارة مستعملة، لكن مع هذا الفحص أحسيت بالأمان. الفريق محترف جداً والتقرير وافي. شكراً جزيلاً!',
    rating: 5,
    car: 'Toyota Camry 2021',
  },
  {
    id: 3,
    name: 'عبدالله سالم',
    role: 'تاجر سيارات',
    location: 'دبي',
    content: 'كتاجر سيارات، أتعامل معهم بشكل مستمر. دقة عالية في الفحص والتوصيات واقعية. أفضل خدمة فحص في الإمارات.',
    rating: 5,
    car: 'Mercedes E-Class 2023',
  },
  {
    id: 4,
    name: 'نورة حسن',
    role: 'أم',
    location: 'أبوظبي',
    content: 'فحص شامل فعلاً! فحصوا لي السيارة بالتفصيل وكتشفوا صدأ خفي تحت السيارة. قدروا يوفروا علي الكثير من المشاكل.',
    rating: 5,
    car: 'Honda CR-V 2020',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-blue-700 font-bold mb-4 tracking-wide">آراء العملاء</span>
          <h2 className="section-title">ماذا يقول عملاؤنا</h2>
          <p className="section-subtitle">
            آلاف العملاء الموثوقين يثقون بخدماتنا
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-50 rounded-2xl p-8 card-hover"
            >
              <Quote className="w-10 h-10 text-blue-200 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">
                    {testimonial.role} • {testimonial.location}
                  </p>
                  <p className="text-blue-700 text-sm font-medium">
                    {testimonial.car}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-8 mt-16">
          <div className="text-center">
            <div className="text-4xl font-extrabold text-blue-700 mb-2">+5000</div>
            <p className="text-gray-600">عميل سعيد</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-blue-700 mb-2">4.9/5</div>
            <p className="text-gray-600">تقييم Google</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-blue-700 mb-2">98%</div>
            <p className="text-gray-600">نسبة الرضا</p>
          </div>
        </div>
      </div>
    </section>
  )
}
