import gsap from 'gsap'

export function animateHeroEntrance(container: HTMLElement) {
  const mm = gsap.matchMedia()

  // Desktop & tablet: full editorial masked word reveal + portrait clip-mask reveal
  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
    const words = container.querySelectorAll('[data-hero-word]')
    const fades = container.querySelectorAll('[data-hero-fade]')
    const portraitMask = container.querySelector('[data-hero-portrait]')
    const portraitMedia = container.querySelector('[data-hero-portrait-media]')

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    if (words.length) {
      tl.from(words, {
        yPercent: 105,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        clearProps: 'transform,opacity',
      })
    }

    if (portraitMask) {
      tl.from(
        portraitMask,
        {
          clipPath: 'inset(100% 0 0 0)',
          opacity: 0.25,
          duration: 0.85,
          ease: 'power3.inOut',
          clearProps: 'clipPath,opacity',
        },
        '-=0.55',
      )
    }

    if (portraitMedia) {
      tl.from(
        portraitMedia,
        {
          scale: 1.04,
          duration: 0.9,
          ease: 'power2.out',
          clearProps: 'transform',
        },
        '<',
      )
    }

    if (fades.length) {
      tl.from(
        fades,
        {
          y: 14,
          opacity: 0,
          duration: 0.52,
          stagger: 0.07,
          clearProps: 'transform,opacity',
        },
        '-=0.45',
      )
    }
  })

  // Mobile: simplified, lightweight transform + opacity entrance
  mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
    const words = container.querySelectorAll('[data-hero-word]')
    const fades = container.querySelectorAll('[data-hero-fade]')
    const portraitMask = container.querySelector('[data-hero-portrait]')

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })

    if (words.length) {
      tl.from(words, {
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.06,
        clearProps: 'transform,opacity',
      })
    }

    if (fades.length) {
      tl.from(
        fades,
        {
          y: 10,
          opacity: 0,
          duration: 0.42,
          stagger: 0.05,
          clearProps: 'transform,opacity',
        },
        '-=0.25',
      )
    }

    if (portraitMask) {
      tl.from(
        portraitMask,
        {
          opacity: 0,
          duration: 0.5,
          clearProps: 'opacity',
        },
        '-=0.3',
      )
    }
  })

  return () => mm.revert()
}
