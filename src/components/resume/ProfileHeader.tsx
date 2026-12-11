import type { ReactNode } from 'react'
import { profile, stats } from '../../data/profile'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 gap-3">
      <dt className="w-14 shrink-0 text-ink-muted">{label}</dt>
      <dd className="m-0 min-w-0 truncate text-ink">{children}</dd>
    </div>
  )
}

const linkClass = 'focus-ring rounded underline-offset-4 hover:text-accent hover:underline'

export function ProfileHeader() {
  return (
    <header>
      <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <p className="m-0 text-[0.82rem] font-semibold tracking-[0.08em] text-accent">이력서 · 경력기술서</p>
          <h1 className="m-0 mt-2 text-[clamp(1.9rem,4vw,2.4rem)] leading-tight font-bold tracking-[-0.035em] text-ink">
            {profile.name}
          </h1>
          <p className="m-0 mt-1 text-[1.05rem] font-medium text-ink-soft">{profile.careerLabel}</p>

          <dl className="mt-6 grid gap-x-8 gap-y-2 text-[0.94rem] sm:grid-cols-2">
            <Field label="연락처">
              <a href={`tel:${profile.phone}`} className={`${linkClass} tabular-nums`}>
                {profile.phone}
              </a>
            </Field>
            <Field label="이메일">
              <a href={`mailto:${profile.email}`} className={linkClass}>
                {profile.email}
              </a>
            </Field>
            <Field label="GitHub">
              <a href={profile.github} target="_blank" rel="noreferrer" className={linkClass}>
                {profile.github.replace(/^https?:\/\//, '')}
              </a>
            </Field>
            {profile.notion ? (
              <Field label="Notion">
                <a href={profile.notion} target="_blank" rel="noreferrer" className={linkClass}>
                  iOS 포트폴리오
                </a>
              </Field>
            ) : null}
            <Field label="학력">{profile.education}</Field>
            <Field label="총 경력">{stats[0].value}</Field>
          </dl>
        </div>

        {profile.photo ? (
          <img
            src={profile.photo}
            alt={`${profile.name} 증명사진`}
            width={120}
            height={152}
            className="h-[9.5rem] w-[7.5rem] shrink-0 rounded-md border border-border bg-paper-2 object-cover object-[center_18%]"
          />
        ) : null}
      </div>

      <p className="mt-8 mb-0 rounded-lg bg-paper px-5 py-4 text-[0.98rem] leading-[1.75] text-ink-soft print:border print:border-border">
        {profile.summary}
      </p>
    </header>
  )
}
