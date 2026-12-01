import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import {
  COLLECTIONS_CATALOG,
  MATERIAL_CATEGORIES,
  buildWhatsAppUrl,
} from '../data/samerickData'
import { gsap, prefersReducedMotion } from '../lib/gsap'

export default function CollectionsSection({ onOpenPiece }) {
  const sectionRef = useRef(null)
  const carouselRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('todos')
  const [showAllCatalog, setShowAllCatalog] = useState(false)
  const [activeMobileIndex, setActiveMobileIndex] = useState(0)

  const filteredPieces =
    activeCategory === 'todos'
      ? COLLECTIONS_CATALOG
      : COLLECTIONS_CATALOG.filter((item) => item.category === activeCategory)

  const isEditorialDefault = activeCategory === 'todos'
  const primaryPiece = COLLECTIONS_CATALOG[0]
  const secondaryTop = COLLECTIONS_CATALOG[1]
  const secondaryBottom = COLLECTIONS_CATALOG[2]
  const additionalPieces = COLLECTIONS_CATALOG.slice(3)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.from('[data-collection-reveal]', {
        y: 16,
        opacity: 0.4,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 95%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId)
    setActiveMobileIndex(0)
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' })
    }
  }

  const scrollMobileTo = (index) => {
    const clamped = Math.max(0, Math.min(filteredPieces.length - 1, index))
    setActiveMobileIndex(clamped)
    const container = carouselRef.current
    if (!container) return
    const card = container.children[clamped]
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }

  const handleMobileScroll = () => {
    const container = carouselRef.current
    if (!container) return
    const center = container.scrollLeft + container.offsetWidth / 2
    let closestIndex = 0
    let minDist = Infinity
    Array.from(container.children).forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2
      const dist = Math.abs(center - childCenter)
      if (dist < minDist) {
        minDist = dist
        closestIndex = idx
      }
    })
    setActiveMobileIndex(closestIndex)
  }

  return (
    <section
      id="colecoes"
      ref={sectionRef}
      aria-labelledby="colecoes-heading"
      className="relative z-20 surface-ivory-editorial text-[#1D1510] pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pt-8 lg:pb-22"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Filtros Discretos por Material (Ouro 18k, Prata 950, Moeda Antiga) */}
        <div
          data-collection-reveal
          className="flex flex-wrap items-center justify-center lg:justify-between gap-4 pb-7 mb-8 lg:mb-10 border-b border-[#4B3626]/14"
        >
          <div className="hidden lg:flex items-center gap-3">
            <span aria-hidden="true" className="w-7 h-px bg-[#9E7A45]" />
            <span className="font-sans text-[0.7rem] font-semibold tracking-[0.26em] uppercase text-[#4B3626]">
              Coleções por material
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar coleções por material"
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-6"
          >
            {MATERIAL_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative py-2 px-2.5 sm:px-1 font-sans text-[0.7rem] tracking-[0.2em] uppercase transition-colors cursor-pointer ${
                    active
                      ? 'text-[#1D1510] font-semibold after:content-[""] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#9E7A45]'
                      : 'text-[#5A4B3F] hover:text-[#1D1510]'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* ================================================================
            LAYOUT DESKTOP (ASSIMÉTRICO EDITORIAL — PROPORÇÕES DA REFERÊNCIA)
           ================================================================ */}
        {isEditorialDefault ? (
          <div className="hidden lg:block">
            <div className="grid lg:grid-cols-[1.06fr_1.32fr_1.48fr] gap-8 xl:gap-11 items-start">
              {/* Coluna Esquerda: Título Editorial + Narrativa Real */}
              <div data-collection-reveal className="pt-1 flex flex-col">
                <h2
                  id="colecoes-heading"
                  className="font-serif text-[2.45rem] xl:text-[2.95rem] leading-[1.06] font-normal text-[#1D1510] mb-5"
                >
                  Coleções que traduzem grandes histórias.
                </h2>

                <p className="font-sans text-[0.9rem] leading-[1.75] text-[#43362C] mb-8 max-w-[34ch]">
                  Alianças de casamento e compromisso em Ouro 18k, Prata 950 e Moeda Antiga — fabricação própria em Piratininga, unindo acabamento cuidadoso, conforto e durabilidade.
                </p>

                <button
                  type="button"
                  onClick={() => setShowAllCatalog((prev) => !prev)}
                  aria-expanded={showAllCatalog}
                  className="editorial-underline-link w-fit cursor-pointer text-[#3E2C1E]"
                >
                  <span>
                    {showAllCatalog ? 'Ocultar acervo completo' : 'Explorar todas as peças'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
                </button>
              </div>

              {/* Coluna Central: Fotografia Protagonista */}
              <article data-collection-reveal className="flex flex-col group">
                <button
                  type="button"
                  onClick={() => onOpenPiece(primaryPiece)}
                  aria-label={`Ampliar detalhes de ${primaryPiece.title}`}
                  className="relative block w-full text-left overflow-hidden bg-[#140F0C] aspect-[4/3.05] cursor-pointer"
                >
                  <img
                    src={primaryPiece.image}
                    alt={primaryPiece.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                  <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 bg-[#140F0C]/78 text-[#F0E6D7] px-3 py-1.5 text-[0.62rem] tracking-[0.18em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Expand className="w-3 h-3" strokeWidth={1.4} />
                    <span>Detalhes</span>
                  </span>
                </button>

                <div className="pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-sans text-[0.78rem] font-semibold tracking-[0.22em] uppercase text-[#1D1510]">
                      {primaryPiece.title}
                    </h3>
                    <span className="font-sans text-[0.68rem] font-medium tracking-[0.14em] uppercase text-[#6B4E2E]">
                      {primaryPiece.material}
                    </span>
                  </div>
                  <p className="font-serif italic text-[1.12rem] leading-[1.4] text-[#3F3228] mt-1">
                    {primaryPiece.shortSubtitle}
                  </p>
                </div>
              </article>

              {/* Coluna Direita: Duas Fotografias Complementares com Legendas Laterais */}
              <div className="flex flex-col gap-6 xl:gap-7">
                {[secondaryTop, secondaryBottom].map((piece) => (
                  <article
                    key={piece.id}
                    data-collection-reveal
                    className="grid grid-cols-12 gap-5 xl:gap-6 items-center group"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenPiece(piece)}
                      aria-label={`Ampliar detalhes de ${piece.title}`}
                      className="col-span-7 relative block overflow-hidden bg-[#DDD4C7] aspect-[16/10.5] cursor-pointer"
                    >
                      <img
                        src={piece.image}
                        alt={piece.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-7 h-7 bg-[#140F0C]/72 text-[#F0E6D7] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Expand className="w-3.5 h-3.5" strokeWidth={1.4} />
                      </span>
                    </button>

                    <div className="col-span-5 flex flex-col justify-center">
                      <h3 className="font-sans text-[0.76rem] font-semibold tracking-[0.2em] uppercase text-[#1D1510]">
                        {piece.title}
                      </h3>
                      <p className="font-serif italic text-[1.06rem] leading-[1.38] text-[#3F3228] mt-1.5">
                        {piece.shortSubtitle}
                      </p>
                      <span
                        aria-hidden="true"
                        className="w-6 h-px bg-[#9E7A45]/80 mt-3.5 mb-2.5"
                      />
                      <button
                        type="button"
                        onClick={() => onOpenPiece(piece)}
                        className="inline-flex items-center gap-1.5 text-[0.68rem] font-medium tracking-[0.16em] uppercase text-[#4B3626] hover:text-[#1D1510] transition-colors w-fit cursor-pointer"
                      >
                        <span>Ver peça</span>
                        <ArrowRight className="w-3 h-3" strokeWidth={1.45} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Expansão do Acervo Completo (todas as 6 fotografias reais) */}
            {showAllCatalog && (
              <div className="mt-12 pt-10 border-t border-[#4B3626]/16">
                <div className="flex items-baseline justify-between mb-7">
                  <p className="font-sans text-[0.72rem] font-semibold tracking-[0.24em] uppercase text-[#4B3626]">
                    Mais peças do acervo Samérick
                  </p>
                  <p className="font-serif italic text-[1.05rem] text-[#3F3228]">
                    Clique em qualquer peça para ampliar detalhes ou consultar sob medida
                  </p>
                </div>

                <div className="grid grid-cols-12 gap-7 items-start">
                  {additionalPieces.map((piece, idx) => (
                    <article
                      key={piece.id}
                      className={`group flex flex-col ${
                        idx === 0 ? 'col-span-5' : idx === 1 ? 'col-span-3' : 'col-span-4'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onOpenPiece(piece)}
                        aria-label={`Ampliar detalhes de ${piece.title}`}
                        className={`relative block w-full overflow-hidden bg-[#DDD4C7] cursor-pointer ${
                          idx === 0
                            ? 'aspect-[16/10]'
                            : idx === 1
                            ? 'aspect-[4/4.3]'
                            : 'aspect-[4/3.1]'
                        }`}
                      >
                        <img
                          src={piece.image}
                          alt={piece.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </button>
                      <div className="pt-3.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-sans text-[0.75rem] font-semibold tracking-[0.2em] uppercase text-[#1D1510]">
                            {piece.title}
                          </h3>
                          <span className="font-sans text-[0.66rem] font-medium tracking-[0.14em] uppercase text-[#6B4E2E]">
                            {piece.categoryLabel}
                          </span>
                        </div>
                        <p className="font-serif italic text-[1.04rem] leading-[1.4] text-[#3F3228] mt-1">
                          {piece.shortSubtitle}
                        </p>
                        <button
                          type="button"
                          onClick={() => onOpenPiece(piece)}
                          className="inline-flex items-center gap-1.5 mt-2.5 text-[0.68rem] font-medium tracking-[0.16em] uppercase text-[#4B3626] hover:text-[#1D1510] transition-colors cursor-pointer"
                        >
                          <span>Ampliar e consultar</span>
                          <ArrowRight className="w-3 h-3" strokeWidth={1.45} />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Visualização Filtrada no Desktop por Material (Ouro 18k / Prata 950 / Moeda Antiga) */
          <div className="hidden lg:grid grid-cols-12 gap-8 items-start">
            <div className="col-span-4 pr-4">
              <h2
                id="colecoes-heading"
                className="font-serif text-[2.5rem] leading-[1.06] text-[#1D1510] mb-4"
              >
                {MATERIAL_CATEGORIES.find((c) => c.id === activeCategory)?.label}
              </h2>
              <p className="font-sans text-[0.9rem] leading-[1.72] text-[#43362C] mb-6">
                Selecione uma peça para ampliar a fotografia, conhecer os detalhes reais e iniciar uma consulta personalizada.
              </p>
              <button
                type="button"
                onClick={() => handleCategoryChange('todos')}
                className="editorial-underline-link w-fit cursor-pointer text-[#3E2C1E]"
              >
                <span>Voltar para todas as coleções</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
              </button>
            </div>

            <div className="col-span-8 grid grid-cols-2 gap-7">
              {filteredPieces.map((piece) => (
                <article key={piece.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => onOpenPiece(piece)}
                    className="relative block w-full overflow-hidden bg-[#140F0C]/10 aspect-[4/3] cursor-pointer"
                  >
                    <img
                      src={piece.image}
                      alt={piece.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </button>
                  <div className="pt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-sans text-[0.76rem] font-semibold tracking-[0.2em] uppercase text-[#1D1510]">
                        {piece.title}
                      </h3>
                      <span className="font-sans text-[0.66rem] tracking-[0.14em] uppercase text-[#6B4E2E]">
                        {piece.material}
                      </span>
                    </div>
                    <p className="font-serif italic text-[1.06rem] leading-[1.4] text-[#3F3228] mt-1">
                      {piece.shortSubtitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenPiece(piece)}
                      className="inline-flex items-center gap-1.5 mt-2.5 text-[0.68rem] font-medium tracking-[0.16em] uppercase text-[#4B3626] hover:text-[#1D1510] transition-colors cursor-pointer"
                    >
                      <span>Ver detalhes</span>
                      <ArrowRight className="w-3 h-3" strokeWidth={1.45} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ================================================================
            LAYOUT MOBILE & TABLET (CARROSSEL INTERATIVO — REFERÊNCIA MOBILE)
           ================================================================ */}
        <div className="lg:hidden">
          <div className="text-center max-w-md mx-auto mb-7">
            <div className="inline-flex items-center justify-center gap-3 mb-3">
              <span aria-hidden="true" className="w-7 h-px bg-[#9E7A45]" />
              <span className="font-sans text-[0.7rem] font-semibold tracking-[0.24em] uppercase text-[#4B3626]">
                Coleções em destaque
              </span>
              <span aria-hidden="true" className="w-7 h-px bg-[#9E7A45]" />
            </div>

            <h2 className="font-serif text-[2.15rem] sm:text-[2.6rem] leading-[1.06] font-normal text-[#1D1510] mb-2.5">
              Coleções que traduzem grandes histórias.
            </h2>

            <p className="font-sans text-[0.86rem] leading-[1.65] text-[#43362C]">
              Alianças em Ouro 18k, Prata 950 e Moeda Antiga com fabricação própria em Piratininga.
            </p>
          </div>

          <div className="relative">
            <div
              ref={carouselRef}
              onScroll={handleMobileScroll}
              className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 -mx-5 px-5 sm:-mx-8 sm:px-8"
            >
              {filteredPieces.map((piece) => (
                <article
                  key={piece.id}
                  className="snap-center shrink-0 w-[76vw] max-w-[300px] sm:w-[44vw] sm:max-w-[320px] flex flex-col text-center"
                >
                  <button
                    type="button"
                    onClick={() => onOpenPiece(piece)}
                    aria-label={`Ampliar detalhes de ${piece.title}`}
                    className="relative block overflow-hidden aspect-square bg-[#140F0C]/10 cursor-pointer"
                  >
                    <img
                      src={piece.image}
                      alt={piece.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center"
                    />
                  </button>
                  <div className="pt-3.5 px-1">
                    <h3 className="font-sans text-[0.76rem] font-semibold tracking-[0.2em] uppercase text-[#1D1510]">
                      {piece.title}
                    </h3>
                    <p className="font-serif italic text-[1.02rem] leading-[1.38] text-[#3F3228] mt-1">
                      {piece.shortSubtitle}
                    </p>
                    <div className="flex items-center justify-center gap-4 mt-3">
                      <button
                        type="button"
                        onClick={() => onOpenPiece(piece)}
                        className="inline-flex items-center gap-1.5 text-[0.68rem] font-medium tracking-[0.16em] uppercase text-[#4B3626] border-b border-[#9E7A45]/55 pb-0.5 cursor-pointer"
                      >
                        <span>Detalhes</span>
                        <ArrowRight className="w-3 h-3" strokeWidth={1.45} />
                      </button>
                      <a
                        href={buildWhatsAppUrl(piece.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[0.68rem] font-medium tracking-[0.14em] uppercase text-[#5A4B3F] hover:text-[#1D1510]"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredPieces.length > 1 && (
              <div className="flex items-center justify-center gap-5 mt-5">
                <button
                  type="button"
                  onClick={() => scrollMobileTo(activeMobileIndex - 1)}
                  disabled={activeMobileIndex === 0}
                  aria-label="Peça anterior"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#4B3626]/30 text-[#1D1510] disabled:opacity-30 cursor-pointer transition-colors hover:border-[#4B3626]"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.4} />
                </button>

                <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar peça">
                  {filteredPieces.map((piece, idx) => (
                    <button
                      key={piece.id}
                      type="button"
                      role="tab"
                      aria-selected={activeMobileIndex === idx}
                      aria-label={`Ir para ${piece.title}`}
                      onClick={() => scrollMobileTo(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        activeMobileIndex === idx
                          ? 'w-5 bg-[#9E7A45]'
                          : 'w-2 bg-[#4B3626]/28'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => scrollMobileTo(activeMobileIndex + 1)}
                  disabled={activeMobileIndex === filteredPieces.length - 1}
                  aria-label="Próxima peça"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#4B3626]/30 text-[#1D1510] disabled:opacity-30 cursor-pointer transition-colors hover:border-[#4B3626]"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={1.4} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
