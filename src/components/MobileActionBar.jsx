import { Calendar, Gem, Hammer, Mail, Ruler } from 'lucide-react'
import { HERO_DATA, buildWhatsAppUrl } from '../data/samerickData'

/**
 * Barra discreta de ações rápidas no mobile (inspirada na referência mobile),
 * facilitando acesso às Peças, Ateliê, Calculadora de Medida, Contato e Agendamento
 * sem bloquear o conteúdo (rodapé possui pb-36 compensatório).
 */
export default function MobileActionBar() {
  const scheduleHref = buildWhatsAppUrl(HERO_DATA.scheduleMessage)

  const items = [
    { label: 'Peças', href: '#colecoes', icon: Gem },
    { label: 'Ateliê', href: '#atelie', icon: Hammer },
    { label: 'Medida', href: '#medida', icon: Ruler },
    { label: 'Contato', href: '#contato', icon: Mail },
  ]

  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-[#140F0C]/96 border-t border-[#B28C53]/28 px-3 pt-2 pb-[max(0.65rem,env(safe-area-inset-bottom))]">
      <div className="grid grid-cols-4 divide-x divide-[#B28C53]/18 mb-2">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.href}
              href={item.href}
              className="flex flex-col items-center justify-center gap-1 py-1 text-[#D4C2A7] hover:text-[#F0E6D7] transition-colors"
            >
              <Icon className="w-4 h-4 text-[#C9A46A]" strokeWidth={1.35} />
              <span className="font-sans text-[0.62rem] tracking-[0.12em] uppercase">
                {item.label}
              </span>
            </a>
          )
        })}
      </div>

      <a
        href={scheduleHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#B28C53] text-[#140F0C] font-sans text-[0.7rem] font-semibold tracking-[0.2em] uppercase hover:bg-[#C9A46A] transition-colors"
      >
        <Calendar className="w-3.5 h-3.5" strokeWidth={1.6} />
        <span>Agendar atendimento</span>
      </a>
    </div>
  )
}
