const PLACEHOLDER_TONES = [
  ['#18181b', '#2563eb'],
  ['#1e293b', '#3b82f6'],
  ['#134e4a', '#14b8a6'],
  ['#312e81', '#6366f1'],
  ['#422006', '#d97706'],
  ['#1e1b4b', '#818cf8'],
] as const

function toneForId(id: string) {
  let hash = 0
  for (let i = 0; i < id.length; i += 1) hash = (hash + id.charCodeAt(i) * (i + 1)) % 997
  return PLACEHOLDER_TONES[hash % PLACEHOLDER_TONES.length]
}

type ProjectMediaProps = {
  id: string
  title: string
  titleId?: string
  cover?: string
  className?: string
  priority?: boolean
  fit?: 'cover' | 'contain'
}

export function ProjectMedia({
  id,
  title,
  titleId,
  cover,
  className = '',
  priority = false,
  fit = 'cover',
}: ProjectMediaProps) {
  const [from, to] = toneForId(id)

  return (
    <div
      className={`relative overflow-hidden rounded-t-xl bg-paper-2 ${className}`}
      style={
        cover
          ? undefined
          : {
              backgroundImage: `linear-gradient(145deg, ${from} 0%, ${to} 100%)`,
            }
      }
    >
      {cover ? (
        <img
          src={cover}
          alt=""
          loading={priority ? 'eager' : 'lazy'}
          className={`absolute inset-0 size-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04] ${
            fit === 'contain' ? 'object-contain' : 'object-cover'
          }`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-end p-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04]">
          <span className="mb-2 inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[0.72rem] font-semibold tracking-[0.08em] text-white/80 uppercase backdrop-blur-sm">
            Project
          </span>
          <span
            id={titleId}
            className="max-w-[18ch] font-display text-[clamp(1.05rem,2vw,1.35rem)] font-bold leading-tight tracking-[-0.02em] text-white"
          >
            {title}
          </span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(9,9,11,0.25)_100%)]" />
    </div>
  )
}
