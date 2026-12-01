import { ArrowRight, AtSign, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BRAND, NAV_LINKS, buildWhatsAppUrl } from '../data/samerickData'
import BrandMark from './BrandMark'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    'Olá, Samérick Alianças. Vim pelo site e gostaria de agendar um atendimento.'
  )

  return (
    <footer className="relative surface-espresso text-[#F0E6D7] pt-16 pb-36 md:pt-20 md:pb-16 border-t border-[#B28C53]/22">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#B28C53]/18 items-start">
          {/* Coluna 1: Marca Oficial */}
          <div className="md:col-span-3">
            <BrandMark className="mb-4" />
            <p className="font-sans text-[0.84rem] leading-[1.72] text-[#D4C2A7]/82 max-w-xs">
              Fabricação própria de alianças em Ouro 18k, Prata 950 e Moeda Antiga em Piratininga, SP.
            </p>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="md:col-span-2 md:border-l md:border-[#B28C53]/18 md:pl-7">
            <p className="font-sans text-[0.66rem] font-medium tracking-[0.22em] uppercase text-[#C9A46A] mb-3.5">
              Navegação
            </p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-[0.84rem] text-[#D4C2A7]/85 hover:text-[#F0E6D7] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Vamos Conversar CTA */}
          <div className="md:col-span-4">
            <p className="font-sans text-[0.68rem] font-medium tracking-[0.22em] uppercase text-[#C9A46A] mb-2.5">
              Vamos conversar?
            </p>
            <p className="font-sans text-[0.86rem] leading-[1.72] text-[#D4C2A7]/85 mb-5 max-w-sm">
              Tire suas dúvidas, conheça nossas peças e agende um atendimento presencial em Piratininga ou online pelo WhatsApp.
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-editorial px-6 py-3"
            >
              <span>Agendar atendimento</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.35} />
            </a>
          </div>

          {/* Coluna 4: Canais Reais de Atendimento */}
          <div className="md:col-span-3 space-y-3 font-sans text-[0.84rem] text-[#D4C2A7]">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-[#F0E6D7] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#C9A46A] shrink-0" strokeWidth={1.35} />
              <span>{BRAND.whatsappDisplay} (WhatsApp)</span>
            </a>

            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-3 hover:text-[#F0E6D7] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C9A46A] shrink-0" strokeWidth={1.35} />
              <span>{BRAND.whatsappDisplay}</span>
            </a>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-[#F0E6D7] transition-colors"
            >
              <AtSign className="w-4 h-4 text-[#C9A46A] shrink-0" strokeWidth={1.35} />
              <span>{BRAND.instagramHandle}</span>
            </a>

            <div className="flex items-start gap-3 text-[#D4C2A7]/80">
              <MapPin className="w-4 h-4 text-[#C9A46A] shrink-0 mt-0.5" strokeWidth={1.35} />
              <span className="leading-[1.55]">{BRAND.address.full}</span>
            </div>
          </div>
        </div>

        {/* Assinatura & Horários */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-sans text-[0.74rem] text-[#D4C2A7]/68">
          <p>
            © {CURRENT_YEAR} {BRAND.name} • {BRAND.hoursSummary}
          </p>
          <p className="tracking-[0.04em]">{BRAND.footerCredit}</p>
        </div>
      </div>
    </footer>
  )
}
