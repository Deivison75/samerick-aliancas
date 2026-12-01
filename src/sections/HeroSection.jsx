import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { HERO_DATA, buildWhatsAppUrl } from '../data/samerickData'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import SilkTransition from '../components/SilkTransition'

export default function HeroSection() {
  const sectionRef = useRef(null)
  const photoRef = useRef(null)

  const scheduleHref = buildWhatsAppUrl(HERO_DATA.scheduleMessage)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-reveal]', {
        y: 18,
        opacity: 0,
        duration: 0.95,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })

      if (photoRef.current) {
        gsap.to(photoRef.current, {
          yPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.9,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-label="Abertura Samérick Alianças"
      className="relative isolate overflow-hidden bg-[#140F0C] min-h-[610px] sm:min-h-[670px] lg:min-h-[790px] xl:min-h-[850px] flex items-center"
    >
      {/* Unified Photographic Composition:
          Estende-se integralmente até bottom: -6% POR TRÁS da camada de seda champagne,
          eliminando matematicamente qualquer recorte horizontal na base do Hero. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Desktop Masked Photography */}
        <div
          ref={photoRef}
          className="hidden lg:block absolute top-[-4%] bottom-[-8%] right-0 w-[82%] xl:w-[78%] 2xl:w-[74%]"
          style={{
            WebkitMaskImage:
              'linear-gradient(94deg, transparent 0%, transparent 11%, rgba(0,0,0,0.12) 22%, rgba(0,0,0,0.48) 34%, rgba(0,0,0,0.86) 47%, #000 60%, #000 100%)',
            maskImage:
              'linear-gradient(94deg, transparent 0%, transparent 11%, rgba(0,0,0,0.12) 22%, rgba(0,0,0,0.48) 34%, rgba(0,0,0,0.86) 47%, #000 60%, #000 100%)',
          }}
        >
          <img
            src={HERO_DATA.image}
            alt={HERO_DATA.imageAlt}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[58%_40%] brightness-[0.98] contrast-[1.03] saturate-[0.98]"
          />
        </div>

        {/* Mobile/Tablet Masked Photography (também estende-se integralmente por trás da seda) */}
        <div
          className="lg:hidden absolute top-0 bottom-[-6%] inset-x-0"
          style={{
            WebkitMaskImage:
              'linear-gradient(100deg, rgba(0,0,0,0.14) 0%, rgba(0,0,0,0.28) 34%, rgba(0,0,0,0.78) 62%, #000 84%)',
            maskImage:
              'linear-gradient(100deg, rgba(0,0,0,0.14) 0%, rgba(0,0,0,0.28) 34%, rgba(0,0,0,0.78) 62%, #000 84%)',
          }}
        >
          <img
            src={HERO_DATA.image}
            alt={HERO_DATA.imageAlt}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[58%_38%] brightness-[0.96] contrast-[1.03]"
          />
        </div>

        {/* Warm Ambient Top Header Integration */}
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{
            background:
              'linear-gradient(180deg, rgba(20, 15, 12, 0.78) 0%, rgba(20, 15, 12, 0.2) 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Editorial Foreground Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 pt-28 pb-32 sm:pt-32 sm:pb-44 lg:pt-32 lg:pb-56 xl:pb-64">
        <div className="max-w-[30rem] lg:max-w-[31rem]">
          <p
            data-hero-reveal
            className="font-sans text-[0.68rem] sm:text-[0.74rem] tracking-[0.28em] uppercase text-[#D4C2A7]/92 mb-3.5"
          >
            {HERO_DATA.eyebrow}
          </p>

          <h1
            data-hero-reveal
            className="font-serif font-light leading-[0.94] tracking-[-0.015em]"
            style={{ fontSize: 'clamp(3.1rem, 5.5vw, 5.25rem)' }}
          >
            <em className="block italic font-light text-[#C9A46A] pr-2">
              {HERO_DATA.headlineAccent}
            </em>
            <span className="block font-light text-[#F0E6D7] mt-1">
              {HERO_DATA.headlineEnd}
            </span>
          </h1>

          <div
            data-hero-reveal
            className="w-8 h-px bg-[#B28C53]/75 my-6"
            aria-hidden="true"
          />

          <p
            data-hero-reveal
            className="font-sans text-[0.92rem] sm:text-[0.98rem] leading-[1.75] text-[#E6DAC8]/95 max-w-[26ch] sm:max-w-[34ch] mb-8"
          >
            {HERO_DATA.subtitle}
          </p>

          <div
            data-hero-reveal
            className="flex flex-wrap items-center gap-5 sm:gap-7"
          >
            <a
              href={HERO_DATA.primaryCtaHref}
              className="btn-gold-editorial px-6 sm:px-7 py-3.5 w-fit"
            >
              <span>{HERO_DATA.primaryCtaLabel}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.35} />
            </a>

            <a
              href={scheduleHref}
              target="_blank"
              rel="noopener noreferrer"
              className="lg:hidden inline-flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase text-[#D4C2A7] border-b border-[#B28C53]/55 pb-1"
            >
              <span>{HERO_DATA.scheduleCtaLabel}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Transição em Seda Champagne integrada dentro do Hero */}
      <SilkTransition />
    </section>
  )
}
