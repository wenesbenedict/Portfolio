import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowRight, ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react'
import { animateSectionReveals } from '../../animations/scrollAnimations'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { projectsData, type ProjectItem } from '../../data/projects'

interface SelectedWorkProps {
  onInspectProject: (projectId: string) => void
}

const statusToneClasses: Record<ProjectItem['statusTone'], string> = {
  paused: 'border-[rgba(212,163,89,0.45)] text-[var(--status-paused)]',
  completed: 'border-[var(--border-active)] text-[var(--accent-primary)]',
  active: 'border-[rgba(142,155,119,0.45)] text-[var(--accent-secondary)]',
  prototype: 'border-[var(--border-hairline)] text-[var(--text-secondary)]',
}

const screenshotNotes: Record<string, string> = {
  Dashboard: 'Main task workspace showing active, completed, and failed task states.',
  'Login Page': 'JWT-authenticated sign-in flow connected to Express & MongoDB Atlas.',
  'History Page': 'Chronological task history view for auditing past task outcomes.',
  'Settings Page': 'User profile and account configuration backed by Mongoose.',
}

function FlagshipVisual({ project }: { project: ProjectItem }) {
  const [activeShotIndex, setActiveShotIndex] = useState(0)
  const [activeStageIndex, setActiveStageIndex] = useState(0)
  const [polarMode, setPolarMode] = useState<'forecast' | 'optimize'>('forecast')
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  const shotFrameRef = useRef<HTMLDivElement>(null)
  const shotCaptionRef = useRef<HTMLParagraphElement>(null)
  const polarPanelRef = useRef<HTMLDivElement>(null)
  const stageDetailRef = useRef<HTMLDivElement>(null)

  const hasMountedShotRef = useRef(false)
  const hasMountedPolarRef = useRef(false)
  const hasMountedStageRef = useRef(false)

  // Task-Tracker 4-view UI preview transition
  useEffect(() => {
    if (!hasMountedShotRef.current) {
      hasMountedShotRef.current = true
      return
    }
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const targets = [shotFrameRef.current, shotCaptionRef.current].filter(
        (el): el is HTMLDivElement | HTMLParagraphElement => Boolean(el),
      )
      if (!targets.length) return
      gsap.fromTo(
        targets,
        { opacity: 0.35, y: 4 },
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    })
    return () => mm.revert()
  }, [activeShotIndex])

  // PolarGrid AI Dual-Stage Engine transition
  useEffect(() => {
    if (!hasMountedPolarRef.current) {
      hasMountedPolarRef.current = true
      return
    }
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!polarPanelRef.current) return
      gsap.fromTo(
        polarPanelRef.current,
        { opacity: 0, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.26,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    })
    return () => mm.revert()
  }, [polarMode])

  // VisionGuard AI 5-stage CV Pipeline Explorer transition
  useEffect(() => {
    if (!hasMountedStageRef.current) {
      hasMountedStageRef.current = true
      return
    }
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!stageDetailRef.current) return
      gsap.fromTo(
        stageDetailRef.current,
        { opacity: 0, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.24,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    })
    return () => mm.revert()
  }, [activeStageIndex])

  // 1. Task-Tracker: Real screenshot walkthrough
  if (project.screenshots && project.screenshots.length > 0) {
    const activeShot = project.screenshots[activeShotIndex] ?? project.screenshots[0]
    return (
      <div className="overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-4 py-2.5 font-mono-tech text-xs text-[var(--text-secondary)]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--border-hairline)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-hairline)]" />
            <span className="ml-1 text-[var(--text-muted)]">
              0{activeShotIndex + 1} / 0{project.screenshots.length}
            </span>
          </div>
          <span className="text-[var(--accent-primary)]">{activeShot.title}</span>
        </div>

        <div
          ref={shotFrameRef}
          className="relative aspect-video overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
        >
          {failedImages[activeShot.url] ? (
            <div className="font-mono-tech grid h-full place-items-center p-4 text-center text-xs text-[var(--text-muted)]">
              Screenshot preview unavailable offline ({activeShot.title})
            </div>
          ) : (
            <img
              key={activeShot.url}
              src={activeShot.url}
              alt={`${project.title} — ${activeShot.title}`}
              loading="lazy"
              onError={() =>
                setFailedImages((prev) => ({ ...prev, [activeShot.url]: true }))
              }
              className="h-full w-full object-contain object-center"
            />
          )}
        </div>

        <div className="space-y-3 p-4">
          <p ref={shotCaptionRef} className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {screenshotNotes[activeShot.title] ?? `Verified ${activeShot.title} view.`}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.screenshots.map((shot, idx) => (
              <button
                key={shot.title}
                type="button"
                onClick={() => setActiveShotIndex(idx)}
                aria-pressed={idx === activeShotIndex}
                className={`font-mono-tech cursor-pointer rounded-[2px] border px-2.5 py-1 text-xs transition-colors ${
                  idx === activeShotIndex
                    ? 'border-[var(--border-active)] bg-[var(--accent-primary-dim)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-active)] hover:text-[var(--text-primary)]'
                }`}
              >
                0{idx + 1} {shot.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // 2. PolarGrid AI: Forecast -> Optimize interactive split
  if (project.id === 'polargrid-ai') {
    return (
      <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 sm:p-6">
        <div className="font-mono-tech mb-4 flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>Dual-Stage Engine</span>
          <span className="text-[var(--accent-primary)]">ML → Optimization</span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setPolarMode('forecast')}
            aria-pressed={polarMode === 'forecast'}
            className={`cursor-pointer rounded-[2px] border p-3.5 text-left transition-colors ${
              polarMode === 'forecast'
                ? 'border-[var(--border-active)] bg-[var(--accent-primary-dim)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] opacity-75 hover:opacity-100'
            }`}
          >
            <span className="font-mono-tech block text-[0.7rem] text-[var(--accent-primary)]">
              01 Predict
            </span>
            <span className="font-display mt-1 block text-sm font-semibold text-[var(--text-primary)]">
              Demand Forecasting
            </span>
          </button>

          <button
            type="button"
            onClick={() => setPolarMode('optimize')}
            aria-pressed={polarMode === 'optimize'}
            className={`cursor-pointer rounded-[2px] border p-3.5 text-left transition-colors ${
              polarMode === 'optimize'
                ? 'border-[var(--border-active)] bg-[var(--accent-primary-dim)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] opacity-75 hover:opacity-100'
            }`}
          >
            <span className="font-mono-tech block text-[0.7rem] text-[var(--accent-primary)]">
              02 Schedule
            </span>
            <span className="font-display mt-1 block text-sm font-semibold text-[var(--text-primary)]">
              CP-SAT Optimizer
            </span>
          </button>
        </div>

        <div
          ref={polarPanelRef}
          className="mt-4 rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
        >
          {polarMode === 'forecast' ? (
            <div className="space-y-2">
              <p className="font-mono-tech text-xs text-[var(--accent-primary)]">
                Pandas + Scikit-learn + XGBoost
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Processes polar station telemetry to forecast upcoming energy load and generation windows before scheduling begins.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="font-mono-tech text-xs text-[var(--accent-primary)]">
                Google OR-Tools (CP-SAT) + FastAPI + PostgreSQL
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Takes forecasted demand as constraints to compute optimal power allocation schedules, persisted in PostgreSQL and served to React.
              </p>
            </div>
          )}
        </div>
      </div>
    )
  }

  // 3. VisionGuard AI: Interactive 5-stage CV pipeline
  const activeStage = project.architecture[activeStageIndex] ?? project.architecture[0]

  return (
    <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-5 sm:p-6">
      <div className="font-mono-tech mb-4 flex items-center justify-between text-xs text-[var(--text-muted)]">
        <span>CV Pipeline Explorer</span>
        <span className="text-[var(--accent-primary)]">
          Stage 0{activeStageIndex + 1} / 0{project.architecture.length}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {project.architecture.map((node, idx) => {
          const isSelected = idx === activeStageIndex
          return (
            <div key={node.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveStageIndex(idx)}
                aria-pressed={isSelected}
                className={`cursor-pointer rounded-[2px] border px-3 py-2.5 text-left transition-colors ${
                  isSelected
                    ? 'border-[var(--border-active)] bg-[var(--accent-primary-dim)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-active)]'
                }`}
              >
                <span
                  className={`font-mono-tech block text-[0.65rem] ${
                    isSelected ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="font-display block text-xs font-semibold text-[var(--text-primary)]">
                  {node.label}
                </span>
              </button>
              {idx < project.architecture.length - 1 && (
                <ArrowRight size={13} className="text-[var(--text-muted)]" aria-hidden="true" />
              )}
            </div>
          )
        })}
      </div>

      {activeStage && (
        <div
          ref={stageDetailRef}
          className="mt-4 border-t border-[var(--border-hairline)] pt-3.5 text-sm leading-relaxed text-[var(--text-secondary)]"
        >
          <span className="font-mono-tech mr-2 text-xs text-[var(--accent-primary)]">
            {activeStage.sublabel}
          </span>
          — Stage 0{activeStageIndex + 1} in the VisionGuard MVP architecture ({activeStage.label}).
        </div>
      )}
    </div>
  )
}

export function SelectedWork({ onInspectProject }: SelectedWorkProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    return animateSectionReveals(sectionRef.current)
  }, [])

  const flagshipIds = new Set(['visionguard-ai', 'task-tracker', 'polargrid-ai'])
  const flagships = projectsData.filter((p) => flagshipIds.has(p.id))
  const explorations = projectsData.filter((p) => !flagshipIds.has(p.id))

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-title"
      className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-24 sm:py-32"
    >
      <div className="editorial-container">
        <div data-reveal-mask>
          <SectionHeading
            headingId="projects-title"
            index="02"
            kicker="Featured engineering"
            title="Selected"
            highlight="Projects"
            aside="Explore how each system works interactively, or open a project dossier for architecture diagrams and repository links."
          />
        </div>

        {/* Alternating Flagship Case-Study Bands */}
        <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
          {flagships.map((project, index) => {
            const reverseOnDesktop = index % 2 === 1
            return (
              <article
                key={project.id}
                data-project-band
                className="grid grid-cols-1 items-center gap-8 py-14 lg:grid-cols-12 lg:gap-14"
              >
                <div
                  data-project-visual
                  className={`lg:col-span-6 ${reverseOnDesktop ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <FlagshipVisual project={project} />
                </div>

                <div
                  data-project-copy
                  className={`lg:col-span-6 ${reverseOnDesktop ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="font-mono-tech text-xs text-[var(--accent-primary)]">
                      {project.index}
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
                      {project.category}
                    </span>
                    <span
                      className={`font-mono-tech rounded-[2px] border px-2 py-0.5 text-[0.7rem] ${statusToneClasses[project.statusTone]}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl font-semibold tracking-[-0.035em] text-[var(--text-primary)] sm:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 7).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => onInspectProject(project.id)}
                      className="group inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <span>Open Project Dossier</span>
                      <ArrowUpRight
                        size={16}
                        className="text-[var(--accent-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group font-mono-tech inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--accent-primary)] hover:underline hover:decoration-[var(--border-active)]"
                      >
                        <FolderGit2 size={14} />
                        <span>Repository</span>
                        <ExternalLink
                          size={12}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Further Builds — Editorial Index Rows */}
        <div data-project-index-list className="mt-16">
          <p className="font-mono-tech mb-4 text-xs text-[var(--text-muted)]">
            Further Builds — Hackathons, Internships &amp; Hardware
          </p>

          <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {explorations.map((project) => (
              <div
                key={project.id}
                data-project-index-row
                className="group grid grid-cols-1 items-center gap-4 py-6 transition-colors hover:bg-[var(--bg-elevated)] md:grid-cols-[64px_1.1fr_1fr_auto] md:gap-6 md:px-3"
              >
                <span className="font-mono-tech text-xs text-[var(--accent-primary)]">
                  {project.index}
                </span>

                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
                    {project.title}
                  </h3>
                  <p className="font-mono-tech mt-1 text-xs text-[var(--text-muted)]">
                    {project.category} · {project.status}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                <button
                  type="button"
                  onClick={() => onInspectProject(project.id)}
                  className="group/btn inline-flex cursor-pointer items-center justify-self-start gap-1.5 rounded-[2px] border border-[var(--border-hairline)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-active)] hover:text-[var(--accent-primary)] md:justify-self-end"
                >
                  <span>Dossier</span>
                  <ArrowUpRight
                    size={14}
                    className="text-[var(--accent-primary)] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
