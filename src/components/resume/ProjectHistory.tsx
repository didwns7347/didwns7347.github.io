import type { ReactNode } from 'react'
import { companies, projects } from '../../data/projects'
import { PROJECT_TYPE_LABELS, type Project } from '../../data/types'
import { getProjectDetailImages } from '../project/ProjectDetailCarousel'
import { companyDuration, displayPeriod } from '../../lib/career'
import { Bullets, ResumeSection } from './ResumeSection'

type ProjectHistoryProps = {
  onShowImages: (project: Project) => void
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[5.25rem_1fr] sm:gap-4">
      <dt className="pt-[0.1em] text-[0.86rem] font-semibold text-ink-muted">{label}</dt>
      <dd className="m-0 min-w-0 text-ink-soft">{children}</dd>
    </div>
  )
}

function ProjectEntry({ project, onShowImages }: { project: Project } & ProjectHistoryProps) {
  const imageCount = getProjectDetailImages(project.cover, project.gallery).length

  return (
    <li id={`project-${project.id}`} className="break-inside-avoid border-b border-border py-6 last:border-b-0 last:pb-0">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h4 className="m-0 text-[1.06rem] leading-snug font-bold tracking-[-0.02em] text-ink">{project.title}</h4>
        <time className="shrink-0 text-[0.9rem] tabular-nums text-ink-soft">{project.period}</time>
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.84rem] text-ink-muted">
        <span>{PROJECT_TYPE_LABELS[project.type]}</span>
        {project.featured ? (
          <>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-accent">대표 프로젝트</span>
          </>
        ) : null}
        {imageCount > 0 ? (
          <>
            <span aria-hidden="true" className="print:hidden">·</span>
            <button
              type="button"
              onClick={() => onShowImages(project)}
              className="focus-ring cursor-pointer rounded font-medium text-accent underline-offset-4 hover:underline print:hidden"
            >
              화면 보기 ({imageCount})
            </button>
          </>
        ) : null}
      </div>

      <dl className="mt-4 mb-0 grid gap-3 text-[0.94rem] leading-[1.7]">
        <Field label="프로젝트 목적">
          <p className="m-0">{project.purpose}</p>
        </Field>
        <Field label="담당 역할">
          <Bullets items={project.roles} />
        </Field>
        <Field label="주요 성과">
          <Bullets items={project.achievements} />
        </Field>
        <Field label="사용 기술">
          <p className="m-0">{project.stack.join(', ')}</p>
        </Field>
      </dl>
    </li>
  )
}

export function ProjectHistory({ onShowImages }: ProjectHistoryProps) {
  return (
    <ResumeSection
      id="projects"
      title="경력기술서"
      aside={`프로젝트 ${projects.length}건`}
      className="print:break-before-page"
    >
      <div className="grid gap-10">
        {companies.map((company) => {
          const items = projects.filter((project) => project.companyId === company.id)
          if (items.length === 0) return null
          return (
            <div key={company.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 rounded-md bg-paper px-4 py-3 print:border print:border-border">
                <h3 className="m-0 text-[1.06rem] font-bold tracking-[-0.02em] text-ink">
                  {company.name}
                  <span className="ml-2 text-[0.9rem] font-medium text-ink-soft">{company.team}</span>
                </h3>
                <p className="m-0 text-[0.88rem] tabular-nums text-ink-muted">
                  {displayPeriod(company.period)} ({companyDuration(company.period)})
                </p>
              </div>
              <ol className="m-0 list-none p-0 sm:px-4">
                {items.map((project) => (
                  <ProjectEntry key={project.id} project={project} onShowImages={onShowImages} />
                ))}
              </ol>
            </div>
          )
        })}
      </div>
    </ResumeSection>
  )
}
