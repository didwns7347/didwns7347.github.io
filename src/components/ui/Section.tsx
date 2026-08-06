import type { ReactNode } from 'react'

type SectionProps = {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  children: ReactNode
  className?: string
  variant?: 'default' | 'muted'
  contained?: boolean
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = '',
  variant = 'default',
  contained = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`px-[clamp(1.25rem,4vw,2.75rem)] py-[clamp(3rem,8vh,5rem)] ${
        variant === 'muted' ? 'border-t border-border bg-paper-2/60' : ''
      } ${className}`}
    >
      <div className={contained ? 'mx-auto max-w-6xl' : undefined}>
        <header className="mb-[clamp(2rem,4vh,3rem)] max-w-2xl">
          {eyebrow ? (
            <p className="mb-3 flex items-center gap-2.5 text-[0.78rem] font-semibold tracking-[0.14em] text-accent uppercase">
              <span className="inline-block h-px w-6 bg-accent" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : null}
          <h2 className="m-0 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-[-0.03em]">
            {title}
          </h2>
          {description ? (
            <p className="mt-3 text-[1.02rem] leading-[1.65] text-ink-soft">{description}</p>
          ) : null}
        </header>
        {children}
      </div>
    </section>
  )
}
