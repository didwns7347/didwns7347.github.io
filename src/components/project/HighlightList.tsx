type HighlightListProps = {
  items: string[]
  className?: string
}

export function HighlightList({ items, className = '' }: HighlightListProps) {
  if (items.length === 0) return null

  return (
    <ul className={`m-0 grid list-none gap-2 p-0 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-[0.98rem] leading-[1.7] text-ink-soft"
        >
          <span
            className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
