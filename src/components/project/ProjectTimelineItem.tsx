import { PROJECT_TYPE_LABELS, type Project } from '../../data/types'
import { StackList } from '../ui/StackList'

type ProjectTimelineItemProps = {
  project: Project
  onSelect: (project: Project) => void
  variant?: 'featured' | 'compact'
}

function ChevronIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 18l6-6-6-6" />
    </svg>
  )
}

function ProjectTypeBadge({
  type,
  className = '',
}: {
  type: Project['type']
  className?: string
}) {
  return (
    <span className={`pill-accent px-2.5 py-0.5 text-[0.72rem] ${className}`}>
      {PROJECT_TYPE_LABELS[type]}
    </span>
  )
}

export function ProjectTimelineItem({
  project,
  onSelect,
  variant = 'compact',
}: ProjectTimelineItemProps) {
  if (variant === 'featured') {
    return (
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="group w-full cursor-pointer rounded-xl border border-border bg-surface p-0 text-left transition duration-200 hover:border-border-strong hover:shadow-[0_4px_20px_var(--color-shadow)] focus-visible:border-accent focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-accent)_15%,transparent)] focus-visible:outline-none"
      >
        <div className="grid gap-3 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <time className="text-[0.78rem] font-semibold text-accent">
                  {project.period}
                </time>
                <ProjectTypeBadge type={project.type} />
              </div>
              <h3 className="m-0 mt-1 font-display text-[1.05rem] font-bold tracking-[-0.02em] sm:text-[1.12rem]">
                {project.title}
              </h3>
            </div>
            <span className="mt-1 shrink-0 text-ink-muted transition duration-200 group-hover:text-accent">
              <ChevronIcon />
            </span>
          </div>
          <p className="m-0 line-clamp-2 text-[0.92rem] leading-[1.6] text-ink-soft">
            {project.summary}
          </p>
          {project.highlights.length > 0 ? (
            <ul className="m-0 grid list-none gap-1.5 p-0">
              {project.highlights.slice(0, 2).map((item) => (
                <li
                  key={item}
                  className="flex gap-2 text-[0.86rem] leading-snug text-ink-soft"
                >
                  <span
                    className="mt-[0.45em] size-1 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span className="line-clamp-1">{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
          <StackList items={project.stack.slice(0, 6)} />
        </div>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group flex w-full cursor-pointer items-center gap-3 rounded-lg border border-transparent bg-transparent px-3 py-2.5 text-left transition duration-200 hover:border-border hover:bg-surface focus-visible:border-accent focus-visible:outline-none"
    >
      <time className="w-[7.5rem] shrink-0 text-[0.78rem] font-medium text-ink-muted">
        {project.period.split(' ~ ')[0]}
      </time>
      <span className="min-w-0 flex-1 truncate text-[0.92rem] font-medium text-ink group-hover:text-accent">
        {project.title}
      </span>
      <ProjectTypeBadge type={project.type} className="hidden shrink-0 sm:inline-flex" />
      <span className="shrink-0 text-ink-muted opacity-0 transition duration-200 group-hover:opacity-100">
        <ChevronIcon />
      </span>
    </button>
  )
}
