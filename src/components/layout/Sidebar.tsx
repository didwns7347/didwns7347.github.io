import { profile } from '../../data/profile'
import { ThemeToggle } from '../ui/ThemeToggle'

const navItems = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
] as const

const navLink =
  'block rounded-md px-2.5 py-1.5 text-[0.88rem] font-medium text-ink-soft transition duration-200 hover:bg-paper-2 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const navLinkCollapsed =
  'inline-flex size-10 cursor-pointer items-center justify-center rounded-lg text-[0.82rem] font-semibold text-ink-soft transition duration-200 hover:bg-paper-2 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

const contactLink =
  'block truncate text-[0.84rem] text-ink-soft transition duration-200 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

type SidebarProps = {
  collapsed: boolean
  onToggle: () => void
}

function CollapseIcon({ collapsed }: { collapsed: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition duration-300 ${collapsed ? 'rotate-180' : ''}`}
    >
      <path d="M15 18l-6-6 6-6" />
    </svg>
  )
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <div
      className={`flex flex-col gap-8 py-8 transition-[padding,gap] duration-300 lg:h-svh lg:py-10 ${
        collapsed
          ? 'items-center px-3 lg:gap-5 lg:px-2'
          : 'px-[clamp(1.25rem,4vw,2rem)]'
      }`}
    >
      <div className="relative w-full">
        <button
          type="button"
          onClick={onToggle}
          className="absolute top-0 right-0 z-10 inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-ink-soft transition duration-200 hover:border-border-strong hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:-right-3 lg:rounded-full lg:shadow-[0_4px_16px_var(--color-shadow)]"
          aria-label={collapsed ? '사이드바 펼치기' : '사이드바 접기'}
          aria-expanded={!collapsed}
        >
          <CollapseIcon collapsed={collapsed} />
        </button>

        <div
          className={`flex ${collapsed ? 'flex-col items-center gap-3 pt-12' : 'items-stretch gap-4 pr-11'}`}
        >
          {profile.photo ? (
            <div
              className={`relative aspect-square shrink-0 transition-[width,min-height] duration-300 ${
                collapsed ? 'size-11 min-h-0' : 'min-h-[5.5rem] self-stretch'
              }`}
            >
              <img
                src={profile.photo}
                alt={`${profile.name} 프로필 사진`}
                width={88}
                height={88}
                className="absolute inset-0 size-full rounded-2xl border border-border bg-white object-cover object-[center_18%] shadow-[0_4px_16px_var(--color-shadow)]"
              />
            </div>
          ) : null}

          {!collapsed ? (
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
          ) : null}
        </div>
      </div>

      {!collapsed ? (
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
      ) : null}

      <nav aria-label="주요" className={collapsed ? 'w-full' : undefined}>
        {!collapsed ? (
          <p className="m-0 mb-2.5 text-[0.72rem] font-semibold tracking-[0.1em] text-ink-muted uppercase">
            Menu
          </p>
        ) : null}
        <ul
          className={`m-0 grid list-none p-0 ${
            collapsed ? 'justify-items-center gap-1' : 'gap-0.5'
          }`}
        >
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                className={collapsed ? navLinkCollapsed : navLink}
                href={item.href}
                title={collapsed ? item.label : undefined}
              >
                {collapsed ? item.label.charAt(0) : item.label}
                {collapsed ? <span className="sr-only">{item.label}</span> : null}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {!collapsed ? (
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
      ) : (
        <div className="mt-auto grid justify-items-center gap-2">
          <a
            className={navLinkCollapsed}
            href={`mailto:${profile.email}`}
            title={profile.email}
          >
            @
            <span className="sr-only">이메일</span>
          </a>
          <a
            className={navLinkCollapsed}
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            title="GitHub"
          >
            G
            <span className="sr-only">GitHub</span>
          </a>
        </div>
      )}

      <div
        className={`flex items-center gap-2 ${collapsed ? 'justify-center lg:pb-2' : 'lg:pb-2'}`}
      >
        <ThemeToggle />
        {!collapsed ? <span className="text-[0.8rem] text-ink-muted">테마</span> : null}
      </div>
    </div>
  )
}
