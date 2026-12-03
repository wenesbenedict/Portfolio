import { profileData } from '../../data/profile'

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
      <div className="editorial-container flex min-h-[88px] flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
        <a
          href="#home"
          className="font-display text-sm font-semibold tracking-[-0.02em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
        >
          {profileData.name}
        </a>

        <p className="text-xs text-[var(--text-muted)]">
          {profileData.education} · Computer Vision · Full-Stack Engineering
        </p>

        <span className="font-mono-tech text-[0.7rem] text-[var(--text-muted)]">
          © 2026 {profileData.name}
        </span>
      </div>
    </footer>
  )
}
