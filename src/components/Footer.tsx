const NAV_LINKS = ['About', 'Services', 'Process', 'Results', 'Contact']

export default function Footer() {
  return (
    <footer className="bg-surface-100 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-1 h-5 bg-gold-500" />
            <span className="font-serif font-bold text-white tracking-wide">
              Meridian<span className="text-gold-500"> Advisory</span>
            </span>
          </div>

          {/* Links */}
          <nav className="flex gap-8 flex-wrap justify-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-xs text-gray-600 hover:text-gray-300 transition-colors tracking-wide uppercase"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-xs text-gray-700">
            © {new Date().getFullYear()} Meridian Advisory. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  )
}
