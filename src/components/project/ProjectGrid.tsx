import type { Project } from '../../data/types'
import { ProjectCard } from './ProjectCard'

type ProjectGridProps = {
  projects: Project[]
  onSelect: (project: Project) => void
}

export function ProjectGrid({ projects, onSelect }: ProjectGridProps) {
  return (
    <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-2">
      {projects.map((project, index) => (
        <li key={project.id}>
          <ProjectCard
            project={project}
            onSelect={onSelect}
            priority={index < 2}
          />
        </li>
      ))}
    </ul>
  )
}
