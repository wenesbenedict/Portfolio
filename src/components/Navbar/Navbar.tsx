import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Menu, X } from 'lucide-react'
import { navItems, profileData } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'

const SECTION_IDS = ['home', ...navItems.map((item) => item.id)]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const activeId = useActiveSection(SECTION_IDS)

  const navRef = useRef<HTMLElement>(null)
  const indicatorRef = useRef<HTMLSpanElement>(null)
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const drawerRef = useRef<HTMLDivElement>(null)
  const isClosingMenuRef = useRef(false)

  useEffect(() => {
    let rafId = 0

    const updateScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0
      setScrollProgress(Math.min(1, Math.max(0, ratio)))
      setScrolled(window.scrollY > 36)
      rafId = 0
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateScroll, { passive: true })
    updateScroll()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const handleCloseMenu = useCallback(() => {
    if (!menuOpen || isClosingMenuRef.current) return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || !drawerRef.current) {
      setMenuOpen(false)
      return
    }

    isClosingMenuRef.current = true
    gsap.killTweensOf(drawerRef.current)
    gsap.to(drawerRef.current, {
      opacity: 0,
      duration: 0.18,
      ease: 'power2.in',
      onComplete: () => {
        isClosingMenuRef.current = false
        setMenuOpen(false)
      },
    })
  }, [menuOpen])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseMenu()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleCloseMenu])

  useEffect(() => {
    if (menuOpen) {
      isClosingMenuRef.current = false
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Desktop sliding liquid indicator
  const targetNavId = hoveredId ?? (activeId === 'home' ? null : activeId)

  const syncIndicator = useCallback(() => {
    const indicator = indicatorRef.current
    const navEl = navRef.current
    if (!indicator || !navEl) return

    const targetEl = targetNavId ? linkRefs.current[targetNavId] : null
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!targetEl) {
      if (prefersReduced) {
        indicator.style.opacity = '0'
      } else {
        gsap.to(indicator, {
          opacity: 0,
          duration: 0.2,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }
      return
    }

    const left = targetEl.offsetLeft
    const width = targetEl.offsetWidth

    if (prefersReduced) {
      indicator.style.transform = `translateX(${left}px)`
      indicator.style.width = `${width}px`
      indicator.style.opacity = '1'
      return
    }

    gsap.to(indicator, {
      x: left,
      width,
      opacity: 1,
      duration: 0.34,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }, [targetNavId])

  useLayoutEffect(() => {
    syncIndicator()
    const observer = new ResizeObserver(() => syncIndicator())
    if (navRef.current) observer.observe(navRef.current)
    window.addEventListener('resize', syncIndicator, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', syncIndicator)
    }
  }, [syncIndicator])

  // Mobile drawer entrance choreography
  useLayoutEffect(() => {
    if (!menuOpen || !drawerRef.current) return
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!drawerRef.current) return
      const items = drawerRef.current.querySelectorAll('[data-mobile-nav-item]')
      gsap.fromTo(
        drawerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.24, ease: 'power2.out', clearProps: 'opacity' },
      )
      if (items.length) {
        gsap.fromTo(
          items,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.28,
            stagger: 0.045,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
        )
      }
    })

    return () => {
      mm.revert()
      if (drawerRef.current) gsap.killTweensOf(drawerRef.current)
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[1000] transition-colors duration-300 ${
          scrolled || menuOpen
            ? 'bg-[rgba(14,15,14,0.86)] backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="editorial-container flex h-[68px] items-center justify-between gap-6">
          <a
            href="#home"
            onClick={() => {
              if (menuOpen) handleCloseMenu()
            }}
            className="font-display text-[0.95rem] font-semibold tracking-[-0.025em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
            aria-label={`${profileData.name}, home`}
          >
            {profileData.name}
          </a>

          <nav
            ref={navRef}
            onMouseLeave={() => setHoveredId(null)}
            className="relative hidden items-center gap-7 md:flex"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el
                  }}
                  href={`#${item.id}`}
                  onMouseEnter={() => setHoveredId(item.id)}
                  className={`relative py-1.5 text-[0.84rem] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}

            {/* Shared sliding olive-lime indicator */}
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-[var(--accent-primary)] opacity-0"
            />
          </nav>

          <button
            type="button"
            onClick={() => (menuOpen ? handleCloseMenu() : setMenuOpen(true))}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-active)] md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Bottom hairline with integrated scroll progress */}
        <div
          className={`relative h-[1px] w-full transition-opacity duration-300 ${
            scrolled ? 'bg-[var(--border-hairline)] opacity-100' : 'bg-transparent opacity-0'
          }`}
          aria-hidden="true"
        >
          <div
            className="h-[1.5px] w-full origin-left bg-[var(--accent-primary)]"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      {/* Full-viewport editorial mobile drawer */}
      {menuOpen && (
        <div
          ref={drawerRef}
          id="mobile-navigation"
          className="fixed inset-0 z-[990] flex flex-col justify-between bg-[var(--bg-canvas)] px-5 pt-24 pb-10 md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  data-mobile-nav-item
                  href={`#${item.id}`}
                  onClick={handleCloseMenu}
                  className="group flex items-baseline justify-between py-4 transition-transform duration-200 hover:translate-x-1"
                >
                  <span
                    className={`font-display text-2xl font-semibold tracking-[-0.03em] ${
                      isActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {item.index}
                  </span>
                </a>
              )
            })}
          </nav>

          <div data-mobile-nav-item className="space-y-2 text-sm text-[var(--text-secondary)]">
            <a
              href={`mailto:${profileData.email}`}
              className="block text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
            >
              {profileData.email}
            </a>
            <div className="flex gap-5 font-mono-tech text-xs text-[var(--text-muted)]">
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-primary)]"
              >
                GitHub
              </a>
              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-primary)]"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
