import { Menu, X, Phone } from 'lucide-react'

interface HeaderProps {
  isMenuOpen: boolean
  setIsMenuOpen: (isOpen: boolean) => void
}

export default function Header({ isMenuOpen, setIsMenuOpen }: HeaderProps) {
  const navLinks = [
    { href: '#services', label: 'خدماتنا' },
    { href: '#process', label: 'آلية العمل' },
    { href: '#pricing', label: 'الأسعار' },
    { href: '#testimonials', label: 'آراء العملاء' },
    { href: '#contact', label: 'تواصل معنا' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">فحص قبل الشراء</h1>
              <p className="text-xs text-blue-700">أبوظبي - الإمارات</p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-blue-700 font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Phone & CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+971507245242"
              className="flex items-center gap-2 text-blue-700 font-bold"
            >
              <Phone className="w-5 h-5" />
              <span>+971 50 724 5242</span>
            </a>
            <a href="#contact" className="btn-primary text-sm py-3 px-6">
              احجز فحص الآن
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-700"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-6 border-t">
            <nav className="flex flex-col gap-4 mb-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-700 hover:text-blue-700 font-medium py-2"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-4">
              <a
                href="tel:+971507245242"
                className="flex items-center justify-center gap-2 text-blue-700 font-bold py-3"
              >
                <Phone className="w-5 h-5" />
                <span>+971 50 724 5242</span>
              </a>
              <a href="#contact" className="btn-primary text-center">
                احجز فحص الآن
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
