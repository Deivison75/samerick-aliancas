import { useEffect, useState } from 'react'
import { ArrowRight, Maximize2, Minimize2, MessageCircle, X } from 'lucide-react'
import { buildWhatsAppUrl } from '../data/samerickData'

export default function ProductModal({ piece, onClose, onSelectForInquiry }) {
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    if (!piece) return
    setZoomed(false)
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [piece, onClose])

  if (!piece) return null

  const whatsappHref = buildWhatsAppUrl(piece.whatsappMessage)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-[#140F0C]/85"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[980px] max-h-[92vh] overflow-y-auto bg-[#ECE5DB] text-[#1D1510] border border-[#B28C53]/35 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes da peça"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 bg-[#140F0C]/80 text-[#F0E6D7] hover:bg-[#140F0C] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Photograph Area with Interactive Zoom */}
          <div className="md:col-span-7 relative bg-[#140F0C] overflow-hidden min-h-[280px] sm:min-h-[380px] md:min-h-[460px]">
            <img
              src={piece.image}
              alt={piece.imageAlt}
              onClick={() => setZoomed((prev) => !prev)}
              className={`w-full h-full object-cover object-center transition-transform duration-500 ease-out cursor-zoom-in ${
                zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
              }`}
            />

            <button
              type="button"
              onClick={() => setZoomed((prev) => !prev)}
              aria-label={zoomed ? 'Reduzir ampliação' : 'Ampliar fotografia'}
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-[#140F0C]/80 text-[#F0E6D7] px-3.5 py-2 text-[0.68rem] tracking-[0.16em] uppercase hover:bg-[#140F0C] transition-colors cursor-pointer"
            >
              {zoomed ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" strokeWidth={1.4} />
                  <span>Reduzir</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.4} />
                  <span>Ampliar foto</span>
                </>
              )}
            </button>
          </div>

          {/* Editorial Specification & Inquiry Actions */}
          <div className="md:col-span-5 p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-sans text-[0.68rem] font-semibold tracking-[0.22em] uppercase text-[#6B4E2E]">
                  {piece.categoryLabel}
                </span>
                <span aria-hidden="true" className="w-6 h-px bg-[#9E7A45]" />
                <span className="font-sans text-[0.68rem] tracking-[0.16em] text-[#5A4B3F]">
                  Nº {piece.number}
                </span>
              </div>

              <h3
                id="product-modal-title"
                className="font-serif text-[2.1rem] sm:text-[2.35rem] leading-[1.06] text-[#1D1510] mb-2"
              >
                {piece.title}
              </h3>

              <p className="font-sans text-[0.72rem] font-medium tracking-[0.16em] uppercase text-[#5A4B3F] mb-5">
                {piece.material}
              </p>

              <p className="font-sans text-[0.9rem] leading-[1.72] text-[#3F3228] mb-6">
                {piece.note}
              </p>

              {piece.highlights?.length > 0 && (
                <ul className="border-t border-[#4B3626]/16 mb-7">
                  {piece.highlights.map((item) => (
                    <li
                      key={item}
                      className="py-2.5 border-b border-[#4B3626]/14 text-[0.82rem] text-[#3F3228] flex items-center gap-2.5"
                    >
                      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#9E7A45]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onSelectForInquiry(piece)
                  onClose()
                }}
                className="btn-dark-editorial w-full py-3.5 px-5 cursor-pointer"
              >
                <span>Consultar este modelo</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.35} />
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full py-3 px-5 border border-[#4B3626]/25 text-[0.7rem] font-medium tracking-[0.18em] uppercase text-[#3E2C1E] hover:border-[#1D1510] hover:text-[#1D1510] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.45} />
                <span>Falar direto no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
