import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { animateSectionReveals } from '../../animations/scrollAnimations'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { aboutData } from '../../data/profile'
import { projectsData } from '../../data/projects'

interface AboutProps {
  onInspectProject: (projectId: string) => void
}

const principleProjectMap: Record<number, string[]> = {
  0: ['student-wellbeing', 'task-tracker'],
  1: ['visionguard-ai', 'polargrid-ai'],
  2: ['agricell-ai', 'iot-embedded'],
}

export function About({ onInspectProject }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!sectionRef.current) return
    return animateSectionReveals(sectionRef.current)
  }, [])

  const evidenceProjects = projectsData.filter((p) =>
    (principleProjectMap[activeIndex] ?? []).includes(p.id),
  )

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-title"
      className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] py-24 sm:py-32"
    >
      <div className="editorial-container">
        <div data-reveal-mask>
          <SectionHeading
            headingId="about-title"
            index="01"
            kicker="Background & mindset"
            title="About"
            highlight="me"
          />
        </div>

        {/* Two-Column Editorial Spread */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left Sticky Pull-Quote & Fact Ledger */}
          <div data-reveal className="space-y-10 lg:sticky lg:top-28">
            <div className="border-l-2 border-[var(--accent-primary)] pl-6">
              <p className="font-mono-tech mb-3 text-xs text-[var(--accent-primary)]">
                {aboutData.statementLabel}
              </p>
              <blockquote className="font-display m-0 text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl">
                {aboutData.statementLead}{' '}
                <span className="text-[var(--text-secondary)]">
                  {aboutData.statementHighlight}
                </span>
              </blockquote>
            </div>

            <dl className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {aboutData.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline"
                >
                  <dt className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-[var(--text-primary)]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Prose & Interactive 3-Pillar Accordion */}
          <div data-reveal className="space-y-12">
            <div className="space-y-5 text-base leading-[1.75] text-[var(--text-secondary)] sm:text-[1.05rem]">
              {aboutData.paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>

            <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {aboutData.panels.map((panel, index) => {
                const isActive = activeIndex === index
                return (
                  <div key={panel.index}>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => setActiveIndex(index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <div className="flex flex-wrap items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-mono-tech text-xs ${
                            isActive
                              ? 'text-[var(--accent-primary)]'
                              : 'text-[var(--text-muted)]'
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <span className="font-display text-lg font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-xl">
                          {panel.title}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="text-[var(--text-secondary)]"
                      >
                        {isActive ? (
                          <Minus size={16} className="text-[var(--accent-primary)]" />
                        ) : (
                          <Plus size={16} />
                        )}
                      </span>
                    </button>

                    {isActive && (
                      <div className="space-y-4 pb-6 pl-0 sm:pl-10">
                        <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                          {panel.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                            Related work:
                          </span>
                          {evidenceProjects.map((proj) => (
                            <button
                              key={proj.id}
                              type="button"
                              onClick={() => onInspectProject(proj.id)}
                              className="font-mono-tech inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--border-active)] hover:text-[var(--accent-primary)]"
                            >
                              <span>{proj.title}</span>
                              <ArrowUpRight size={13} className="text-[var(--accent-primary)]" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
