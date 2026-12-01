import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { BRAND, HERO_DATA, NAV_LINKS, buildWhatsAppUrl } from '../data/samerickData'
import BrandMark from './BrandMark'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const scheduleHref = buildWhatsAppUrl(HERO_DATA.scheduleMessage)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#140F0C] border-b border-[#B28C53]/22 py-3.5'
            : 'bg-gradient-to-b from-[#140F0C]/85 via-[#140F0C]/40 to-transparent py-5 lg:py-6'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 flex items-center justify-between gap-6">
          {/* Left: Official Logo + Subtle Divider (Desktop) */}
          <div className="flex items-center gap-6 xl:gap-8 shrink-0">
            <BrandMark compact />
            <span
              aria-hidden="true"
              className="hidden lg:block h-6 w-px bg-[#D4C2A7]/22"
            />
          </div>

          {/* Center: Discrete Editorial Navigation (Desktop) */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7 xl:gap-10"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-[0.7rem] font-medium tracking-[0.22em] uppercase text-[#D4C2A7]/88 hover:text-[#F0E6D7] transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#B28C53] after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Desktop Schedule CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href={scheduleHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-editorial px-5 xl:px-6 py-2.5"
            >
              <span>Agendar atendimento</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.35} />
            </a>
          </div>

          {/* Right: Mobile Compact Actions (matching mobile reference) */}
          <div className="flex lg:hidden items-center gap-3">
            <a
              href={scheduleHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-[#B28C53]/70 bg-[#140F0C]/45 px-3.5 py-2 text-[0.65rem] font-medium tracking-[0.18em] uppercase text-[#F0E6D7] hover:border-[#C9A46A] transition-colors"
            >
              Agendar
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
              className="inline-flex items-center justify-center w-10 h-10 text-[#D4C2A7] hover:text-[#F0E6D7] transition-colors cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-6 h-6" strokeWidth={1.35} />
              ) : (
                <Menu className="w-6 h-6" strokeWidth={1.35} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 lg:hidden surface-espresso transition-opacity duration-400 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col justify-between h-full pt-24 pb-10 px-6 sm:px-10 overflow-y-auto">
          <nav aria-label="Menu mobile" className="flex flex-col border-t border-[#B28C53]/20">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between py-5 border-b border-[#B28C53]/16 group"
              >
                <span className="font-serif text-[2rem] font-light text-[#F0E6D7] group-hover:text-[#C9A46A] transition-colors">
                  {link.label}
                </span>
                <span className="font-sans text-[0.68rem] tracking-[0.2em] text-[#B28C53]/80">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="pt-8 space-y-5">
            <a
              href={scheduleHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-gold-editorial w-full py-4 px-6"
            >
              <span>Agendar atendimento</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.35} />
            </a>

            <div className="flex flex-col gap-1 text-[0.78rem] text-[#D4C2A7]/75">
              <p>{BRAND.address.full}</p>
              <p>
                {BRAND.whatsappDisplay} • {BRAND.instagramHandle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
