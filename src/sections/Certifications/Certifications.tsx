import { useEffect, useRef, useState } from 'react'
import { Eye, X } from 'lucide-react'
import { animateSectionReveals } from '../../animations/scrollAnimations'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { certificationsData, type CertificationItem } from '../../data/certifications'

export function Certifications() {
  const sectionRef = useRef<HTMLElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const [activeCertificate, setActiveCertificate] = useState<CertificationItem | null>(null)

  useEffect(() => {
    if (!sectionRef.current) return
    return animateSectionReveals(sectionRef.current)
  }, [])

  useEffect(() => {
    if (!activeCertificate) return

    previousFocusRef.current = document.activeElement as HTMLElement | null
    closeButtonRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveCertificate(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [activeCertificate])

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return

    const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex="-1"])',
    )
    if (!focusableElements?.length) return

    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]
    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault()
      lastElement.focus()
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault()
      firstElement.focus()
    }
  }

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
              className="group grid grid-cols-1 items-center gap-3 py-5 transition-colors hover:bg-[var(--bg-surface)] sm:grid-cols-[96px_1.2fr_1fr_auto_40px] sm:gap-5 sm:px-3"
            >
              <span className="font-mono-tech text-xs text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-primary)]">
                {cert.index} · {cert.code}
              </span>

              <h3 className="font-display text-lg font-semibold tracking-[-0.025em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)] sm:text-xl">
                {cert.title}
              </h3>

              <span className="text-sm text-[var(--text-secondary)]">{cert.issuer ?? ''}</span>

              <span className="font-mono-tech text-xs text-[var(--text-secondary)] sm:text-right">
                {cert.date ?? ''}
              </span>

              <button
                type="button"
                aria-label={`View ${cert.title} certificate`}
                aria-haspopup="dialog"
                onClick={() => setActiveCertificate(cert)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-active)] hover:text-[var(--accent-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]"
              >
                <Eye size={16} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {activeCertificate && (
        <div
          className="fixed inset-0 z-[1400] flex items-center justify-center bg-[rgba(10,11,10,0.84)] p-3 backdrop-blur-sm sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveCertificate(null)
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-dialog-title"
            onKeyDown={handleDialogKeyDown}
            className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 sm:px-7">
              <div>
                <p className="font-mono-tech text-xs text-[var(--accent-primary)]">
                  {[activeCertificate.issuer, activeCertificate.date].filter(Boolean).join(' · ') || 'Certificate preview'}
                </p>
                <h2
                  id="certificate-dialog-title"
                  className="font-display mt-1 text-xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-2xl"
                >
                  {activeCertificate.title}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setActiveCertificate(null)}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-active)] hover:text-[var(--accent-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <iframe
              title={`${activeCertificate.title} certificate PDF`}
              src={`${activeCertificate.certificateFile}#view=FitH`}
              className="h-[70vh] max-h-[680px] min-h-[320px] w-full border-0 bg-white"
            />

            <div className="flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] px-5 py-3 sm:px-7">
              {activeCertificate.verificationUrl ? (
                <a
                  href={activeCertificate.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-body text-xs text-[var(--text-secondary)] underline decoration-[var(--border-active)] underline-offset-4 transition-colors hover:text-[var(--accent-primary)]"
                >
                  Verify credential
                </a>
              ) : <span />}
              <a
                href={activeCertificate.certificateFile}
                target="_blank"
                rel="noreferrer"
                className="font-body text-xs text-[var(--text-secondary)] underline decoration-[var(--border-active)] underline-offset-4 transition-colors hover:text-[var(--accent-primary)]"
              >
                Open full certificate
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
