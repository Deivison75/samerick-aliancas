import { EDITORIAL_ASSETS } from '../data/samerickData'

/**
 * Camada de seda champagne integrada estruturalmente à base do Hero:
 * Posicionada absolutamente na extremidade inferior do Hero (sobre a fotografia
 * que continua integralmente por trás até a área opaca #ECE5DB), garantindo
 * continuidade absoluta sem recortes horizontais em nenhuma resolução.
 */
export default function SilkTransition() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-0 -bottom-px z-20 overflow-hidden"
    >
      <div className="relative w-full">
        <img
          src={EDITORIAL_ASSETS.silkTransition}
          alt=""
          decoding="async"
          className="block w-full h-[105px] sm:h-[155px] md:h-[195px] lg:h-[250px] xl:h-[285px] 2xl:h-[315px] object-cover object-top"
        />

        {/* Fusão contínua e invisível da extremidade inferior com o #ECE5DB das Coleções */}
        <div
          className="absolute inset-x-0 bottom-0 h-[38%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(236, 229, 219, 0) 0%, rgba(236, 229, 219, 0.55) 48%, #ECE5DB 100%)',
          }}
        />
      </div>
    </div>
  )
}
