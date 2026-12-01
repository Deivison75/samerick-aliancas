import { ArrowRight, Compass, Gem, Wrench } from 'lucide-react'
import {
  ATELIER_SERVICES,
  EDITORIAL_ASSETS,
  HERO_DATA,
  buildWhatsAppUrl,
} from '../data/samerickData'

const SERVICE_ICONS = [Gem, Compass, Wrench]

/**
 * SEÇÃO 06 — ATENDIMENTO PERSONALIZADO
 * Superfície clara e delicada em contraste com o Ateliê escuro,
 * com fotografia do solitário integrada organicamente ao fundo papel-champagne.
 */
export default function PersonalizedServiceSection() {
  const scheduleHref = buildWhatsAppUrl(HERO_DATA.scheduleMessage)

  return (
    <section
      id="atendimento"
      aria-labelledby="atendimento-heading"
      className="relative isolate overflow-hidden surface-ivory-editorial text-[#1D1510] py-18 sm:py-22 lg:py-24 border-b border-[#4B3626]/14"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Coluna Esquerda: Título Editorial & Convite */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-sans text-[0.7rem] font-semibold tracking-[0.24em] uppercase text-[#4B3626]">
                Atendimento personalizado
              </span>
              <span aria-hidden="true" className="w-8 h-px bg-[#9E7A45]" />
            </div>

            <h2
              id="atendimento-heading"
              className="font-serif text-[2.4rem] sm:text-[2.85rem] xl:text-[3.2rem] leading-[1.05] font-normal text-[#1D1510] mb-5"
            >
              <em className="italic font-normal text-[#6B4E2E]">Uma experiência</em> <br />
              sob medida.
            </h2>

            <p className="font-sans text-[0.92rem] leading-[1.76] text-[#43362C] mb-8 max-w-[36ch]">
              Atendimento próximo e transparente, presencialmente em Piratininga ou pelo WhatsApp para toda a região de Bauru — com orientação tranquila para uma escolha segura e especial.
            </p>

            <a
              href={scheduleHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark-editorial px-6 py-3.5 w-fit"
            >
              <span>Agendar atendimento</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.35} />
            </a>
          </div>

          {/* Coluna Central: Fotografia do Solitário integrada ao fundo claro (sem borda dura) */}
          <div className="lg:col-span-4 flex items-center justify-center">
            <div
              className="relative w-full max-w-[440px] aspect-[4/3.6] overflow-hidden"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 72% 72% at 50% 50%, #000 44%, rgba(0,0,0,0.62) 68%, transparent 96%)',
                maskImage:
                  'radial-gradient(ellipse 72% 72% at 50% 50%, #000 44%, rgba(0,0,0,0.62) 68%, transparent 96%)',
              }}
            >
              <img
                src={EDITORIAL_ASSETS.serviceSolitaire}
                alt={EDITORIAL_ASSETS.serviceSolitaireAlt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center scale-[1.03]"
              />
            </div>
          </div>

          {/* Coluna Direita: 3 Pilares Reais do Atendimento Samérick */}
          <div className="lg:col-span-4 divide-y divide-[#4B3626]/16 border-y border-[#4B3626]/16 lg:border-y-0">
            {ATELIER_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx] || Gem
              return (
                <div key={service.number} className="py-5 first:pt-2 last:pb-2 flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-9 h-9 shrink-0 border border-[#9E7A45]/45 text-[#6B4E2E] mt-0.5">
                    <Icon className="w-4 h-4" strokeWidth={1.35} />
                  </span>
                  <div>
                    <h3 className="font-sans text-[0.74rem] font-semibold tracking-[0.2em] uppercase text-[#1D1510]">
                      {service.title}
                    </h3>
                    <p className="font-sans text-[0.84rem] leading-[1.65] text-[#43362C] mt-1.5">
                      {service.detail}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
