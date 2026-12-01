import { useEffect, useRef, useState } from 'react'
import { ArrowRight, MapPin, Navigation, Phone } from 'lucide-react'
import { BRAND, buildWhatsAppUrl } from '../data/samerickData'

export default function LocationSection() {
  const mapContainerRef = useRef(null)
  const [shouldLoadMap, setShouldLoadMap] = useState(false)

  useEffect(() => {
    const el = mapContainerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoadMap(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true)
          observer.disconnect()
        }
      },
      { rootMargin: '240px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const visitHref = buildWhatsAppUrl(
    'Olá, Samérick Alianças. Gostaria de agendar uma visita em Piratininga ou atendimento online.'
  )

  const mapEmbedUrl = `https://www.google.com/maps?q=${BRAND.address.mapsQuery}&output=embed`

  return (
    <section
      id="contato"
      aria-labelledby="contato-heading"
      className="relative surface-ivory-editorial text-[#1D1510] py-18 sm:py-24 lg:py-28 border-b border-[#B28C53]/30"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Coluna Esquerda: Endereço Real, Horários e Canais de Contato */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-sans text-[0.7rem] font-semibold tracking-[0.24em] uppercase text-[#4B3626]">
                  Localização &amp; Contato
                </span>
                <span aria-hidden="true" className="w-8 h-px bg-[#9E7A45]" />
              </div>

              <h2
                id="contato-heading"
                className="font-serif text-[2.4rem] sm:text-[3rem] leading-[1.06] text-[#1D1510] mb-5"
              >
                Visite a Samérick em{' '}
                <em className="italic font-normal text-[#6B4E2E]">Piratininga</em> ou fale online.
              </h2>

              <p className="font-sans text-[0.92rem] leading-[1.76] text-[#43362C] mb-8">
                Atendemos casais presencialmente em Piratininga e toda a região de Bauru, além de atendimento ágil pelo WhatsApp com fotos, vídeos e orientação completa.
              </p>

              <dl className="border-t border-[#4B3626]/18 mb-8">
                <div className="py-4 border-b border-[#4B3626]/14">
                  <dt className="font-sans text-[0.68rem] font-semibold tracking-[0.2em] uppercase text-[#5A4B3F] mb-1.5">
                    Endereço
                  </dt>
                  <dd className="font-sans text-[0.94rem] text-[#1D1510] leading-[1.6]">
                    {BRAND.address.street} — {BRAND.address.neighborhood}
                    <br />
                    {BRAND.address.city} • CEP {BRAND.address.postalCode}
                    <div className="mt-2.5 flex flex-wrap gap-4">
                      <a
                        href={BRAND.address.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-[0.16em] uppercase text-[#6B4E2E] hover:text-[#1D1510] transition-colors border-b border-[#9E7A45]/55 pb-0.5"
                      >
                        <Navigation className="w-3.5 h-3.5" strokeWidth={1.45} />
                        <span>Traçar rota no Google Maps</span>
                      </a>
                    </div>
                  </dd>
                </div>

                <div className="py-4 border-b border-[#4B3626]/14">
                  <dt className="font-sans text-[0.68rem] font-semibold tracking-[0.2em] uppercase text-[#5A4B3F] mb-1.5">
                    Horário de atendimento
                  </dt>
                  <dd className="space-y-1 font-sans text-[0.92rem] text-[#1D1510]">
                    {BRAND.hours.map((row) => (
                      <div key={row.days} className="flex items-baseline justify-between gap-4">
                        <span className="text-[#43362C]">{row.days}</span>
                        <span className="font-medium">{row.time}</span>
                      </div>
                    ))}
                  </dd>
                </div>

                <div className="py-4 border-b border-[#4B3626]/14 flex items-baseline justify-between gap-4">
                  <dt className="font-sans text-[0.68rem] font-semibold tracking-[0.2em] uppercase text-[#5A4B3F]">
                    WhatsApp
                  </dt>
                  <dd>
                    <a
                      href={visitHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-[0.94rem] font-medium text-[#1D1510] hover:text-[#6B4E2E] transition-colors"
                    >
                      {BRAND.whatsappDisplay}
                    </a>
                  </dd>
                </div>

                <div className="py-4 border-b border-[#4B3626]/14 flex items-baseline justify-between gap-4">
                  <dt className="font-sans text-[0.68rem] font-semibold tracking-[0.2em] uppercase text-[#5A4B3F]">
                    Telefone
                  </dt>
                  <dd>
                    <a
                      href={BRAND.phoneHref}
                      className="inline-flex items-center gap-1.5 font-sans text-[0.94rem] font-medium text-[#1D1510] hover:text-[#6B4E2E] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#6B4E2E]" strokeWidth={1.4} />
                      <span>Ligar para {BRAND.whatsappDisplay}</span>
                    </a>
                  </dd>
                </div>

                <div className="py-4 border-b border-[#4B3626]/14 flex items-baseline justify-between gap-4">
                  <dt className="font-sans text-[0.68rem] font-semibold tracking-[0.2em] uppercase text-[#5A4B3F]">
                    Instagram
                  </dt>
                  <dd>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-[0.94rem] font-medium text-[#1D1510] hover:text-[#6B4E2E] transition-colors"
                    >
                      {BRAND.instagramHandle}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={visitHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark-editorial px-7 py-3.5 w-full sm:w-fit"
              >
                <span>Agendar atendimento</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.35} />
              </a>

              <a
                href={BRAND.address.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#4B3626]/28 px-5 py-3.5 text-[0.7rem] font-medium tracking-[0.16em] uppercase text-[#3E2C1E] hover:border-[#1D1510] hover:text-[#1D1510] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" strokeWidth={1.4} />
                <span>Abrir no Maps</span>
              </a>
            </div>
          </div>

          {/* Coluna Direita: Mapa Interativo Google Maps (Lazy-loaded via IntersectionObserver) */}
          <div ref={mapContainerRef} className="lg:col-span-7 flex flex-col">
            <div className="relative isolate z-0 w-full min-h-[360px] sm:min-h-[440px] lg:h-full border border-[#4B3626]/20 overflow-hidden bg-[#DDD4C7]">
              {shouldLoadMap ? (
                <iframe
                  title="Mapa interativo da Samérick Alianças em Piratininga, SP"
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[360px] sm:min-h-[440px] border-0 grayscale-[35%] sepia-[14%] contrast-[0.98] hover:grayscale-0 hover:sepia-0 transition-all duration-700"
                />
              ) : (
                <div className="w-full h-full min-h-[360px] flex flex-col items-center justify-center gap-3 p-6 text-center text-[#43362C]">
                  <MapPin className="w-6 h-6 text-[#6B4E2E]" strokeWidth={1.4} />
                  <p className="font-serif text-xl text-[#1D1510]">Samérick Alianças</p>
                  <p className="font-sans text-sm max-w-xs">{BRAND.address.full}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
