type StackListProps = {
  items: string[]
  className?: string
}

export function StackList({ items, className = '' }: StackListProps) {
  if (items.length === 0) return null

  return (
    <ul className={`m-0 flex list-none flex-wrap gap-1.5 p-0 ${className}`}>
      {items.map((item) => (
        <li key={item} className="pill hover:border-accent/30 hover:text-ink">
          {item}
        </li>
      ))}
    </ul>
  )
}
