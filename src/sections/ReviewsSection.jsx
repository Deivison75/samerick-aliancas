import { ArrowRight, ExternalLink, Star } from 'lucide-react'
import { BRAND, TESTIMONIALS_DATA } from '../data/samerickData'

export default function ReviewsSection() {
  return (
    <section
      id="avaliacoes"
      aria-labelledby="avaliacoes-heading"
      className="relative surface-espresso text-[#F0E6D7] py-18 sm:py-24 lg:py-28 border-b border-[#B28C53]/18"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Topo Editorial: Monumento da Reputação no Google */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-11 lg:pb-14 border-b border-[#B28C53]/20">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-sans text-[0.7rem] font-medium tracking-[0.24em] uppercase text-[#C9A46A]">
                Reputação no {BRAND.reputation.platform}
              </span>
              <span aria-hidden="true" className="w-8 h-px bg-[#B28C53]/75" />
            </div>

            <h2
              id="avaliacoes-heading"
              className="font-serif text-[2.4rem] sm:text-[3.05rem] lg:text-[3.45rem] leading-[1.06] font-light text-[#F0E6D7] mb-5"
            >
              A confiança de quem celebrou com a Samérick.
            </h2>

            {/* Destaques reais recorrentes nos comentários públicos */}
            <div className="flex flex-wrap gap-2">
              {BRAND.reputation.highlights.map((tag) => (
                <span
                  key={tag}
                  className="border border-[#B28C53]/28 bg-[#2C1E16]/45 px-3 py-1.5 font-sans text-[0.68rem] tracking-[0.14em] uppercase text-[#D4C2A7]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:text-right flex flex-col lg:items-end">
            <div className="inline-flex items-baseline gap-2.5">
              <span className="font-serif text-[3.5rem] sm:text-[4.25rem] leading-none font-light text-[#F0E6D7]">
                {BRAND.reputation.rating}
              </span>
              <Star
                className="w-6 h-6 text-[#C9A46A] fill-[#C9A46A] self-center"
                strokeWidth={1.25}
                aria-hidden="true"
              />
              <span className="font-serif italic text-[1.5rem] sm:text-[1.8rem] text-[#D4C2A7]">
                de {BRAND.reputation.ratingScale} no {BRAND.reputation.platform}
              </span>
            </div>

            <p className="font-sans text-[0.74rem] tracking-[0.16em] uppercase text-[#D4C2A7]/78 mt-2">
              Referência pública • {BRAND.reputation.reviewCount} avaliações no perfil oficial
            </p>

            <a
              href={BRAND.address.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 border-b border-[#B28C53]/60 pb-1 text-[0.72rem] font-medium tracking-[0.18em] uppercase text-[#C9A46A] hover:text-[#F0E6D7] hover:border-[#F0E6D7] transition-colors w-fit"
            >
              <span>Ver avaliações no Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.35} />
            </a>
          </div>
        </div>

        {/* 3 Depoimentos Reais Preservados em Composição Editorial (sem cards genéricos) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#B28C53]/18">
          {TESTIMONIALS_DATA.map((review, index) => (
            <figure
              key={review.author}
              className={`py-8 lg:py-11 flex flex-col justify-between ${
                index === 0 ? 'lg:pr-10' : index === 1 ? 'lg:px-10' : 'lg:pl-10'
              }`}
            >
              <div>
                <div
                  className="flex items-center gap-1 mb-5"
                  aria-label="Avaliação 5 de 5 estrelas"
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-3.5 h-3.5 text-[#C9A46A] fill-[#C9A46A]"
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="font-serif text-[1.35rem] sm:text-[1.48rem] leading-[1.55] font-light text-[#F0E6D7]/92 mb-7">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-[#B28C53]/15 flex items-baseline justify-between gap-4">
                <span className="font-sans text-[0.86rem] font-medium text-[#F0E6D7]">
                  {review.author}
                </span>
                <span className="font-sans text-[0.68rem] tracking-[0.14em] uppercase text-[#D4C2A7]/72">
                  {review.context}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="pt-4 flex justify-start lg:justify-end">
          <a
            href={BRAND.address.googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold-editorial px-6 py-3 w-fit"
          >
            <span>Ler todas no Google Maps</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.35} />
          </a>
        </div>
      </div>
    </section>
  )
}
