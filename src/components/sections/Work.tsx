import type { Project } from '../../data/types'
import { companies } from '../../data/projects'
import { CompanyTimeline } from '../project/CompanyTimeline'
import { Section } from '../ui/Section'

type WorkProps = {
  onSelect: (project: Project) => void
}

export function Work({ onSelect }: WorkProps) {
  return (
    <Section
      id="work"
      eyebrow="Career"
      title="Work"
      description="회사별 프로젝트 이력입니다. 대표 프로젝트는 상세 요약과 함께, 나머지는 목록으로 정리했습니다."
      contained={false}
    >
      <div className="relative grid gap-16">
        {companies.map((company, index) => (
          <div key={company.id} className="relative">
            {index > 0 ? (
              <div
                className="absolute -top-8 left-0 h-px w-full bg-border"
                aria-hidden="true"
              />
            ) : null}
            <CompanyTimeline company={company} onSelect={onSelect} />
          </div>
        ))}
      </div>
    </Section>
  )
}
