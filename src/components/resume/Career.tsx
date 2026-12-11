import { stats } from '../../data/profile'
import { companies, projects } from '../../data/projects'
import { companyDuration, displayPeriod } from '../../lib/career'
import { ResumeSection } from './ResumeSection'

export function Career() {
  return (
    <ResumeSection id="career" title="경력사항" aside={`총 ${stats[0].value}`}>
      <ul className="m-0 list-none divide-y divide-border p-0">
        {companies.map((company) => {
          const current = company.period.includes('재직')
          const count = projects.filter((project) => project.companyId === company.id).length
          return (
            <li
              key={company.id}
              className="grid gap-1 py-3.5 first:pt-0 last:pb-0 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
            >
              <div className="min-w-0">
                <p className="m-0 flex flex-wrap items-center gap-x-2 text-[1.04rem] font-bold tracking-[-0.02em] text-ink">
                  {company.name}
                  <span className="text-[0.92rem] font-medium text-ink-soft">{company.team}</span>
                  {current ? (
                    <span className="rounded bg-accent-soft px-1.5 py-0.5 text-[0.72rem] font-semibold text-accent">
                      재직 중
                    </span>
                  ) : null}
                </p>
                <p className="m-0 mt-0.5 text-[0.9rem] text-ink-muted">
                  {company.description} · 프로젝트 {count}건
                </p>
              </div>
              <p className="m-0 text-[0.92rem] tabular-nums text-ink-soft sm:text-right">
                {displayPeriod(company.period)}
                <span className="ml-1.5 text-ink-muted">({companyDuration(company.period)})</span>
              </p>
            </li>
          )
        })}
      </ul>
    </ResumeSection>
  )
}
