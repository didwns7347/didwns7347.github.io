import { profile } from '../../data/profile'

export function Hero() {
  return (
    <section
      className="border-b border-border px-[clamp(1.25rem,4vw,2.75rem)] py-[clamp(2.5rem,6vh,4rem)]"
      aria-label="소개"
    >
      <div className="max-w-2xl">
        <h1 className="reveal m-0 font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.03em] [animation-delay:0.1s]">
          {profile.headline}
        </h1>
        <p className="reveal mt-4 mb-0 max-w-[48ch] text-[1rem] leading-[1.7] text-ink-soft [animation-delay:0.22s]">
          {profile.summary}
        </p>
        <div className="reveal mt-6 flex flex-wrap gap-3 [animation-delay:0.34s]">
          <a
            href="#work"
            className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg bg-ink px-4 text-[0.9rem] font-semibold text-surface transition duration-200 hover:bg-ink/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            프로젝트 보기
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface px-4 text-[0.9rem] font-semibold text-ink transition duration-200 hover:border-border-strong hover:bg-paper-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            연락하기
          </a>
        </div>
      </div>
    </section>
  )
}
