import { skills, strengths } from '../../data/profile'
import { ResumeSection } from './ResumeSection'

export function Strengths() {
  return (
    <ResumeSection id="strengths" title="핵심역량">
      <div className="grid gap-8 sm:grid-cols-2">
        {strengths.map((group) => (
          <div key={group.id}>
            <h3 className="m-0 mb-3 text-[1rem] font-bold text-ink">{group.title}</h3>
            <ul className="m-0 grid list-none gap-2.5 p-0">
              {group.items.map((item) => (
                <li key={item.title} className="text-[0.94rem] leading-[1.6]">
                  <span className="font-semibold text-ink">{item.title}</span>
                  <span className="mt-0.5 block text-ink-soft">{item.description}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </ResumeSection>
  )
}

export function Skills() {
  const rows = [
    { label: '주요 기술', items: skills.primary, strong: true },
    { label: '활용 기술', items: skills.secondary, strong: false },
  ]
  return (
    <ResumeSection id="skills" title="기술 스택">
      <dl className="m-0 grid gap-3">
        {rows.map((row) => (
          <div key={row.label} className="grid gap-1 sm:grid-cols-[6rem_1fr] sm:gap-4">
            <dt className="text-[0.9rem] font-semibold text-ink-muted">{row.label}</dt>
            <dd className={`m-0 text-[0.96rem] leading-[1.7] ${row.strong ? 'font-semibold text-ink' : 'text-ink-soft'}`}>
              {row.items.join(', ')}
            </dd>
          </div>
        ))}
      </dl>
    </ResumeSection>
  )
}
