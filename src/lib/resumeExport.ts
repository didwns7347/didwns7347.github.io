import { activities, awards, education, profile, skills, stats, strengths, trainings } from '../data/profile'
import { companies, projects } from '../data/projects'
import { PROJECT_TYPE_LABELS } from '../data/types'
import { companyDuration, displayPeriod } from './career'

type Format = 'md' | 'txt'

/** 이력서 화면과 같은 순서·내용을 Markdown 또는 순수 텍스트로 만듭니다. */
export function buildResume(format: Format) {
  const md = format === 'md'
  const lines: string[] = []
  const push = (...rows: string[]) => lines.push(...rows)

  const h1 = (text: string) => (md ? [`# ${text}`, ''] : [text, '='.repeat(40), ''])
  const h2 = (text: string) => (md ? ['', `## ${text}`, ''] : ['', `[${text}]`, '-'.repeat(40)])
  const h3 = (text: string) => (md ? ['', `### ${text}`, ''] : ['', `■ ${text}`])
  const h4 = (text: string) => (md ? ['', `#### ${text}`, ''] : ['', `▶ ${text}`])
  const bold = (text: string) => (md ? `**${text}**` : text)
  const link = (label: string, href: string) => (md ? `[${label}](${href})` : href)
  const bullet = (text: string, depth = 0) => `${'  '.repeat(depth)}${md ? '-' : '·'} ${text}`

  push(...h1(`${profile.name} — ${profile.careerLabel}`))
  push(
    bullet(`연락처: ${profile.phone}`),
    bullet(`이메일: ${profile.email}`),
    bullet(`GitHub: ${link(profile.github.replace(/^https?:\/\//, ''), profile.github)}`),
  )
  if (profile.notion) push(bullet(`Notion: ${link('iOS 포트폴리오', profile.notion)}`))
  push(bullet(`학력: ${profile.education}`), bullet(`총 경력: ${stats[0].value}`), '', profile.summary)

  push(...h2(`경력사항 (총 ${stats[0].value})`))
  companies.forEach((company) => {
    push(
      bullet(
        `${bold(company.name)} ${company.team} | ${displayPeriod(company.period)} (${companyDuration(company.period)}) | ${company.description}`,
      ),
    )
  })

  push(...h2('핵심역량'))
  strengths.forEach((group) => {
    push(...h3(group.title))
    group.items.forEach((item) => push(bullet(`${bold(item.title)}: ${item.description}`)))
  })

  push(...h2('기술 스택'))
  push(bullet(`주요 기술: ${skills.primary.join(', ')}`), bullet(`활용 기술: ${skills.secondary.join(', ')}`))

  push(...h2('학력'))
  education.forEach((item) => push(bullet(`${item.period} | ${item.school} ${item.major}`)))

  push(...h2('자격증'))
  awards.forEach((item) => push(bullet(`${item.date} | ${item.title}`)))

  push(...h2('교육 이수'))
  trainings.forEach((item) => push(bullet(`${item.period} | ${item.title} (${item.org})`)))

  push(...h2('대외 활동'))
  activities.forEach((item) => push(bullet(`${item.period} | ${item.title} (${item.org})`)))

  push(...h2(`경력기술서 (프로젝트 ${projects.length}건)`))
  companies.forEach((company) => {
    const items = projects.filter((project) => project.companyId === company.id)
    if (items.length === 0) return
    push(...h3(`${company.name} ${company.team} (${displayPeriod(company.period)})`))
    items.forEach((project) => {
      push(...h4(project.title))
      push(
        bullet(`기간: ${project.period}`),
        bullet(`구분: ${PROJECT_TYPE_LABELS[project.type]}${project.featured ? ' · 대표 프로젝트' : ''}`),
        bullet(`프로젝트 목적: ${project.purpose}`),
        bullet('담당 역할'),
        ...project.roles.map((role) => bullet(role, 1)),
        bullet('주요 성과'),
        ...project.achievements.map((item) => bullet(item, 1)),
        bullet(`사용 기술: ${project.stack.join(', ')}`),
      )
    })
  })

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n'
}

export function downloadResume(format: Format) {
  const content = buildResume(format)
  const type = format === 'md' ? 'text/markdown' : 'text/plain'
  const url = URL.createObjectURL(new Blob([content], { type: `${type};charset=utf-8` }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `${profile.name}_이력서.${format}`
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}
