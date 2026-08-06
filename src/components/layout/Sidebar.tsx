import { profile } from '../../data/profile'
import { ThemeToggle } from '../ui/ThemeToggle'

const navItems = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
] as const

const navLink =
  'block rounded-md px-2.5 py-1.5 text-[0.88rem] font-medium text-ink-soft transition duration-200 hover:bg-paper-2 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const contactLink =
  'block truncate text-[0.84rem] text-ink-soft transition duration-200 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export function Sidebar() {
  return (
    <div className="flex flex-col gap-8 px-[clamp(1.25rem,4vw,2rem)] py-8 lg:h-svh lg:py-10">
      <div className="flex items-stretch gap-4">
        {profile.photo ? (
          <div className="relative aspect-square min-h-[5.5rem] shrink-0 self-stretch">
            <img
              src={profile.photo}
              alt={`${profile.name} 프로필 사진`}
              width={88}
              height={88}
              className="absolute inset-0 size-full rounded-2xl border border-border bg-white object-cover object-[center_18%] shadow-[0_4px_16px_var(--color-shadow)]"
            />
          </div>
        ) : null}
        <div className="flex min-w-0 flex-col justify-center">
          <a
            href="#top"
            className="font-display text-[1.15rem] font-bold tracking-[-0.02em] text-ink"
          >
            {profile.name}
          </a>
          <p className="mt-1 mb-0 text-[0.82rem] font-semibold tracking-[0.06em] text-accent uppercase">
            iOS · React Developer
          </p>
          <p className="mt-2 mb-0 text-[0.88rem] leading-relaxed text-ink-soft">
            {profile.careerLabel}
          </p>
        </div>
      </div>

      <div>
        <p className="m-0 mb-2.5 text-[0.72rem] font-semibold tracking-[0.1em] text-ink-muted uppercase">
          Stack
        </p>
        <div className="flex flex-wrap gap-1.5">
          {profile.mainStack.map((stack) => (
            <span key={stack} className="pill-accent">
              {stack}
            </span>
          ))}
        </div>
      </div>

      <nav aria-label="주요">
        <p className="m-0 mb-2.5 text-[0.72rem] font-semibold tracking-[0.1em] text-ink-muted uppercase">
          Menu
        </p>
        <ul className="m-0 grid list-none gap-0.5 p-0">
          {navItems.map((item) => (
            <li key={item.href}>
              <a className={navLink} href={item.href}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div id="contact" className="mt-auto">
        <p className="m-0 mb-2.5 text-[0.72rem] font-semibold tracking-[0.1em] text-ink-muted uppercase">
          Contact
        </p>
        <ul className="m-0 grid list-none gap-2 p-0">
          <li>
            <a className={contactLink} href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          <li>
            <a
              className={contactLink}
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </li>
          {profile.notion ? (
            <li>
              <a
                className={contactLink}
                href={profile.notion}
                target="_blank"
                rel="noreferrer"
              >
                Notion
              </a>
            </li>
          ) : null}
          <li>
            <span className="text-[0.84rem] text-ink-muted">{profile.phone}</span>
          </li>
        </ul>
      </div>

      <div className="flex items-center gap-2 lg:pb-2">
        <ThemeToggle />
        <span className="text-[0.8rem] text-ink-muted">테마</span>
      </div>
    </div>
  )
}
