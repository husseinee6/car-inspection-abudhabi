import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { href: '#services', label: 'خدماتنا' },
    { href: '#process', label: 'آلية العمل' },
    { href: '#pricing', label: 'الأسعار' },
    { href: '#contact', label: 'تواصل معنا' },
  ]

  const services = [
    'الفحص الكامل',
    'فحص الهيكل',
    'فحص ميكانيكي',
    'فحص كهربائي',
    'فحص محرك',
    'فحص برمجي',
  ]

  const locations = [
    'أبوظبي',
    'دبي',
    'العين',
    'الشارقة',
    'رأس الخيمة',
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold">فحص قبل الشراء</h3>
                <p className="text-sm text-gray-400">أبوظبي - الإمارات</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              خدمات فحص سيارات احترافية في الإمارات. نساعدك على اتخاذ قرار شراء آمن ومبني على معلومات موثوقة.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-pink-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">خدماتنا</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#services" className="text-gray-400 hover:text-white transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">تواصل معنا</h4>
            <div className="space-y-4">
              <a href="tel:+971507245242" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Phone className="w-5 h-5 text-blue-500" />
                <span>+971 50 724 5242</span>
              </a>
              <a href="mailto:info@checkabudhabi.ae" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5 text-blue-500" />
                <span>info@checkabudhabi.ae</span>
              </a>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                <span>أبوظبي، الإمارات العربية المتحدة</span>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mt-8">
              <p className="text-sm text-gray-500 mb-3">طرق الدفع</p>
              <div className="flex gap-2">
                <div className="bg-gray-800 px-3 py-2 rounded-lg text-xs font-medium">نقدي</div>
                <div className="bg-gray-800 px-3 py-2 rounded-lg text-xs font-medium">تحويل بنكي</div>
                <div className="bg-gray-800 px-3 py-2 rounded-lg text-xs font-medium">بطاقة</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} فحص قبل الشراء. جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
              <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
