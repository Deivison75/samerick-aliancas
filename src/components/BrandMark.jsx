import { BRAND } from '../data/samerickData'

export default function BrandMark({ compact = false, className = '' }) {
  return (
    <a
      href="#inicio"
      aria-label={`${BRAND.name} — voltar ao início`}
      className={`group inline-flex items-center gap-2.5 sm:gap-3 ${className}`}
    >
      <span
        className={`relative block shrink-0 ${
          compact ? 'w-7 h-7 sm:w-8 sm:h-8' : 'w-8 h-8 sm:w-9 sm:h-9'
        }`}
      >
        <img
          src={BRAND.logoPath}
          alt=""
          aria-hidden="true"
          width={36}
          height={36}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-normal uppercase text-[#F0E6D7] tracking-[0.22em] ${
            compact ? 'text-[1.02rem] sm:text-[1.15rem]' : 'text-[1.12rem] sm:text-[1.24rem]'
          }`}
        >
          {BRAND.shortName}
        </span>
        <span
          className={`font-sans uppercase text-[#D4C2A7]/80 tracking-[0.38em] mt-1 ${
            compact ? 'text-[0.52rem]' : 'text-[0.56rem]'
          }`}
        >
          {BRAND.subName}
        </span>
      </span>
    </a>
  )
}
