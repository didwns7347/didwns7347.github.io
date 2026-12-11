import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile'
import { downloadResume } from '../../lib/resumeExport'
import { ThemeToggle } from '../ui/ThemeToggle'

const linkClass =
  'focus-ring inline-flex h-9 items-center whitespace-nowrap rounded-lg px-2.5 sm:px-3 text-[0.88rem] font-medium text-ink-soft transition duration-200 hover:bg-paper-2 hover:text-ink'

const menuItemClass =
  'focus-ring flex w-full cursor-pointer items-baseline justify-between gap-4 rounded-md px-3 py-2 text-left text-[0.9rem] text-ink hover:bg-paper-2'

function DownloadMenu() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const choose = (action: () => void) => {
    setOpen(false)
    action()
  }

  const options = [
    { label: 'PDF', hint: '인쇄 창에서 저장', action: () => window.print() },
    { label: 'Markdown', hint: '.md', action: () => downloadResume('md') },
    { label: '텍스트', hint: '.txt', action: () => downloadResume('txt') },
  ]

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={`${linkClass} cursor-pointer gap-1`}
      >
        다운로드
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute right-0 mt-1.5 w-52 rounded-lg border border-border bg-surface p-1 shadow-[0_8px_28px_var(--color-shadow-lg)]"
        >
          {options.map((option) => (
            <button
              key={option.label}
              type="button"
              role="menuitem"
              onClick={() => choose(option.action)}
              className={menuItemClass}
            >
              <span className="font-medium">{option.label}</span>
              <span className="text-[0.8rem] text-ink-muted">{option.hint}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export function Toolbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-paper/85 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-14 max-w-[880px] items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#top" className="focus-ring flex items-baseline gap-2 rounded-md">
          <span className="text-[1rem] font-bold tracking-[-0.02em] text-ink">{profile.name}</span>
          <span className="hidden text-[0.84rem] font-medium text-ink-muted sm:inline">이력서</span>
        </a>
        <nav aria-label="문서 이동" className="flex items-center gap-1">
          <a href="#career" className={`${linkClass} max-sm:hidden`}>
            경력
          </a>
          <a href="#projects" className={linkClass}>
            경력기술서
          </a>
          <DownloadMenu />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
