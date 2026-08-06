import type { ReactNode } from 'react'
import { awards, education, skills } from '../../data/profile'
import { Section } from '../ui/Section'
import { StackList } from '../ui/StackList'

type InfoCardProps = {
  title: string
  children: ReactNode
}

function InfoCard({ title, children }: InfoCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <h3 className="m-0 mb-3 text-[0.78rem] font-semibold tracking-[0.12em] text-ink uppercase">
        {title}
      </h3>
      {children}
    </div>
  )
}

export function About() {
  return (
    <Section
      id="about"
      eyebrow="Profile"
      title="Skills & Background"
      description="추가 스택과 학력·자격입니다."
      variant="muted"
      contained={false}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <InfoCard title="More Stack">
          <StackList items={skills.secondary} />
        </InfoCard>
        <InfoCard title="Primary">
          <StackList items={skills.primary} />
        </InfoCard>
        <InfoCard title="Education">
          <ul className="m-0 grid list-none gap-3 p-0">
            {education.map((item) => (
              <li key={item.school} className="border-b border-border pb-3 last:border-0 last:pb-0">
                <p className="m-0 text-[0.92rem] font-semibold text-ink">{item.school}</p>
                <p className="mt-0.5 mb-0 text-sm text-ink-soft">
                  {item.major} · {item.period}
                </p>
              </li>
            ))}
          </ul>
        </InfoCard>
        <InfoCard title="Awards">
          <ul className="m-0 grid list-none gap-2 p-0">
            {awards.map((item) => (
              <li
                key={item.title}
                className="flex flex-wrap items-center justify-between gap-2 text-[0.9rem]"
              >
                <span className="font-medium text-ink">{item.title}</span>
                <time className="text-sm text-ink-muted">{item.date}</time>
              </li>
            ))}
          </ul>
        </InfoCard>
      </div>
    </Section>
  )
}
