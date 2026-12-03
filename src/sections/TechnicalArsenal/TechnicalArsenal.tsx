import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { animateSectionReveals } from '../../animations/scrollAnimations'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { projectsData } from '../../data/projects'
import {
  arsenalDomains,
  devEnvironmentTools,
  techItems,
  type ArsenalDomainId,
} from '../../data/skills'

interface TechnicalArsenalProps {
  onInspectProject: (projectId: string) => void
}

interface ConnectionPath {
  id: string
  d: string
}

export function TechnicalArsenal({ onInspectProject }: TechnicalArsenalProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const graphContainerRef = useRef<HTMLDivElement>(null)
  const techBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({})
  const projectRowRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const [activeDomain, setActiveDomain] = useState<ArsenalDomainId>('ai-ml')
  const [selectedTechId, setSelectedTechId] = useState<string>('python')
  const [paths, setPaths] = useState<ConnectionPath[]>([])

  useEffect(() => {
    if (!sectionRef.current) return
    return animateSectionReveals(sectionRef.current)
  }, [])

  const visibleTech = useMemo(() => {
    return techItems.filter((item) => item.domain === activeDomain)
  }, [activeDomain])

  const selectedTech = useMemo(() => {
    return (
      visibleTech.find((item) => item.id === selectedTechId) ??
      visibleTech[0] ??
      techItems[0]
    )
  }, [visibleTech, selectedTechId])

  const computePaths = useCallback(() => {
    const container = graphContainerRef.current
    const sourceEl = techBtnRefs.current[selectedTech.id]
    if (!container || !sourceEl) {
      setPaths([])
      return
    }

    const cRect = container.getBoundingClientRect()
    const sRect = sourceEl.getBoundingClientRect()
    const x1 = sRect.right - cRect.left
    const y1 = sRect.top + sRect.height / 2 - cRect.top

    const nextPaths: ConnectionPath[] = []
    for (const projId of selectedTech.projectIds) {
      const targetEl = projectRowRefs.current[projId]
      if (!targetEl) continue
      const tRect = targetEl.getBoundingClientRect()
      const x2 = tRect.left - cRect.left
      const y2 = tRect.top + tRect.height / 2 - cRect.top
      const cx = x1 + (x2 - x1) * 0.5
      nextPaths.push({
        id: `${selectedTech.id}-${projId}`,
        d: `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`,
      })
    }

    setPaths(nextPaths)
  }, [selectedTech])

  useLayoutEffect(() => {
    computePaths()
    const observer = new ResizeObserver(() => computePaths())
    if (graphContainerRef.current) observer.observe(graphContainerRef.current)
    window.addEventListener('resize', computePaths, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', computePaths)
    }
  }, [computePaths])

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
            kicker="Technology provenance"
            title="Skills in"
            highlight="Practice"
            aside="Select an engineering domain and any technology to trace where it was applied in real builds."
          />
        </div>

        {/* 6 Engineering Domains Navigation */}
        <div
          data-reveal
          role="tablist"
          aria-label="Engineering domains"
          className="mb-10 grid grid-cols-1 gap-2 border-b border-[var(--border-hairline)] pb-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {arsenalDomains.map((domain) => {
            const isActive = activeDomain === domain.id
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveDomain(domain.id)
                  const firstInDomain = techItems.find((t) => t.domain === domain.id)
                  if (firstInDomain) setSelectedTechId(firstInDomain.id)
                }}
                className={`flex cursor-pointer items-center justify-between rounded-[2px] border px-4 py-3 text-left transition-colors duration-150 ${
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

        {/* Interactive Node-to-Project Graph */}
        <div
          ref={graphContainerRef}
          data-reveal
          className="relative grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20"
        >
          {/* SVG Connection Lines (Desktop) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
          >
            {paths.map((path) => (
              <path
                key={path.id}
                d={path.d}
                fill="none"
                stroke="var(--accent-primary)"
                strokeOpacity="0.6"
                strokeWidth="1.5"
              />
            ))}
          </svg>

          {/* Left: Technologies in Selected Domain + Role Summary */}
          <div className="relative z-10 space-y-6">
            <div className="flex flex-wrap gap-2.5">
              {visibleTech.map((tech) => {
                const isSelected = selectedTech.id === tech.id
                return (
                  <button
                    key={tech.id}
                    ref={(el) => {
                      techBtnRefs.current[tech.id] = el
                    }}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedTechId(tech.id)}
                    className={`inline-flex cursor-pointer items-center gap-2.5 rounded-[2px] border px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                      isSelected
                        ? 'border-[var(--border-active)] bg-[var(--accent-primary-dim)] text-[var(--text-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-active)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>{tech.name}</span>
                    <span
                      className={`font-mono-tech text-xs ${
                        isSelected ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {tech.projectIds.length}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="border-l-2 border-[var(--accent-primary)] pl-4">
              <p className="font-mono-tech text-xs text-[var(--accent-primary)]">
                {selectedTech.name}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                {selectedTech.role}
              </p>
            </div>
          </div>

          {/* Right: Verified Project Relationships */}
          <div className="relative z-10 space-y-2.5">
            <p className="font-mono-tech mb-2 text-xs text-[var(--text-muted)]">
              Connected projects ({selectedTech.projectIds.length} of {projectsData.length})
            </p>

            {projectsData.map((project) => {
              const isConnected = selectedTech.projectIds.includes(project.id)
              return (
                <button
                  key={project.id}
                  ref={(el) => {
                    projectRowRefs.current[project.id] = el
                  }}
                  type="button"
                  onClick={() => onInspectProject(project.id)}
                  className={`group flex w-full cursor-pointer items-center justify-between rounded-[2px] border px-4 py-3 text-left transition-all duration-200 ${
                    isConnected
                      ? 'border-[var(--border-active)] bg-[var(--accent-primary-dim)] text-[var(--text-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)] opacity-35 hover:opacity-75'
                  }`}
                >
                  <div>
                    <span className="block text-sm font-semibold">{project.title}</span>
                    <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
                      {project.status}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className={
                      isConnected
                        ? 'text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                        : 'text-[var(--text-muted)]'
                    }
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* Development Environment & Tooling Strip */}
        <div
          data-reveal
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6"
        >
          <span className="font-mono-tech text-xs text-[var(--text-muted)]">
            Development Environment &amp; Tooling
          </span>
          <div className="flex flex-wrap gap-2">
            {devEnvironmentTools.map((tool) => (
              <span
                key={tool}
                className="font-mono-tech rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1 text-xs text-[var(--text-secondary)]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
