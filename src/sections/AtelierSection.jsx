import { ArrowRight } from 'lucide-react'
import { EDITORIAL_ASSETS } from '../data/samerickData'

/**
 * SEÇÃO 05 — ATELIÊ SAMÉRICK
 * Composição cinematográfica contínua em três áreas integradas (sem caixas ou bordas):
 * - Esquerda: Gravação artesanal (recurso conceitual) com máscara suave.
 * - Centro: Conteúdo institucional e narrativa artesanal.
 * - Direita: Logo Samérick cravada em baixo relevo como assinatura sutil.
 */
export default function AtelierSection() {
  return (
    <section
      id="atelie"
      aria-labelledby="atelie-heading"
      className="relative isolate overflow-hidden bg-[#140F0C] text-[#F0E6D7]"
    >
      {/* DESKTOP: Composição Contínua de 3 Áreas Cinematográficas */}
      <div className="hidden lg:block relative min-h-[500px] xl:min-h-[540px]">
        {/* Área Esquerda: Gravação artesanal fundida ao espresso */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[52%]"
          style={{
            WebkitMaskImage:
              'linear-gradient(90deg, #000 0%, #000 58%, rgba(0,0,0,0.68) 76%, rgba(0,0,0,0.18) 90%, transparent 100%)',
            maskImage:
              'linear-gradient(90deg, #000 0%, #000 58%, rgba(0,0,0,0.68) 76%, rgba(0,0,0,0.18) 90%, transparent 100%)',
          }}
        >
          <img
            src={EDITORIAL_ASSETS.atelierEngraving}
            alt={EDITORIAL_ASSETS.atelierEngravingAlt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-[42%_52%] brightness-[0.94] contrast-[1.06]"
          />
        </div>

        {/* Área Direita: Logo Samérick cravada em baixo relevo (assinatura tátil discreta) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[34%]"
          style={{
            WebkitMaskImage:
              'linear-gradient(270deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.78) 46%, rgba(0,0,0,0.28) 74%, transparent 100%)',
            maskImage:
              'linear-gradient(270deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.78) 46%, rgba(0,0,0,0.28) 74%, transparent 100%)',
          }}
        >
          <img
            src={EDITORIAL_ASSETS.logoDebossed}
            alt={EDITORIAL_ASSETS.logoDebossedAlt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-[72%_50%] brightness-[0.92] contrast-[1.08]"
          />
        </div>

        {/* Continuidade luminosa quente no topo e na base */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#140F0C]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#140F0C]/65 to-transparent"
        />

        {/* Área Central: Conteúdo Institucional (posicionado com respiração entre as duas fotografias) */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-12 xl:px-16 py-24 xl:py-28 grid grid-cols-12 items-center">
          <div className="col-start-6 col-span-5 xl:col-start-6 xl:col-span-5">
            <div className="flex items-center gap-3.5 mb-5">
              <span className="font-sans text-[0.7rem] font-medium tracking-[0.26em] uppercase text-[#C9A46A]">
                Ateliê Samérick
              </span>
              <span aria-hidden="true" className="w-9 h-px bg-[#B28C53]/80" />
            </div>

            <h2
              id="atelie-heading"
              className="font-serif text-[2.85rem] xl:text-[3.35rem] leading-[1.06] font-light text-[#F0E6D7] mb-6"
            >
              Tradição artesanal <br />
              em cada detalhe.
            </h2>

            <p className="font-sans text-[0.94rem] leading-[1.8] text-[#D8C9B4]/92 max-w-[44ch] mb-8">
              Do desenho ao acabamento, cada aliança carrega atenção aos mínimos detalhes, agilidade no cuidado e a durabilidade pensada para quem valoriza o que é feito para atravessar a vida.
            </p>

            <a href="#consulta" className="btn-gold-editorial px-7 py-3.5 w-fit">
              <span>Iniciar consulta sob medida</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.35} />
            </a>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET: Composição Atmosférica Adaptada */}
      <div className="lg:hidden relative">
        <div className="relative min-h-[420px] sm:min-h-[460px] flex items-center">
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <img
              src={EDITORIAL_ASSETS.atelierEngraving}
              alt={EDITORIAL_ASSETS.atelierEngravingAlt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-[66%_52%] brightness-[0.86]"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(100deg, #140F0C 0%, rgba(20, 15, 12, 0.92) 40%, rgba(20, 15, 12, 0.52) 72%, rgba(20, 15, 12, 0.25) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 w-full px-5 sm:px-8 py-16">
            <div className="max-w-[24rem]">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-sans text-[0.68rem] font-medium tracking-[0.24em] uppercase text-[#C9A46A]">
                  Ateliê Samérick
                </span>
                <span aria-hidden="true" className="w-8 h-px bg-[#B28C53]/80" />
              </div>

              <h2 className="font-serif text-[2.25rem] sm:text-[2.7rem] leading-[1.08] font-light text-[#F0E6D7] mb-4">
                Tradição artesanal em cada detalhe.
              </h2>

              <p className="font-sans text-[0.88rem] leading-[1.72] text-[#D8C9B4]/92 mb-7">
                Do desenho ao acabamento, cada aliança carrega atenção aos mínimos detalhes, agilidade e o cuidado de quem entende o valor do que é para sempre.
              </p>

              <a href="#consulta" className="btn-gold-editorial px-6 py-3.5 w-fit">
                <span>Iniciar consulta</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.35} />
              </a>
            </div>
          </div>
        </div>

        {/* Assinatura tátil em baixo relevo preservada como detalhe elegante no mobile */}
        <div className="relative h-28 sm:h-32 overflow-hidden border-t border-[#B28C53]/18">
          <img
            src={EDITORIAL_ASSETS.logoDebossed}
            alt={EDITORIAL_ASSETS.logoDebossedAlt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-[70%_52%] opacity-85"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#140F0C] via-[#140F0C]/55 to-transparent flex items-center px-5 sm:px-8"
          >
            <p className="font-serif italic text-[1.05rem] text-[#D4C2A7]/90">
              Fabricação própria em Piratininga, SP
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
