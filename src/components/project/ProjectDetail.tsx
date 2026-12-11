import { useEffect, useId, useRef } from 'react'
import { PROJECT_TYPE_LABELS, type Project } from '../../data/types'
import { StackList } from '../ui/StackList'
import { HighlightList } from './HighlightList'
import {
  getProjectDetailImages,
  ProjectDetailCarousel,
} from './ProjectDetailCarousel'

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
  const images = project ? getProjectDetailImages(project.cover, project.gallery) : []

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
        className="flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-surface shadow-[0_24px_80px_var(--color-shadow-lg)] sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        {images.length > 0 ? (
          <div className="relative shrink-0">
            <ProjectDetailCarousel
              images={images}
              title={project.title}
              titleId={titleId}
              className="aspect-[16/9] w-full sm:aspect-[16/8]"
            />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute top-3 right-3 z-10 inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-sm transition duration-200 hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="닫기"
            >
              <CloseIcon />
            </button>
          </div>
        ) : (
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-5 pt-6 pb-5 sm:px-8 sm:pt-7">
            <div className="grid min-w-0 gap-2">
              <span className="pill-accent w-fit px-2.5 py-0.5 text-[0.72rem]">
                {PROJECT_TYPE_LABELS[project.type]}
              </span>
              <h2
                id={titleId}
                className="m-0 text-[clamp(1.25rem,2.6vw,1.55rem)] leading-snug font-bold tracking-[-0.03em] text-ink"
              >
                {project.title}
              </h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="-mt-1 -mr-2 inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-muted transition duration-200 hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              aria-label="닫기"
            >
              <CloseIcon />
            </button>
          </div>
        )}

        <div className="grid gap-6 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <div className={`grid gap-3 ${images.length > 0 ? 'border-b border-border pb-6' : ''}`}>
            <p className="m-0 flex flex-wrap items-center gap-2 text-[0.92rem] font-medium text-ink-soft">
              <span>{project.companyName}</span>
              <span aria-hidden="true" className="text-ink-muted">·</span>
              <time className="tabular-nums">{project.period}</time>
            </p>
            <StackList items={project.stack} />
          </div>

          <div className="grid gap-2.5">
            <h3 className="m-0 text-[1.02rem] font-bold text-ink">
              목적
            </h3>
            <p className="m-0 text-[1rem] leading-[1.75] text-ink-soft">{project.purpose}</p>
          </div>

          <div className="grid gap-3">
            <h3 className="m-0 text-[1.02rem] font-bold text-ink">
              역할
            </h3>
            <HighlightList items={project.roles} />
          </div>

          <div className="grid gap-3">
            <h3 className="m-0 text-[1.02rem] font-bold text-ink">
              성과
            </h3>
            <HighlightList items={project.achievements} />
          </div>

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
