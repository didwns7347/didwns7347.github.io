import { useEffect, useRef, useState } from 'react'
import { about, profile, projects } from './data/portfolio'

function useInView<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, visible }
}

const linkUnderline =
  'relative after:absolute after:left-0 after:bottom-[-0.2rem] after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100 focus-visible:after:scale-x-100'

export default function App() {
  const work = useInView<HTMLElement>()
  const aboutSection = useInView<HTMLElement>()

  return (
    <div className="relative overflow-x-clip">
      <a
        href="#work"
        className="absolute left-4 top-[-3rem] z-20 rounded bg-ink px-3.5 py-2.5 text-paper focus:top-4"
      >
        작업으로 건너뛰기
      </a>

      <header className="fixed inset-x-0 top-0 z-10 flex items-center justify-between px-[clamp(1.2rem,4vw,2.5rem)] py-[1.1rem] text-white mix-blend-difference">
        <a
          href="#top"
          aria-label="홈"
          className="font-display text-[1.05rem] font-extrabold tracking-[0.04em] uppercase"
        >
          {profile.name}
        </a>
        <nav className="flex gap-5 text-[0.92rem] font-medium" aria-label="주요">
          <a className={linkUnderline} href="#work">
            Work
          </a>
          <a className={linkUnderline} href="#about">
            About
          </a>
          <a className={linkUnderline} href="#contact">
            Contact
          </a>
        </nav>
      </header>

      <main id="top">
        <section
          className="relative grid min-h-svh items-end px-[clamp(1.2rem,4vw,2.5rem)] pt-[clamp(5.5rem,12vh,8rem)] pb-[clamp(2.2rem,5vh,3.5rem)] text-hero"
          aria-label="소개"
        >
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <div
              className="hero-zoom absolute inset-[-4%] bg-[linear-gradient(120deg,rgba(14,18,24,0.35),transparent_45%),url('https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=2400&q=80')] bg-cover bg-center"
            />
            <div className="hero-grain pointer-events-none absolute inset-0 opacity-[0.28] mix-blend-soft-light" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,18,24,0.18)_0%,rgba(14,18,24,0.55)_48%,rgba(14,18,24,0.88)_100%),radial-gradient(700px_420px_at_20%_80%,rgba(24,90,219,0.28),transparent_70%)]" />
          </div>

          <div className="relative z-[1] max-w-[42rem]">
            <p className="reveal mb-3.5 font-display text-[clamp(3.4rem,12vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] uppercase [animation-delay:0.1s]">
              {profile.name}
            </p>
            <h1 className="reveal m-0 max-w-[16ch] font-display text-[clamp(1.55rem,3.4vw,2.35rem)] font-bold leading-[1.2] tracking-[-0.02em] [animation-delay:0.28s]">
              {profile.headline}
            </h1>
            <p className="reveal mt-4 max-w-[34ch] text-[clamp(1rem,1.5vw,1.12rem)] leading-[1.55] text-hero/80 [animation-delay:0.42s]">
              {profile.summary}
            </p>
            <div className="reveal mt-6 flex flex-wrap gap-3 [animation-delay:0.56s]">
              <a
                href="#work"
                className="inline-flex min-h-11 items-center justify-center rounded border border-transparent bg-hero px-[1.15rem] text-[0.95rem] font-semibold text-ink transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:bg-white"
              >
                작업 보기
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-11 items-center justify-center rounded border border-hero/45 px-[1.15rem] text-[0.95rem] font-semibold text-hero transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:border-hero hover:bg-hero/10"
              >
                연락하기
              </a>
            </div>
          </div>
        </section>

        <section
          id="work"
          className="px-[clamp(1.2rem,4vw,2.5rem)] py-[clamp(4rem,10vh,6.5rem)]"
          ref={work.ref}
        >
          <div className="mb-[clamp(1.8rem,4vh,2.8rem)] max-w-[36rem]">
            <h2 className="m-0 font-display text-[clamp(1.8rem,3.5vw,2.6rem)] tracking-[-0.03em]">
              Selected Work
            </h2>
            <p className="mt-2.5 text-[1.05rem] leading-[1.55] text-ink-soft">
              최근 집중한 제품과 인터페이스 작업입니다.
            </p>
          </div>

          <ul className="m-0 list-none border-t border-ink/12 p-0">
            {projects.map((project, index) => (
              <li
                key={project.title}
                className={`border-b border-ink/12 transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:translate-y-6 motion-safe:opacity-0 ${
                  work.visible ? '!translate-y-0 !opacity-100' : ''
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {project.href ? (
                  <a
                    className="project-row group grid gap-3.5 py-[1.55rem] transition-colors duration-300 hover:bg-accent/5 md:grid-cols-[minmax(14rem,0.9fr)_1.4fr_auto] md:items-start md:gap-6"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ProjectBody project={project} />
                  </a>
                ) : (
                  <div className="project-row group grid gap-3.5 py-[1.55rem] transition-colors duration-300 hover:bg-accent/5 md:grid-cols-[minmax(14rem,0.9fr)_1.4fr_auto] md:items-start md:gap-6">
                    <ProjectBody project={project} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section
          id="about"
          className="px-[clamp(1.2rem,4vw,2.5rem)] py-[clamp(4rem,10vh,6.5rem)]"
          ref={aboutSection.ref}
        >
          <div className="mb-[clamp(1.8rem,4vh,2.8rem)] max-w-[36rem]">
            <h2 className="m-0 font-display text-[clamp(1.8rem,3.5vw,2.6rem)] tracking-[-0.03em]">
              About
            </h2>
            <p className="mt-2.5 text-[1.05rem] leading-[1.55] text-ink-soft">
              {about.lead}
            </p>
          </div>
          <div className="grid gap-7 md:grid-cols-[1.4fr_0.8fr] md:items-start md:gap-12">
            <p
              className={`m-0 max-w-[42rem] text-[clamp(1.05rem,1.8vw,1.25rem)] leading-[1.7] transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:translate-y-[18px] motion-safe:opacity-0 ${
                aboutSection.visible ? '!translate-y-0 !opacity-100' : ''
              }`}
            >
              {about.body}
            </p>
            <ul
              className={`m-0 grid list-none gap-2.5 border-l-2 border-accent py-0 pl-4 transition duration-700 delay-[180ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:translate-y-[18px] motion-safe:opacity-0 ${
                aboutSection.visible ? '!translate-y-0 !opacity-100' : ''
              }`}
              aria-label="기술"
            >
              {about.skills.map((skill) => (
                <li key={skill} className="font-semibold tracking-[-0.01em]">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="contact"
          className="px-[clamp(1.2rem,4vw,2.5rem)] py-[clamp(4rem,10vh,6.5rem)]"
        >
          <div className="mb-[clamp(1.8rem,4vh,2.8rem)] max-w-[36rem]">
            <h2 className="m-0 font-display text-[clamp(1.8rem,3.5vw,2.6rem)] tracking-[-0.03em]">
              Contact
            </h2>
            <p className="mt-2.5 text-[1.05rem] leading-[1.55] text-ink-soft">
              새로운 협업과 제품 이야기를 환영합니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-7 gap-y-4 text-[clamp(1.05rem,2vw,1.35rem)] font-semibold">
            <a
              href={`mailto:${profile.email}`}
              className="relative after:absolute after:bottom-[-0.15rem] after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-[0.2] after:bg-accent after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100 focus-visible:after:scale-x-100"
            >
              {profile.email}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="relative after:absolute after:bottom-[-0.15rem] after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-[0.2] after:bg-accent after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100 focus-visible:after:scale-x-100"
            >
              GitHub
            </a>
            <span className="font-medium text-ink-soft">{profile.location}</span>
          </div>
        </section>
      </main>

      <footer className="flex justify-between gap-4 border-t border-ink/12 px-[clamp(1.2rem,4vw,2.5rem)] pt-[1.4rem] pb-8 text-[0.9rem] text-ink-soft">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{profile.role}</span>
      </footer>
    </div>
  )
}

function ProjectBody({
  project,
}: {
  project: (typeof projects)[number]
}) {
  return (
    <>
      <div>
        <span className="text-[0.85rem] font-semibold tracking-[0.04em] text-accent">
          {project.year}
        </span>
        <h3 className="mt-0.5 mb-0 font-display text-[clamp(1.35rem,2.4vw,1.85rem)] tracking-[-0.02em]">
          {project.title}
        </h3>
      </div>
      <p className="m-0 leading-[1.6] text-ink-soft">{project.description}</p>
      <ul className="m-0 flex list-none flex-wrap gap-x-3 gap-y-1.5 p-0 text-[0.88rem] font-medium text-ink-soft">
        {project.tags.map((tag) => (
          <li key={tag} className="relative pl-2.5 before:absolute before:top-[0.55em] before:left-0 before:size-[0.28rem] before:rounded-full before:bg-accent">
            {tag}
          </li>
        ))}
      </ul>
    </>
  )
}
