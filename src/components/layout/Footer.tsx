import { profile } from '../../data/profile'

const footerLink =
  'text-ink-soft transition duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

export function Footer() {
  return (
    <footer className="border-t border-border px-[clamp(1.25rem,4vw,2.75rem)] py-5 text-[0.84rem] text-ink-muted">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="m-0">
          © {new Date().getFullYear()} {profile.name} · {profile.careerLabel}
        </p>
        <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-2 p-0">
          <li>
            <a className={footerLink} href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          <li>
            <a className={footerLink} href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          {profile.notion ? (
            <li>
              <a className={footerLink} href={profile.notion} target="_blank" rel="noreferrer">
                Notion
              </a>
            </li>
          ) : null}
          <li>
            <span>{profile.phone}</span>
          </li>
        </ul>
      </div>
    </footer>
  )
}
