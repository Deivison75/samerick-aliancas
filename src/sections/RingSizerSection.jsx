import { useState } from 'react'
import { ArrowRight, Check, Minus, Plus } from 'lucide-react'
import { buildWhatsAppUrl, getAroFromDiameter } from '../data/samerickData'

const MIN_MM = 14.8
const MAX_MM = 22.8

export default function RingSizerSection({ onApplyAroToInquiry }) {
  const [diameter, setDiameter] = useState(17.5)
  const [appliedSlot, setAppliedSlot] = useState(null)
  const aro = getAroFromDiameter(diameter)

  const handleStep = (delta) => {
    setDiameter((prev) => {
      const next = Math.round((prev + delta) * 10) / 10
      return Math.min(MAX_MM, Math.max(MIN_MM, next))
    })
  }

  const normalized = (diameter - MIN_MM) / (MAX_MM - MIN_MM)
  const ringRadiusPx = 42 + normalized * 34

  const whatsappHref = buildWhatsAppUrl(
    `Olá, Samérick Alianças! Calculei minha medida estimada no site: diâmetro interno de ${diameter.toFixed(1)} mm (Aro ${aro}). Gostaria de conversar sobre os modelos.`
  )

  const handleUseInInquiry = (slot) => {
    if (onApplyAroToInquiry) {
      onApplyAroToInquiry(aro, slot)
      setAppliedSlot(slot)
      setTimeout(() => setAppliedSlot(null), 2600)
    }
  }

  return (
    <section
      id="medida"
      aria-labelledby="medida-heading"
      className="relative surface-ivory-editorial text-[#1D1510] py-18 sm:py-24 lg:py-28 border-b border-[#4B3626]/14"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Coluna Esquerda: Instruções Claras para Quem Não Conhece Medidas */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-sans text-[0.7rem] font-semibold tracking-[0.24em] uppercase text-[#4B3626]">
                Calculadora de medida
              </span>
              <span aria-hidden="true" className="w-8 h-px bg-[#9E7A45]" />
            </div>

            <h2
              id="medida-heading"
              className="font-serif text-[2.4rem] sm:text-[3rem] leading-[1.06] text-[#1D1510] mb-5"
            >
              Encontre o <em className="italic font-normal text-[#6B4E2E]">ajuste perfeito</em>.
            </h2>

            <p className="font-sans text-[0.92rem] leading-[1.76] text-[#43362C] mb-7">
              Posicione um anel confortável sobre uma régua e meça apenas o espaço interno em milímetros — de borda interna a borda interna, sem contar a espessura do metal.
            </p>

            <ol className="border-t border-[#4B3626]/16 text-[0.88rem] text-[#3F3228]">
              <li className="grid grid-cols-12 gap-3 py-3.5 border-b border-[#4B3626]/14">
                <span className="col-span-2 font-serif italic text-[#8C6A38] text-lg">01</span>
                <span className="col-span-10">
                  Escolha um anel de uso confortável no dedo desejado.
                </span>
              </li>
              <li className="grid grid-cols-12 gap-3 py-3.5 border-b border-[#4B3626]/14">
                <span className="col-span-2 font-serif italic text-[#8C6A38] text-lg">02</span>
                <span className="col-span-10">
                  Meça o diâmetro interno em milímetros (entre 14,8 mm e 22,8 mm).
                </span>
              </li>
              <li className="grid grid-cols-12 gap-3 py-3.5 border-b border-[#4B3626]/14">
                <span className="col-span-2 font-serif italic text-[#8C6A38] text-lg">03</span>
                <span className="col-span-10">
                  Use o aro estimado diretamente na consulta personalizada ou envie no WhatsApp.
                </span>
              </li>
            </ol>

            <p className="font-sans text-[0.78rem] leading-[1.6] text-[#5A4B3F] mt-5">
              <strong>Nota:</strong> O cálculo fornece uma <strong>estimativa</strong> baseada no padrão brasileiro de aros (10 a 35). Caso haja dúvida entre dois números, confirmamos a medida no atendimento.
            </p>
          </div>

          {/* Coluna Direita: Medidor Gráfico de Alta Joalheria */}
          <div className="lg:col-span-7 bg-[#F5EFE6]/85 border border-[#4B3626]/16 p-6 sm:p-10 lg:p-11">
            {/* Ilustração do Aro + Leitura Tipográfica */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center pb-8 border-b border-[#4B3626]/14">
              <div className="sm:col-span-5 flex items-center justify-center">
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
                    <circle
                      cx="100"
                      cy="100"
                      r="86"
                      fill="none"
                      stroke="rgba(75, 54, 38, 0.14)"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r={ringRadiusPx}
                      fill="none"
                      stroke="#B28C53"
                      strokeWidth="6.5"
                      className="transition-all duration-150 ease-out"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r={ringRadiusPx - 3.5}
                      fill="none"
                      stroke="#1D1510"
                      strokeOpacity="0.28"
                      strokeWidth="0.75"
                      className="transition-all duration-150 ease-out"
                    />
                    <line
                      x1={100 - (ringRadiusPx - 5)}
                      y1="100"
                      x2={100 + (ringRadiusPx - 5)}
                      y2="100"
                      stroke="#1D1510"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                  </svg>
                  <span className="absolute font-sans text-[0.72rem] tracking-[0.1em] uppercase bg-[#F5EFE6] px-2 py-0.5 text-[#1D1510] font-semibold">
                    {diameter.toFixed(1)} mm
                  </span>
                </div>
              </div>

              <div className="sm:col-span-7 text-center sm:text-left">
                <p className="font-sans text-[0.7rem] font-medium tracking-[0.2em] uppercase text-[#5A4B3F] mb-2">
                  Estimativa • Padrão Brasileiro (10 a 35)
                </p>
                <p
                  aria-live="polite"
                  className="font-serif text-[4rem] sm:text-[5rem] leading-none text-[#1D1510]"
                >
                  Aro <em className="italic font-normal text-[#8C6A38]">{aro}</em>
                </p>
                <p className="font-sans text-[0.88rem] text-[#43362C] mt-2">
                  Diâmetro interno:{' '}
                  <strong className="font-semibold text-[#1D1510]">
                    {diameter.toFixed(1)} mm
                  </strong>
                </p>
              </div>
            </div>

            {/* Controle Deslizante & Ajuste Fino 0,1 mm */}
            <div className="py-7">
              <div className="text-center mb-3.5">
                <label
                  htmlFor="ring-diameter-slider"
                  className="font-sans text-[0.7rem] tracking-[0.18em] uppercase text-[#1D1510] font-semibold"
                >
                  Ajuste o diâmetro interno
                </label>
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleStep(-0.1)}
                  aria-label="Diminuir 0,1 milímetro"
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#4B3626]/28 text-[#1D1510] hover:bg-[#140F0C] hover:text-[#F0E6D7] transition-colors shrink-0 cursor-pointer"
                >
                  <Minus className="w-4 h-4" strokeWidth={1.35} />
                </button>

                <input
                  id="ring-diameter-slider"
                  type="range"
                  min={MIN_MM}
                  max={MAX_MM}
                  step={0.1}
                  value={diameter}
                  onChange={(e) => setDiameter(parseFloat(e.target.value))}
                  aria-label="Diâmetro interno do anel em milímetros"
                  className="samerick-slider"
                />

                <button
                  type="button"
                  onClick={() => handleStep(0.1)}
                  aria-label="Aumentar 0,1 milímetro"
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#4B3626]/28 text-[#1D1510] hover:bg-[#140F0C] hover:text-[#F0E6D7] transition-colors shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" strokeWidth={1.35} />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 font-sans text-[0.68rem] tracking-[0.12em] uppercase text-[#5A4B3F] mt-3">
                <span>14,8 mm • Aro 10</span>
                <span>22,8 mm • Aro 35</span>
              </div>
            </div>

            {/* Integração com Consulta Personalizada + WhatsApp */}
            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => handleUseInInquiry(1)}
                className="btn-dark-editorial px-6 py-3.5 cursor-pointer"
              >
                {appliedSlot === 1 ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={1.6} />
                    <span>Aro {aro} aplicado na consulta</span>
                  </>
                ) : (
                  <>
                    <span>Usar Aro {aro} na consulta</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.35} />
                  </>
                )}
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#4B3626]/28 px-5 py-3.5 text-[0.7rem] font-medium tracking-[0.18em] uppercase text-[#3E2C1E] hover:border-[#1D1510] hover:text-[#1D1510] transition-colors"
              >
                <span>Enviar Aro {aro} no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
