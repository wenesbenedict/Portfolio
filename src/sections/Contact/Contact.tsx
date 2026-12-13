import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { animateSectionReveals } from '../../animations/scrollAnimations'
import { Button } from '../../components/Button/Button'
import { profileData } from '../../data/profile'

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)
  const [composerOpen, setComposerOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    if (!sectionRef.current) return
    return animateSectionReveals(sectionRef.current)
  }, [])

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profileData.email)
      } else {
        const input = document.createElement('input')
        input.value = profileData.email
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
      }
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (isSubmitting) return

    const form = e.currentTarget
    const formData = new FormData(form)
    setIsSubmitting(true)
    setStatusMessage('Sending your message…')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          message: formData.get('message'),
          website: formData.get('website'),
        }),
      })
      const result = await response.json() as { message?: string; error?: string }

      if (!response.ok) {
        throw new Error(result.error ?? 'Your message could not be sent. Please try again.')
      }

      setStatusMessage(result.message ?? 'Your message has been sent.')
      form.reset()
    } catch (error) {
      setStatusMessage(
        error instanceof Error
          ? `${error.message} You can also email ${profileData.email} directly.`
          : `Your message could not be sent. Please email ${profileData.email} directly.`,
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-title"
      className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-24 sm:py-32"
    >
      <div className="editorial-container">
        <div data-reveal-mask className="max-w-4xl">
          <p className="font-mono-tech mb-3 flex items-center gap-3 text-xs text-[var(--text-muted)]">
            <span className="text-[var(--accent-primary)]">06</span>
            <span>—</span>
            <span>Get in touch</span>
          </p>

          <h2
            id="contact-title"
            className="font-display text-[clamp(2.6rem,7vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[var(--text-primary)]"
          >
            Let&apos;s build something real
            <span className="text-[var(--accent-primary)]">.</span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Open to internships, software engineering roles, and collaborative AI/ML or computer vision builds.
          </p>
        </div>

        {/* Interactive Channel Strip */}
        <div
          data-reveal
          className="mt-12 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]"
        >
          {/* Email Row with Copy Action */}
          <div className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center">
            <a
              href={`mailto:${profileData.email}`}
              className="group flex flex-wrap items-baseline gap-4 sm:gap-10"
            >
              <span className="font-mono-tech w-20 text-xs text-[var(--text-muted)]">
                Email
              </span>
              <span className="font-body text-xl font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)] sm:text-2xl">
                {profileData.email}
              </span>
            </a>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-body inline-flex cursor-pointer items-center gap-2 rounded-[2px] border border-[var(--border-hairline)] px-3.5 py-2 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-active)] hover:text-[var(--text-primary)]"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-[var(--accent-primary)]" />
                    <span className="text-[var(--accent-primary)]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* GitHub & LinkedIn Rows */}
          {[
            {
              label: 'GitHub',
              value: profileData.githubHandle,
              href: profileData.githubUrl,
            },
            {
              label: 'LinkedIn',
              value: profileData.linkedinHandle,
              href: profileData.linkedinUrl,
            },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-5 transition-colors"
            >
              <div className="flex flex-wrap items-baseline gap-4 sm:gap-10">
                <span className="font-mono-tech w-20 text-xs text-[var(--text-muted)]">
                  {item.label}
                </span>
                <span className="font-body text-xl font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)] sm:text-2xl">
                  {item.value}
                </span>
              </div>
              <ArrowUpRight
                size={20}
                className="shrink-0 text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          ))}
        </div>

        {/* Toggleable Front-end Demo Composer */}
        <div data-reveal className="mt-8">
          <button
            type="button"
            onClick={() => setComposerOpen((prev) => !prev)}
            className="font-body cursor-pointer text-xs text-[var(--text-secondary)] underline decoration-[var(--border-active)] underline-offset-4 transition-colors hover:text-[var(--accent-primary)]"
          >
            {composerOpen ? 'Hide message composer ↑' : 'Send a message ↓'}
          </button>

          {composerOpen && (
            <div className="mt-6 max-w-2xl rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8">
              <p className="font-mono-tech mb-4 text-xs text-[var(--accent-primary)]">
                Contact form
              </p>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                    className="w-full rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="w-full rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Write your message..."
                    required
                    className="min-h-[104px] w-full resize-y rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="w-full justify-between disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? 'Sending…' : 'Send message'}
                  </Button>
                </div>

                <p
                  role="status"
                  aria-live="polite"
                  className="text-xs leading-relaxed text-[var(--text-secondary)] sm:col-span-2"
                >
                  {statusMessage}
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
