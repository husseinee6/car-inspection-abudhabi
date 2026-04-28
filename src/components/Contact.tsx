import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    carBrand: '',
    carModel: '',
    carYear: '',
    location: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'اتصل بنا',
      details: ['+971 50 724 5242', '+971 2 123 4567'],
      link: 'tel:+971507245242',
    },
    {
      icon: Mail,
      title: 'البريد الإلكتروني',
      details: ['info@checkabudhabi.ae', 'support@checkabudhabi.ae'],
      link: 'mailto:info@checkabudhabi.ae',
    },
    {
      icon: MapPin,
      title: 'العنوان',
      details: ['أبوظبي، الإمارات العربية المتحدة', 'فرع دبي - شارع الشيخ زايد'],
      link: null,
    },
    {
      icon: Clock,
      title: 'ساعات العمل',
      details: ['السبت - الخميس: 8 صباحاً - 8 مساءً', 'الجمعة: 2 مساءً - 8 مساءً'],
      link: null,
    },
  ]

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-blue-700 font-bold mb-4 tracking-wide">تواصل معنا</span>
          <h2 className="section-title">احجز موعد الفحص</h2>
          <p className="section-subtitle">
            املأ النموذج أو اتصل بنا مباشرة للحجز
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">معلومات التواصل</h3>

            <div className="space-y-6 mb-12">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-blue-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                    {item.link ? (
                      <a href={item.link} className="text-gray-600 hover:text-blue-700 transition-colors">
                        {item.details.map((detail, dIndex) => (
                          <div key={dIndex}>{detail}</div>
                        ))}
                      </a>
                    ) : (
                      item.details.map((detail, dIndex) => (
                        <p key={dIndex} className="text-gray-600">{detail}</p>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Card */}
            <div className="bg-gradient-to-l from-blue-700 to-blue-900 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">هل تحتاج مساعدة فورية؟</h3>
              <p className="text-blue-100 mb-6">
                تواصل معنا عبر الواتساب للحجز السريع والاستفسارات
              </p>
              <a
                href="https://wa.me/971507245242"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span>تواصل عبر الواتساب</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-6">نموذج الحجز</h3>

            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">تم الإرسال بنجاح!</h4>
                <p className="text-gray-600">سنتواصل معك خلال دقائق</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">الاسم الكامل *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="محمد أحمد"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">رقم الهاتف *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="+971 50 XXX XXXX"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">ماركة السيارة *</label>
                    <input
                      type="text"
                      name="carBrand"
                      required
                      value={formData.carBrand}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Toyota"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">الموديل *</label>
                    <input
                      type="text"
                      name="carModel"
                      required
                      value={formData.carModel}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Camry"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">السنة *</label>
                    <input
                      type="text"
                      name="carYear"
                      required
                      value={formData.carYear}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="2022"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">الموقع *</label>
                  <input
                    type="text"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="أبوظبي - المدينة"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">ملاحظات إضافية</label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    placeholder="أي ملاحظات أو استفسارات..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-3"
                >
                  <Send className="w-5 h-5" />
                  <span>إرسال طلب الحجز</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
