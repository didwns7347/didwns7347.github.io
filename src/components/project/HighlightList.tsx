type HighlightListProps = {
  items: string[]
  className?: string
}

export function HighlightList({ items, className = '' }: HighlightListProps) {
  if (items.length === 0) return null

  return (
    <ul className={`m-0 grid list-none gap-2.5 p-0 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 rounded-lg border border-border bg-paper px-4 py-3 text-[0.95rem] leading-[1.65] text-ink-soft"
        >
          <span
            className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
