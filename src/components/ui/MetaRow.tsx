type MetaRowProps = {
  period: string
  companyName?: string
  className?: string
}

export function MetaRow({ period, companyName, className = '' }: MetaRowProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8rem] font-medium tracking-[0.01em] ${className}`}
    >
      <time className="pill-accent">{period}</time>
      {companyName ? (
        <span className="text-ink-muted">{companyName}</span>
      ) : null}
    </div>
  )
}
