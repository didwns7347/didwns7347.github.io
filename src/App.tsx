import { useCallback, useEffect, useState } from 'react'
import type { Project } from './data/types'
import { getProjectById } from './data/projects'
import { profile } from './data/profile'
import { Sidebar } from './components/layout/Sidebar'
import { ProjectDetail } from './components/project/ProjectDetail'
import { About } from './components/sections/About'
import { Hero } from './components/sections/Hero'
import { Work } from './components/sections/Work'
import { getSidebarCollapsed, setSidebarCollapsed } from './lib/sidebar'

export default function App() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [sidebarCollapsed, setSidebarCollapsedState] = useState(() => getSidebarCollapsed())

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsedState((prev) => {
      const next = !prev
      setSidebarCollapsed(next)
      return next
    })
  }, [])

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
    <div className="relative min-h-svh lg:flex">
      <a
        href="#work"
        className="absolute left-4 top-[-3rem] z-20 rounded-lg bg-ink px-3.5 py-2.5 text-sm font-medium text-surface focus:top-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        작업으로 건너뛰기
      </a>

      <aside
        className={`relative shrink-0 border-b border-border bg-surface transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:sticky lg:top-0 lg:h-svh lg:overflow-x-hidden lg:overflow-y-auto lg:border-r lg:border-b-0 ${
          sidebarCollapsed ? 'lg:w-[4.5rem]' : 'lg:w-[280px]'
        }`}
      >
        <Sidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      </aside>

      <div className="min-w-0 flex-1">
        <main id="top">
          <Hero />
          <Work onSelect={openProject} />
          <About />
        </main>

        <footer className="border-t border-border px-[clamp(1.25rem,4vw,2.75rem)] py-5 text-[0.84rem] text-ink-muted">
          © {new Date().getFullYear()} {profile.name} · {profile.careerLabel}
        </footer>
      </div>

      <ProjectDetail project={selected} onClose={closeProject} />
    </div>
  )
}
