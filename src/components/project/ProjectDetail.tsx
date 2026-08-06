import { useEffect, useId, useRef } from 'react'
import type { Project } from '../../data/types'
import { MetaRow } from '../ui/MetaRow'
import { StackList } from '../ui/StackList'
import { HighlightList } from './HighlightList'
import { ProjectMedia } from './ProjectMedia'

type ProjectDetailProps = {
  project: Project | null
  onClose: () => void
}

function CloseIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  )
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      style={{ backgroundColor: 'var(--color-scrim)' }}
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-border bg-surface shadow-[0_24px_80px_var(--color-shadow-lg)] sm:rounded-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative shrink-0">
          <ProjectMedia
            id={project.id}
            title={project.title}
            cover={project.cover}
            priority
            className="aspect-[16/9] w-full rounded-none sm:aspect-[16/8]"
          />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-ink/60 text-white backdrop-blur-sm transition duration-200 hover:bg-ink/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="닫기"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="grid gap-6 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <div className="grid gap-3 border-b border-border pb-6">
            <MetaRow period={project.period} companyName={project.companyName} />
            <h2
              id={titleId}
              className="m-0 font-display text-[clamp(1.4rem,3vw,1.9rem)] font-bold tracking-[-0.03em]"
            >
              {project.title}
            </h2>
            <StackList items={project.stack} />
          </div>

          <div className="grid gap-2.5">
            <h3 className="m-0 text-[0.78rem] font-semibold tracking-[0.12em] text-ink uppercase">
              업무 개요
            </h3>
            <p className="m-0 text-[1rem] leading-[1.75] text-ink-soft">{project.summary}</p>
          </div>

          <div className="grid gap-3">
            <h3 className="m-0 text-[0.78rem] font-semibold tracking-[0.12em] text-ink uppercase">
              담당 업무 및 성과
            </h3>
            <HighlightList items={project.highlights} />
          </div>

          {project.gallery && project.gallery.length > 0 ? (
            <div className="grid gap-3">
              <h3 className="m-0 text-[0.78rem] font-semibold tracking-[0.12em] text-ink uppercase">
                Gallery
              </h3>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {project.gallery.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    className="aspect-[4/3] w-full rounded-lg border border-border object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
            </div>
          ) : null}

          {project.links && project.links.length > 0 ? (
            <div className="flex flex-wrap gap-3 border-t border-border pt-5">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 cursor-pointer items-center rounded-lg border border-border bg-paper px-4 text-[0.92rem] font-semibold text-accent transition duration-200 hover:border-accent/30 hover:bg-accent-soft"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
