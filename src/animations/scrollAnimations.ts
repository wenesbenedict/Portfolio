import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function animateSectionReveals(container: HTMLElement) {
  const mm = gsap.matchMedia()

  // Desktop & tablet: full editorial mask reveals and coordinated project row choreography
  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
    const maskItems = container.querySelectorAll('[data-reveal-mask]')
    if (maskItems.length) {
      gsap.from(maskItems, {
        clipPath: 'inset(0 0 100% 0)',
        y: 20,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'clipPath,transform,opacity',
        scrollTrigger: {
          trigger: container,
          start: 'top 84%',
          once: true,
        },
      })
    }

    const projectBands = container.querySelectorAll<HTMLElement>('[data-project-band]')
    projectBands.forEach((band) => {
      const visual = band.querySelector('[data-project-visual]')
      const copy = band.querySelector('[data-project-copy]')
      const targets = [visual, copy].filter((el): el is Element => Boolean(el))

      gsap.from(targets.length ? targets : band, {
        y: 22,
        opacity: 0,
        duration: 0.62,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: band,
          start: 'top 85%',
          once: true,
        },
      })
    })

    const indexList = container.querySelector('[data-project-index-list]')
    const indexRows = container.querySelectorAll('[data-project-index-row]')
    if (indexList && indexRows.length) {
      gsap.from(indexRows, {
        y: 16,
        opacity: 0,
        duration: 0.52,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: indexList,
          start: 'top 86%',
          once: true,
        },
      })
    }

    const slideItems = container.querySelectorAll<HTMLElement>('[data-reveal-slide]')
    slideItems.forEach((item) => {
      gsap.from(item, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: item,
          start: 'top 86%',
          once: true,
        },
      })
    })

    const items = container.querySelectorAll('[data-reveal]')
    if (items.length) {
      gsap.from(items, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container,
          start: 'top 84%',
          once: true,
        },
      })
    }
  })

  // Mobile: lightweight opacity + subtle y entrance without clip-path overhead
  mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
    const maskItems = container.querySelectorAll('[data-reveal-mask]')
    if (maskItems.length) {
      gsap.from(maskItems, {
        y: 12,
        opacity: 0,
        duration: 0.42,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container,
          start: 'top 88%',
          once: true,
        },
      })
    }

    const bands = container.querySelectorAll<HTMLElement>('[data-project-band], [data-reveal-slide]')
    bands.forEach((band) => {
      gsap.from(band, {
        y: 12,
        opacity: 0,
        duration: 0.42,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: band,
          start: 'top 88%',
          once: true,
        },
      })
    })

    const indexList = container.querySelector('[data-project-index-list]')
    const indexRows = container.querySelectorAll('[data-project-index-row]')
    if (indexList && indexRows.length) {
      gsap.from(indexRows, {
        y: 10,
        opacity: 0,
        duration: 0.38,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: indexList,
          start: 'top 88%',
          once: true,
        },
      })
    }

    const items = container.querySelectorAll('[data-reveal]')
    if (items.length) {
      gsap.from(items, {
        y: 12,
        opacity: 0,
        duration: 0.42,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container,
          start: 'top 88%',
          once: true,
        },
      })
    }
  })

  return () => mm.revert()
}
