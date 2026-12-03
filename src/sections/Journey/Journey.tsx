import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animateSectionReveals } from '../../animations/scrollAnimations'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { journeyData } from '../../data/journey'

gsap.registerPlugin(ScrollTrigger)

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null)
  const spineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cleanReveals = sectionRef.current ? animateSectionReveals(sectionRef.current) : undefined

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!spineRef.current || !sectionRef.current) return
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 80%',
            scrub: 0.6,
          },
        },
      )
    })

    return () => {
      cleanReveals?.()
      mm.revert()
    }
  }, [])

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-labelledby="journey-title"
      className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-24 sm:py-32"
    >
      <div className="editorial-container grid grid-cols-1 gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            headingId="journey-title"
            index="04"
            kicker="Experience & milestones"
            title="My"
            highlight="Journey"
          />
          <p className="-mt-6 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
            Academic foundation, internship builds, Smart India Hackathon participation, and technical certifications.
          </p>
        </div>

        <div className="relative pl-8">
          {/* Base Hairline Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[5px] w-[1px] bg-[var(--border-hairline)]"
          />
          {/* Scroll-Scrubbed Olive-Lime Progress Spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[5px] w-[1px] bg-[var(--accent-primary)]"
          />

          <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {journeyData.map((entry) => (
              <article key={entry.id} data-reveal className="relative py-8">
                <span
                  aria-hidden="true"
                  className="absolute top-9 -left-[31px] h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-canvas)] bg-[var(--accent-primary)]"
                />
                <div className="font-mono-tech mb-2 flex items-center justify-between gap-4 text-xs text-[var(--accent-primary)]">
                  <span>{entry.type}</span>
                  {entry.period && <span className="text-[var(--text-muted)]">{entry.period}</span>}
                </div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-2xl">
                  {entry.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {entry.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
