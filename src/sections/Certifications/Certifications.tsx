import { useEffect, useRef } from 'react'
import { animateSectionReveals } from '../../animations/scrollAnimations'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { certificationsData } from '../../data/certifications'

export function Certifications() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    return animateSectionReveals(sectionRef.current)
  }, [])

  return (
    <section
      id="certifications"
      ref={sectionRef}
      aria-labelledby="certifications-title"
      className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-24 sm:py-28"
    >
      <div className="editorial-container">
        <div data-reveal-mask>
          <SectionHeading
            headingId="certifications-title"
            index="05"
            kicker="Verified credentials"
            title="Certifications"
            aside="Foundational credentials completed across web standards and cloud computing."
          />
        </div>

        <div
          data-reveal
          className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]"
        >
          {certificationsData.map((cert) => (
            <div
              key={cert.id}
              className="group grid grid-cols-1 items-center gap-3 py-5 transition-colors hover:bg-[var(--bg-surface)] sm:grid-cols-[96px_1.2fr_1fr_auto] sm:gap-6 sm:px-3"
            >
              <span className="font-mono-tech text-xs text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-primary)]">
                {cert.index} · {cert.code}
              </span>

              <h3 className="font-display text-lg font-semibold tracking-[-0.025em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)] sm:text-xl">
                {cert.title}
              </h3>

              <span className="text-sm text-[var(--text-secondary)]">{cert.issuer}</span>

              <span className="font-mono-tech text-xs text-[var(--text-secondary)] sm:text-right">
                {cert.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
