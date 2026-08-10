import { useEffect, useRef, useState } from 'react'

type ProjectDetailCarouselProps = {
  images: string[]
  title: string
  titleId?: string
  className?: string
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direction === 'left' ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
    </svg>
  )
}

export function ProjectDetailCarousel({
  images,
  title,
  titleId,
  className = '',
}: ProjectDetailCarouselProps) {
  const [index, setIndex] = useState(0)
  const touchStartX = useRef(0)

  useEffect(() => {
    setIndex(0)
  }, [images])

  useEffect(() => {
    if (images.length <= 1) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setIndex((current) => (current - 1 + images.length) % images.length)
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setIndex((current) => (current + 1) % images.length)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [images.length])

  if (images.length === 0) return null

  const hasMultiple = images.length > 1

  const goPrev = () => {
    setIndex((current) => (current - 1 + images.length) % images.length)
  }

  const goNext = () => {
    setIndex((current) => (current + 1) % images.length)
  }

  return (
    <div
      className={`relative overflow-hidden bg-paper ${className}`}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? 0
      }}
      onTouchEnd={(event) => {
        if (!hasMultiple) return
        const touchEndX = event.changedTouches[0]?.clientX ?? 0
        const delta = touchEndX - touchStartX.current
        if (Math.abs(delta) < 48) return
        if (delta > 0) goPrev()
        else goNext()
      }}
    >
      <img
        key={images[index]}
        src={images[index]}
        alt={`${title} 스크린샷 ${index + 1}`}
        className="absolute inset-0 size-full object-contain"
        loading="eager"
      />

      {hasMultiple ? (
        <>
          <button
            type="button"
            onClick={goPrev}
            className="absolute top-1/2 left-3 z-10 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-sm transition duration-200 hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="이전 이미지"
          >
            <ChevronIcon direction="left" />
          </button>
          <button
            type="button"
            onClick={goNext}
            className="absolute top-1/2 right-3 z-10 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-sm transition duration-200 hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="다음 이미지"
          >
            <ChevronIcon direction="right" />
          </button>
          <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center gap-1.5">
            {images.map((src, dotIndex) => (
              <button
                key={`${src}-${dotIndex}`}
                type="button"
                onClick={() => setIndex(dotIndex)}
                className={`size-2 cursor-pointer rounded-full transition duration-200 ${
                  dotIndex === index ? 'bg-white' : 'bg-white/40 hover:bg-white/60'
                }`}
                aria-label={`${dotIndex + 1}번째 이미지 보기`}
                aria-current={dotIndex === index ? 'true' : undefined}
              />
            ))}
          </div>
        </>
      ) : null}

      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,transparent_50%,rgba(9,9,11,0.72)_100%)]" />
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-[1] p-5 sm:p-6 ${
          hasMultiple ? 'pb-10' : ''
        }`}
      >
        <span className="mb-2 inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[0.72rem] font-semibold tracking-[0.08em] text-white/85 uppercase backdrop-blur-sm">
          Project
        </span>
        <h2
          id={titleId}
          className="m-0 max-w-[20ch] font-display text-[clamp(1.05rem,2vw,1.35rem)] font-bold leading-tight tracking-[-0.02em] text-white"
        >
          {title}
        </h2>
      </div>
    </div>
  )
}

export function getProjectDetailImages(cover?: string, gallery?: string[]) {
  if (gallery?.length) return gallery
  if (cover) return [cover]
  return []
}
