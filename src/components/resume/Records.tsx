import { activities, awards, education, trainings } from '../../data/profile'
import type { HistoryItem } from '../../data/types'
import { DateRows, ResumeSection } from './ResumeSection'

const toRows = (items: HistoryItem[]) =>
  items.map((item) => ({ key: item.title, date: item.period, title: item.title, sub: item.org }))

export function Records() {
  return (
    <>
      <ResumeSection id="education" title="학력">
        <DateRows
          rows={education.map((item) => ({
            key: item.school,
            date: item.period,
            title: item.school,
            sub: item.major,
          }))}
        />
      </ResumeSection>

      <ResumeSection id="certificates" title="자격증">
        <DateRows rows={awards.map((item) => ({ key: item.title, date: item.date, title: item.title }))} />
      </ResumeSection>

      <ResumeSection id="trainings" title="교육 이수">
        <DateRows rows={toRows(trainings)} />
      </ResumeSection>

      <ResumeSection id="activities" title="대외 활동">
        <DateRows rows={toRows(activities)} />
      </ResumeSection>
    </>
  )
}
