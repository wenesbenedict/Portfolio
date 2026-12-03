interface SectionHeadingProps {
  headingId?: string
  index: string
  kicker: string
  title: string
  highlight?: string
  aside?: string
}

export function SectionHeading({
  headingId,
  index,
  kicker,
  title,
  highlight,
  aside,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="font-mono-tech mb-3 flex items-center gap-3 text-xs tracking-[0.04em] text-[var(--text-muted)]">
          <span className="text-[var(--accent-primary)]">{index}</span>
          <span>—</span>
          <span>{kicker}</span>
        </p>
        <h2
          id={headingId}
          className="font-display text-3xl font-semibold tracking-[-0.035em] leading-[1.06] text-[var(--text-primary)] sm:text-5xl"
        >
          {title}{' '}
          {highlight && <span className="text-[var(--accent-primary)]">{highlight}</span>}
        </h2>
      </div>
      {aside && (
        <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
          {aside}
        </p>
      )}
    </div>
  )
}
