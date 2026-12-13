import { useEffect, useMemo, useRef, useState } from 'react'
import { animateSectionReveals } from '../../animations/scrollAnimations'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { arsenalDomains, techItems, type ArsenalDomainId } from '../../data/skills'

interface TechnicalArsenalProps {
  onInspectProject: (projectId: string) => void
}

export function TechnicalArsenal(_props: TechnicalArsenalProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeDomain, setActiveDomain] = useState<ArsenalDomainId>('frontend')
  const [selectedTechId, setSelectedTechId] = useState('react')

  useEffect(() => {
    if (!sectionRef.current) return
    return animateSectionReveals(sectionRef.current)
  }, [])

  const visibleTech = useMemo(
    () => techItems.filter((item) => item.domain === activeDomain),
    [activeDomain],
  )
  const selectedTech = useMemo(
    () => visibleTech.find((item) => item.id === selectedTechId) ?? visibleTech[0] ?? techItems[0],
    [visibleTech, selectedTechId],
  )
  const activeDomainInfo = arsenalDomains.find((domain) => domain.id === activeDomain)

  return (
    <section
      id="arsenal"
      ref={sectionRef}
      aria-labelledby="arsenal-title"
      className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-24 sm:py-32"
    >
      <div className="editorial-container">
        <div data-reveal-mask>
          <SectionHeading
            headingId="arsenal-title"
            index="03"
            kicker="AI Full-Stack Development"
            title="Skills in"
            highlight="Practice"
            aside="Frontend engineering, backend systems, and AI/ML integration—the three parts of my AI Full-Stack direction."
          />
        </div>

        <div
          data-reveal
          role="group"
          aria-label="Filter skills by engineering area"
          className="mb-10 grid grid-cols-1 gap-2 border-b border-[var(--border-hairline)] pb-6 sm:grid-cols-3"
        >
          {arsenalDomains.map((domain) => {
            const isActive = activeDomain === domain.id
            return (
              <button
                key={domain.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveDomain(domain.id)
                  const firstSkill = techItems.find((item) => item.domain === domain.id)
                  if (firstSkill) setSelectedTechId(firstSkill.id)
                }}
                className={`flex min-h-[50px] cursor-pointer items-center justify-between rounded-[2px] border px-4 py-3 text-left transition-colors duration-150 ${
                  isActive
                    ? 'border-[var(--border-active)] bg-[var(--accent-primary-dim)] text-[var(--text-primary)]'
                    : 'border-[var(--border-hairline)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-active)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="text-sm font-medium">
                  <span
                    className={`font-mono-tech mr-2.5 text-xs ${
                      isActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {domain.index}
                  </span>
                  {domain.label}
                </span>
              </button>
            )
          })}
        </div>

        <div data-reveal className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-mono-tech text-xs text-[var(--text-muted)]">
              {activeDomainInfo?.label}
            </h3>
            <span className="font-mono-tech text-xs text-[var(--text-muted)]">
              {visibleTech.length.toString().padStart(2, '0')} skills
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTech.map((tech) => {
              const isSelected = selectedTech.id === tech.id
              return (
                <button
                  key={tech.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedTechId(tech.id)}
                  className={`font-mono-tech flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 rounded-[2px] border px-4 py-3 text-left transition-colors duration-150 ${
                    isSelected
                      ? 'border-[var(--border-active)] bg-[var(--accent-primary-dim)] text-[var(--text-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-active)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="min-w-0 text-sm leading-snug">{tech.name}</span>
                  {isSelected && (
                    <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                  )}
                </button>
              )
            })}
          </div>

          <div aria-live="polite" className="border-l-2 border-[var(--accent-primary)] pl-4">
            {selectedTech.stage && (
              <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                {selectedTech.stage === 'learning' ? 'Currently Learning' : 'Planned to Learn'}
              </p>
            )}
            <h4 className="mt-1 font-display text-lg font-semibold text-[var(--text-primary)]">
              {selectedTech.name}
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedTech.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
