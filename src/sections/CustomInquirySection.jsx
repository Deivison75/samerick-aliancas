import { ArrowRight, Calculator, MessageCircle } from 'lucide-react'
import {
  COLLECTIONS_CATALOG,
  RING_SIZE_TABLE,
  buildWhatsAppUrl,
} from '../data/samerickData'
import EditorialSelect from '../components/EditorialSelect'

const MATERIAL_OPTIONS = [
  'Ouro 18k',
  'Prata 950',
  'Moeda Antiga',
  'Ainda estou decidindo',
]

export default function CustomInquirySection({ inquiry, setInquiry }) {
  const modelOptions = [
    ...COLLECTIONS_CATALOG.map((item) => ({
      value: item.title,
      label: `${item.title} — ${item.categoryLabel}`,
    })),
    {
      value: 'Modelo sob encomenda / Outro',
      label: 'Modelo sob encomenda / Outro',
    },
  ]

  const aro1Options = [
    { value: 'nao-sei', label: 'Ainda não sei minha medida' },
    ...RING_SIZE_TABLE.map((item) => ({
      value: String(item.aro),
      label: `Aro ${item.aro} (${item.mm.toFixed(1)} mm)`,
    })),
  ]

  const aro2Options = [
    { value: 'nao-aplica', label: 'Não se aplica / Somente um aro' },
    { value: 'nao-sei', label: 'Ainda não sabemos a medida' },
    ...RING_SIZE_TABLE.map((item) => ({
      value: String(item.aro),
      label: `Aro ${item.aro} (${item.mm.toFixed(1)} mm)`,
    })),
  ]

  const buildCustomMessage = () => {
    const lines = [
      'Olá, Samérick Alianças! Gostaria de iniciar um atendimento personalizado pelo site:',
      `• Material de interesse: ${inquiry.material}`,
      `• Modelo de interesse: ${inquiry.model}`,
      `• 1º Aro: ${inquiry.aro1 === 'nao-sei' ? 'Ainda não sei (preciso de ajuda para medir)' : `Aro ${inquiry.aro1}`}`,
    ]
    if (inquiry.aro2 && inquiry.aro2 !== 'nao-aplica') {
      lines.push(
        `• 2º Aro: ${inquiry.aro2 === 'nao-sei' ? 'Ainda não sei' : `Aro ${inquiry.aro2}`}`
      )
    }
    if (inquiry.notes.trim()) {
      lines.push(`• Observações: ${inquiry.notes.trim()}`)
    }
    return lines.join('\n')
  }

  const previewMessage = buildCustomMessage()
  const whatsappHref = buildWhatsAppUrl(previewMessage)

  return (
    <section
      id="consulta"
      aria-labelledby="consulta-heading"
      className="relative bg-[#1B1410] text-[#F0E6D7] py-18 sm:py-24 lg:py-28 border-b border-[#B28C53]/18"
      style={{ colorScheme: 'dark' }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Coluna Esquerda: Contexto Editorial da Consulta */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-sans text-[0.7rem] font-medium tracking-[0.24em] uppercase text-[#C9A46A]">
                Consulta personalizada
              </span>
              <span aria-hidden="true" className="w-8 h-px bg-[#B28C53]/75" />
            </div>

            <h2
              id="consulta-heading"
              className="font-serif text-[2.45rem] sm:text-[3.05rem] leading-[1.06] font-light text-[#F0E6D7] mb-5"
            >
              Prepare sua <em className="italic font-light text-[#C9A46A]">consulta</em> sob medida.
            </h2>

            <p className="font-sans text-[0.92rem] leading-[1.78] text-[#D8C9B4]/88 mb-7 max-w-[38ch]">
              Indique suas preferências de material, modelo e numeração. Montamos sua mensagem pronta para continuar o atendimento diretamente com a equipe da Samérick no WhatsApp — sem checkout fictício e com orientação real.
            </p>

            {/* Preview Discreto da Mensagem */}
            <div className="border border-[#B28C53]/24 bg-[#140F0C]/75 p-5 sm:p-6">
              <p className="font-sans text-[0.66rem] tracking-[0.22em] uppercase text-[#C9A46A] mb-3">
                Resumo da mensagem para o WhatsApp
              </p>
              <pre className="font-sans text-[0.8rem] leading-[1.68] text-[#E6DAC8]/90 whitespace-pre-wrap break-words">
                {previewMessage}
              </pre>
            </div>
          </div>

          {/* Coluna Direita: Formulário Funcional com Seletores Acessíveis Espresso/Marfim */}
          <div className="lg:col-span-7 border border-[#B28C53]/22 bg-[#140F0C]/65 p-6 sm:p-9 lg:p-10">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                window.open(whatsappHref, '_blank', 'noopener,noreferrer')
              }}
              className="space-y-6"
            >
              {/* Material de Interesse */}
              <fieldset>
                <legend className="font-sans text-[0.7rem] font-medium tracking-[0.2em] uppercase text-[#D4C2A7] mb-3">
                  Material de interesse
                </legend>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {MATERIAL_OPTIONS.map((mat) => {
                    const selected = inquiry.material === mat
                    return (
                      <button
                        key={mat}
                        type="button"
                        onClick={() => setInquiry((prev) => ({ ...prev, material: mat }))}
                        aria-pressed={selected}
                        className={`py-2.5 px-3 text-[0.72rem] tracking-[0.12em] uppercase border transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#C9A46A] bg-[#B28C53]/22 text-[#F0E6D7] font-medium'
                            : 'border-[#B28C53]/26 text-[#D4C2A7]/84 hover:border-[#B28C53]/65 hover:text-[#F0E6D7]'
                        }`}
                      >
                        {mat}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              {/* Modelo de Interesse (EditorialSelect Acessível) */}
              <EditorialSelect
                id="inquiry-model"
                label="Modelo de interesse"
                value={inquiry.model}
                onChange={(val) => setInquiry((prev) => ({ ...prev, model: val }))}
                options={modelOptions}
              />

              {/* Numeração dos Aros (EditorialSelect Acessível) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <EditorialSelect
                  id="inquiry-aro-1"
                  label="Numeração do 1º aro"
                  value={inquiry.aro1}
                  onChange={(val) => setInquiry((prev) => ({ ...prev, aro1: val }))}
                  options={aro1Options}
                />

                <EditorialSelect
                  id="inquiry-aro-2"
                  label="Numeração do 2º aro (opcional)"
                  value={inquiry.aro2}
                  onChange={(val) => setInquiry((prev) => ({ ...prev, aro2: val }))}
                  options={aro2Options}
                />
              </div>

              {/* Atalho para quem não sabe a medida */}
              <div className="flex items-center justify-between gap-4 py-2.5 px-4 bg-[#1B1410]/85 border border-[#B28C53]/20">
                <span className="font-sans text-[0.8rem] text-[#D4C2A7]/90">
                  Não conhece a numeração do seu aro?
                </span>
                <a
                  href="#medida"
                  className="inline-flex items-center gap-1.5 text-[0.68rem] font-medium tracking-[0.18em] uppercase text-[#C9A46A] hover:text-[#F0E6D7] transition-colors shrink-0"
                >
                  <Calculator className="w-3.5 h-3.5" strokeWidth={1.4} />
                  <span>Usar calculadora</span>
                </a>
              </div>

              {/* Observações Opcionais */}
              <div>
                <label
                  htmlFor="inquiry-notes"
                  className="block font-sans text-[0.7rem] font-medium tracking-[0.2em] uppercase text-[#D4C2A7] mb-2.5"
                >
                  Informações complementares (opcional)
                </label>
                <textarea
                  id="inquiry-notes"
                  rows={3}
                  value={inquiry.notes}
                  onChange={(e) => setInquiry((prev) => ({ ...prev, notes: e.target.value }))}
                  placeholder="Ex.: preferência por gravação interna, atendimento presencial em Piratininga ou online, data do evento..."
                  className="w-full bg-[#1B1410] border border-[#B28C53]/35 px-4 py-3 text-[0.88rem] text-[#F0E6D7] placeholder:text-[#D4C2A7]/48 focus:border-[#C9A46A] focus:outline-none resize-y"
                />
              </div>

              {/* Ação Principal */}
              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="btn-gold-editorial px-7 py-4 w-full sm:w-auto cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.4} />
                  <span>Enviar consulta pelo WhatsApp</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.35} />
                </button>
                <p className="font-sans text-[0.76rem] text-[#D4C2A7]/72">
                  Atendimento direto em (14) 99805-1196.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
