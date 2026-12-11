import type { ReactNode } from 'react'

type ResumeSectionProps = {
  id: string
  title: string
  aside?: ReactNode
  children: ReactNode
  className?: string
}

export function ResumeSection({ id, title, aside, children, className = '' }: ResumeSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`mt-14 ${className}`}>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b-2 border-ink pb-2">
        <h2 id={`${id}-title`} className="m-0 text-[1.22rem] font-bold tracking-[-0.025em] text-ink">
          {title}
        </h2>
        {aside ? <p className="m-0 text-[0.88rem] font-medium text-ink-muted">{aside}</p> : null}
      </div>
      {children}
    </section>
  )
}

export type DateRow = { key: string; date: string; title: string; sub?: string }

/** 왼쪽에 기간, 오른쪽에 내용이 오는 이력서식 행 목록 */
export function DateRows({ rows }: { rows: DateRow[] }) {
  return (
    <ul className="m-0 list-none divide-y divide-border p-0">
      {rows.map((row) => (
        <li key={row.key} className="grid gap-0.5 py-2.5 first:pt-0 last:pb-0 sm:grid-cols-[10.5rem_1fr] sm:gap-4">
          <span className="text-[0.9rem] tabular-nums text-ink-muted">{row.date}</span>
          <span className="text-[0.96rem] text-ink">
            <span className="font-semibold">{row.title}</span>
            {row.sub ? <span className="ml-2 text-ink-soft">{row.sub}</span> : null}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="m-0 grid list-none gap-1 p-0">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-3.5 before:absolute before:left-0 before:text-ink-muted before:content-['•']"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
