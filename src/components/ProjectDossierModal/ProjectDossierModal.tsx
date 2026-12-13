import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ExternalLink, Layers, X } from 'lucide-react'
import type { ProjectItem } from '../../data/projects'

interface ProjectDossierModalProps {
  project: ProjectItem | null
  onClose: () => void
}

type DossierTab = 'overview' | 'architecture' | 'stack'

const DOSSIER_TABS: { id: DossierTab; label: string }[] = [
  { id: 'overview', label: '01 Overview & Problem' },
  { id: 'architecture', label: '02 Architecture' },
  { id: 'stack', label: '03 Features & Stack' },
]

export function ProjectDossierModal({ project, onClose }: ProjectDossierModalProps) {
  const [activeTab, setActiveTab] = useState<DossierTab>('overview')
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null)
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  const backdropRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const tabContentRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const isClosingRef = useRef(false)
  const hasMountedTabRef = useRef(false)

  useEffect(() => {
    setActiveTab('overview')
    setHoveredNodeId(null)
    setFailedImages({})
    isClosingRef.current = false
    hasMountedTabRef.current = false
  }, [project?.id])

  const handleRequestClose = useCallback(() => {
    if (isClosingRef.current) return
    isClosingRef.current = true

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || !backdropRef.current || !panelRef.current) {
      onClose()
      return
    }

    gsap.killTweensOf([backdropRef.current, panelRef.current])
    const tl = gsap.timeline({
      onComplete: () => {
        onClose()
      },
    })

    tl.to(panelRef.current, {
      opacity: 0,
      y: 10,
      duration: 0.18,
      ease: 'power2.in',
    }).to(
      backdropRef.current,
      {
        opacity: 0,
        duration: 0.18,
        ease: 'power2.in',
      },
      '<',
    )
  }, [onClose])

  useEffect(() => {
    if (!project) return
    previousFocusRef.current = document.activeElement as HTMLElement | null
    closeBtnRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleRequestClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [project, handleRequestClose])

  // Modal entrance animation
  useLayoutEffect(() => {
    if (!project || !backdropRef.current || !panelRef.current) return
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.22, ease: 'power2.out', clearProps: 'opacity' },
      )
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 14, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.28,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      )
    })

    mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.18, ease: 'power2.out', clearProps: 'opacity' },
      )
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.22,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    })

    return () => {
      mm.revert()
      if (backdropRef.current) gsap.killTweensOf(backdropRef.current)
      if (panelRef.current) gsap.killTweensOf(panelRef.current)
    }
  }, [project])

  // Tab switch transition
  useEffect(() => {
    if (!project) return
    if (!hasMountedTabRef.current) {
      hasMountedTabRef.current = true
      return
    }
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!tabContentRef.current) return
      gsap.fromTo(
        tabContentRef.current,
        { opacity: 0, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.22,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      )
    })
    return () => mm.revert()
  }, [activeTab, project])

  if (!project) return null

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const nextIdx =
      e.key === 'ArrowRight'
        ? (idx + 1) % DOSSIER_TABS.length
        : (idx - 1 + DOSSIER_TABS.length) % DOSSIER_TABS.length
    setActiveTab(DOSSIER_TABS[nextIdx].id)
  }

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
      className="fixed inset-0 z-[1400] flex items-center justify-center bg-[rgba(10,11,10,0.84)] p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleRequestClose()
      }}
    >
      <div
        ref={panelRef}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 sm:px-7">
          <div>
            <p className="font-mono-tech text-xs text-[var(--accent-primary)]">
              {project.index} · {project.status}
            </p>
            <h3
              id="dossier-title"
              className="font-display mt-1 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleRequestClose}
            aria-label="Close project dossier"
            className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
          >
            <X size={18} />
          </button>
        </div>

        {/* Dossier Tabs */}
        <div
          role="tablist"
          aria-label="Project dossier sections"
          className="flex gap-2 overflow-x-auto border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 pt-2 sm:px-7"
        >
          {DOSSIER_TABS.map((tab, idx) => {
            const selected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`font-body shrink-0 cursor-pointer border-b-2 px-3.5 py-2.5 text-xs transition-colors ${
                  selected
                    ? 'border-[var(--accent-primary)] text-[var(--text-primary)]'
                    : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-7">
          <div ref={tabContentRef}>
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
                    <p className="font-mono-tech mb-2 text-xs text-[var(--accent-secondary)]">
                      Problem Statement
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.problemStatement}
                    </p>
                  </div>

                  <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
                    <p className="font-mono-tech mb-2 text-xs text-[var(--accent-primary)]">
                      Project Overview
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.overview}
                    </p>
                  </div>
                </div>

                {project.screenshots && project.screenshots.length > 0 && (
                  <div>
                    <p className="font-mono-tech mb-3 text-xs text-[var(--text-muted)]">
                      Verified Application Screenshots
                    </p>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {project.screenshots.map((shot) => (
                        <figure
                          key={shot.title}
                          className="overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
                        >
                          {failedImages[shot.url] ? (
                            <div className="font-body grid aspect-video place-items-center p-4 text-center text-xs text-[var(--text-muted)]">
                              Screenshot preview unavailable offline ({shot.title})
                            </div>
                          ) : (
                            <img
                              src={shot.url}
                              alt={`${project.title} — ${shot.title}`}
                              loading="lazy"
                              onError={() =>
                                setFailedImages((prev) => ({ ...prev, [shot.url]: true }))
                              }
                              className="aspect-video w-full object-contain object-center"
                            />
                          )}
                          <figcaption className="font-mono-tech border-t border-[var(--border-hairline)] px-3 py-2 text-xs text-[var(--text-secondary)]">
                            {shot.title}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono-tech flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                    <Layers size={14} className="text-[var(--accent-primary)]" />
                    System Data-Flow Pipeline
                  </p>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    Hover a stage to inspect
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {project.architecture.map((node, index) => {
                    const isHovered = hoveredNodeId === node.id
                    return (
                      <div
                        key={node.id}
                        onMouseEnter={() => setHoveredNodeId(node.id)}
                        onMouseLeave={() => setHoveredNodeId(null)}
                        className={`relative rounded-[2px] border p-4 transition-all duration-200 ${
                          isHovered
                            ? '-translate-y-0.5 border-[var(--border-active)] bg-[var(--accent-primary-dim)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                        }`}
                      >
                        <span className="font-mono-tech text-[0.7rem] text-[var(--text-muted)]">
                          0{index + 1}
                        </span>
                        <h4 className="font-mono-tech mt-2 text-sm font-semibold text-[var(--text-primary)]">
                          {node.label}
                        </h4>
                        <p className="font-mono-tech mt-1 text-xs text-[var(--accent-primary)]">
                          {node.sublabel}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {activeTab === 'stack' && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
                  <p className="font-mono-tech mb-3 text-xs text-[var(--accent-primary)]">
                    Implemented Features
                  </p>
                  <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="font-mono-tech mt-0.5 text-xs text-[var(--accent-primary)]">
                          →
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5">
                  <p className="font-mono-tech mb-3 text-xs text-[var(--accent-secondary)]">
                    Technology Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-3.5 sm:px-7">
          <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
            {project.category}
          </span>
          <div className="flex items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body group inline-flex items-center gap-2 rounded-[2px] border border-[var(--border-active)] bg-[var(--accent-primary-dim)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <span>View on GitHub</span>
                <ExternalLink
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ) : (
              <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                Private / Offline Repository
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
