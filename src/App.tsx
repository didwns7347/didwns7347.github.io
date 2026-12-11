import { useCallback, useEffect, useState } from 'react'
import type { Project } from './data/types'
import { getProjectById } from './data/projects'
import { ProjectDetail } from './components/project/ProjectDetail'
import { Career } from './components/resume/Career'
import { ProfileHeader } from './components/resume/ProfileHeader'
import { ProjectHistory } from './components/resume/ProjectHistory'
import { Records } from './components/resume/Records'
import { Skills, Strengths } from './components/resume/Skills'
import { Toolbar } from './components/resume/Toolbar'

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
        </article>
      </main>

      <ProjectDetail project={selected} onClose={closeProject} />
    </div>
  )
}
