import { useCallback, useEffect, useState } from 'react'
import type { Project } from './data/types'
import { profile } from './data/profile'
import { getProjectById } from './data/projects'
import { ProjectDetail } from './components/project/ProjectDetail'
import { Career } from './components/resume/Career'
import { ProfileHeader } from './components/resume/ProfileHeader'
import { ProjectHistory } from './components/resume/ProjectHistory'
import { Records } from './components/resume/Records'
import { Skills, Strengths } from './components/resume/Skills'
import { Toolbar } from './components/resume/Toolbar'

function Signature() {
  const now = new Date()
  return (
    <footer className="mt-16 border-t border-border pt-8 text-center text-[0.94rem] text-ink-soft break-inside-avoid">
      <p className="m-0">위에 기재한 사항은 사실과 다름없음을 확인합니다.</p>
      <p className="m-0 mt-3 tabular-nums">
        {now.getFullYear()}년 {now.getMonth() + 1}월
      </p>
      <p className="m-0 mt-1 text-[1.02rem] font-semibold text-ink">{profile.name}</p>
    </footer>
  )
}

export default function App() {
  const [selected, setSelected] = useState<Project | null>(null)

  const openProject = useCallback((project: Project) => {
    setSelected(project)
    const url = new URL(window.location.href)
    url.searchParams.set('project', project.id)
    window.history.replaceState({}, '', url)
  }, [])

  const closeProject = useCallback(() => {
    setSelected(null)
    const url = new URL(window.location.href)
    url.searchParams.delete('project')
    window.history.replaceState({}, '', url)
  }, [])

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('project')
    if (!id) return
    const project = getProjectById(id)
    if (project) setSelected(project)
  }, [])

  return (
    <div className="relative min-h-svh bg-paper print:bg-transparent">
      <a
        href="#projects"
        className="absolute top-[-3rem] left-4 z-50 rounded-lg bg-ink px-3.5 py-2.5 text-sm font-medium text-surface focus:top-4 print:hidden"
      >
        경력기술서로 건너뛰기
      </a>

      <Toolbar />

      <main id="top" className="mx-auto max-w-[880px] pb-16 sm:px-6 sm:pt-8 print:max-w-none print:p-0">
        <article className="bg-surface px-5 py-10 sm:rounded-xl sm:border sm:border-border sm:px-14 sm:py-14 sm:shadow-[0_1px_3px_var(--color-shadow)] print:border-0 print:p-0 print:shadow-none">
          <ProfileHeader />
          <Career />
          <Strengths />
          <Skills />
          <Records />
          <ProjectHistory onShowImages={openProject} />
          <Signature />
        </article>
      </main>

      <ProjectDetail project={selected} onClose={closeProject} />
    </div>
  )
}
