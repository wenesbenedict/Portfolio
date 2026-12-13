import { useLayoutEffect, useRef, useState } from 'react'
import { animateHeroEntrance } from '../../animations/heroAnimations'
import { Button } from '../../components/Button/Button'
import { profileData } from '../../data/profile'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [portraitUnavailable, setPortraitUnavailable] = useState(false)

  useLayoutEffect(() => {
    if (!sectionRef.current) return
    return animateHeroEntrance(sectionRef.current)
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative z-10 flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16"
    >
      {/* Top Quiet Metadata Strip */}
      <div className="editorial-container flex flex-col items-start gap-3 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p
          data-hero-fade
          className="font-mono-tech w-full min-w-0 break-words text-xs tracking-[0.04em] text-[var(--text-secondary)] sm:w-auto"
        >
          {profileData.education}
        </p>

        <p
          data-hero-fade
          className="font-mono-tech inline-flex w-full min-w-0 items-center gap-2 text-xs text-[var(--text-secondary)] sm:w-auto"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-primary)]"
          />
          <span className="min-w-0 flex-1 break-words">{profileData.availability}</span>
        </p>
      </div>

      {/* Asymmetric 12-Column Editorial Stage */}
      <div className="editorial-container my-auto py-10 sm:py-14">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Monumental Kinetic Typography & Thesis */}
          <div className="lg:col-span-7">
            <h1
              id="hero-title"
              className="font-display text-[clamp(3rem,8vw,5.8rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[var(--text-primary)]"
            >
              <span className="block overflow-hidden pb-1">
                <span data-hero-word className="inline-block">
                  Wenes
                </span>
              </span>
              <span className="flex flex-wrap gap-x-[0.26em] overflow-hidden pb-1">
                <span data-hero-word className="inline-block">
                  Benedict
                </span>
                <span data-hero-word className="inline-block">
                  AC<span className="text-[var(--accent-primary)]">.</span>
                </span>
              </span>
            </h1>

            <p
              data-hero-fade
              className="mt-7 w-full min-w-0 max-w-xl break-words text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
            >
              {profileData.heroIntro}
            </p>

            <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="#projects" variant="primary">
                Explore Selected Work
              </Button>
              <Button href="#contact" variant="secondary">
                Get in Touch
              </Button>
            </div>
          </div>

          {/* Right: Architectural Portrait Frame */}
          <div className="lg:col-span-5">
            <figure
              data-hero-portrait
              className="relative overflow-hidden rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                {portraitUnavailable ? (
                  <div
                    data-hero-portrait-media
                    className="flex h-full w-full flex-col justify-between bg-[linear-gradient(160deg,#151715_0%,#0E0F0E_100%)] p-6 sm:p-8"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                        00 — Portrait
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
                    </div>
                    <div>
                      <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-[var(--text-primary)]">
                        {profileData.monogram}
                      </p>
                      <p className="mt-2 text-sm text-[var(--text-secondary)]">
                        AI/ML · Computer Vision · Full-Stack Systems
                      </p>
                    </div>
                  </div>
                ) : (
                  <img
                    data-hero-portrait-media
                    src="/portrait.jpg"
                    alt={`${profileData.name} portrait`}
                    onError={() => setPortraitUnavailable(true)}
                    className="h-full w-full object-cover object-center grayscale contrast-110"
                  />
                )}
              </div>
              <figcaption className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 font-mono-tech text-xs text-[var(--text-muted)]">
                <span>{profileData.location}</span>
                <span className="text-[var(--text-secondary)]">
                  AI/ML &amp; Software Engineering
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Bottom Quiet Anchor */}
      <div
        data-hero-fade
        className="editorial-container flex items-center justify-between border-t border-[var(--border-hairline)] pt-5 font-mono-tech text-xs text-[var(--text-muted)]"
      >
        <span>Scroll to explore</span>
        <span>01 — 06</span>
      </div>
    </section>
  )
}
