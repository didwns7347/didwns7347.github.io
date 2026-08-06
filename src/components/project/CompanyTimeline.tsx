import { useState } from 'react'
import type { Company, Project } from '../../data/types'
import { getProjectsByCompany } from '../../data/projects'
import { ProjectTimelineItem } from './ProjectTimelineItem'

type CompanyTimelineProps = {
  company: Company
  onSelect: (project: Project) => void
}

export function CompanyTimeline({ company, onSelect }: CompanyTimelineProps) {
  const all = getProjectsByCompany(company.id)
  const featured = all.filter((p) => p.featured)
  const rest = all.filter((p) => !p.featured)
  const [expanded, setExpanded] = useState(false)

  if (all.length === 0) return null

  return (
    <article className="relative grid gap-6 pb-2">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
        <div>
          <h3 className="m-0 font-display text-[clamp(1.2rem,2vw,1.5rem)] font-bold tracking-[-0.02em]">
            {company.name}
          </h3>
          <p className="mt-1 mb-0 text-sm font-medium text-ink-soft">
            {company.period}
            {company.note ? ` · ${company.note}` : ''}
          </p>
        </div>
        <span className="pill">{all.length} projects</span>
      </div>

      {featured.length > 0 ? (
        <div className="grid gap-3">
          {featured.map((project) => (
            <ProjectTimelineItem
              key={project.id}
              project={project}
              onSelect={onSelect}
              variant="featured"
            />
          ))}
        </div>
      ) : null}

      {rest.length > 0 ? (
        <div className="grid gap-1">
          {expanded
            ? rest.map((project) => (
                <ProjectTimelineItem
                  key={project.id}
                  project={project}
                  onSelect={onSelect}
                  variant="compact"
                />
              ))
            : null}
          {!expanded ? (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="mt-1 inline-flex min-h-10 w-full cursor-pointer items-center justify-center rounded-lg border border-dashed border-border bg-paper px-4 text-[0.88rem] font-semibold text-ink-soft transition duration-200 hover:border-border-strong hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              나머지 {rest.length}개 프로젝트 보기
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="mt-1 inline-flex min-h-10 cursor-pointer items-center justify-self-start rounded-md px-3 text-[0.84rem] font-medium text-ink-muted transition duration-200 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              접기
            </button>
          )}
        </div>
      ) : null}
    </article>
  )
}
