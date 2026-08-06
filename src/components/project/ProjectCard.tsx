import type { Project } from '../../data/types'
import { MetaRow } from '../ui/MetaRow'
import { StackList } from '../ui/StackList'
import { ProjectMedia } from './ProjectMedia'

type ProjectCardProps = {
  project: Project
  onSelect: (project: Project) => void
  priority?: boolean
}

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

export function ProjectCard({ project, onSelect, priority = false }: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group w-full cursor-pointer rounded-xl border border-border bg-surface p-0 text-left transition-[border-color,box-shadow,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_8px_30px_var(--color-shadow)] focus-visible:-translate-y-0.5 focus-visible:border-accent focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-accent)_15%,transparent)] focus-visible:outline-none"
    >
      <ProjectMedia
        id={project.id}
        title={project.title}
        cover={project.cover}
        priority={priority}
        className="aspect-[16/10] w-full rounded-t-xl rounded-b-none"
      />
      <div className="grid gap-3 px-4 py-5 sm:px-5">
        <MetaRow period={project.period} companyName={project.companyName} />
        <div className="flex items-start justify-between gap-3">
          <h3 className="m-0 font-display text-[clamp(1.1rem,2vw,1.35rem)] font-bold tracking-[-0.02em]">
            {project.title}
          </h3>
          <span className="mt-0.5 shrink-0 text-ink-muted transition duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent">
            <ArrowIcon />
          </span>
        </div>
        <p className="m-0 line-clamp-2 text-[0.94rem] leading-[1.6] text-ink-soft">
          {project.summary}
        </p>
        <StackList items={project.stack.slice(0, 5)} />
      </div>
    </button>
  )
}
