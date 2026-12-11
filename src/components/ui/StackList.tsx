type StackListProps = {
  items: string[]
  className?: string
  limit?: number
}

export function StackList({ items, className = '', limit }: StackListProps) {
  if (items.length === 0) return null
  const shown = limit ? items.slice(0, limit) : items
  const rest = items.length - shown.length

  return (
    <ul className={`m-0 flex list-none flex-wrap gap-1.5 p-0 ${className}`}>
      {shown.map((item) => (
        <li key={item} className="pill">
          {item}
        </li>
      ))}
      {rest > 0 ? <li className="pill text-ink-muted">+{rest}</li> : null}
    </ul>
  )
}
