import { useEffect, useState } from 'react'

export const GITHUB_URL = 'https://github.com/RMIKit/rmikit'
export const NPM_URL = 'https://www.npmjs.com/package/@rmikit/core'
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

function GitHubMark({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  )
}

/** Live star count from the public GitHub API; falls back to a plain "Star" label. */
function useStars() {
  const [stars, setStars] = useState<number | null>(null)
  useEffect(() => {
    let cancelled = false
    fetch('https://api.github.com/repos/RMIKit/rmikit')
      .then((r) => (r.ok ? r.json() : null))
      .then((repo) => {
        if (!cancelled && repo && typeof repo.stargazers_count === 'number') setStars(repo.stargazers_count)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])
  return stars
}

const pill = 'flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all no-underline'

export function HeaderLinks() {
  const stars = useStars()
  return (
    <>
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noreferrer"
        className={pill}
        style={{ backgroundColor: 'oklch(var(--md-sys-color-on-surface))', color: 'oklch(var(--md-sys-color-surface))' }}
        title="RMIKit on GitHub"
      >
        <GitHubMark />
        <span>GitHub</span>
        <span className="opacity-80">★ {stars ?? 'Star'}</span>
      </a>
      <a
        href={NPM_URL}
        target="_blank"
        rel="noreferrer"
        className={pill}
        style={{ border: '1.5px solid oklch(var(--md-sys-color-outline))', color: 'oklch(var(--md-sys-color-on-surface))' }}
        title="@rmikit/core on npm"
      >
        npm
      </a>
    </>
  )
}

export function Logo({ size = 40 }: { size?: number }) {
  return <img src={asset('favicon.svg')} width={size} height={size} alt="" aria-hidden="true" />
}

/** Trailer + calls to action, shown above the Getting Started guide. */
export function TrailerHero() {
  const [copied, setCopied] = useState(false)
  const install = 'npm install @rmikit/core'
  return (
    <section className="max-w-4xl mb-10">
      <video
        className="w-full rounded-2xl"
        style={{ boxShadow: 'var(--md-sys-elevation-level3)', aspectRatio: '16 / 9', background: '#101015' }}
        src={asset('media/rmikit-trailer.mp4')}
        poster={asset('media/rmikit-trailer-poster.jpg')}
        autoPlay
        muted
        loop
        playsInline
        controls
        preload="metadata"
        aria-label="RMIKit trailer: components, live theming and dark mode"
      />
      <div className="flex flex-wrap items-center gap-3 mt-5">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className={pill}
          style={{ backgroundColor: 'oklch(var(--md-sys-color-primary))', color: 'oklch(var(--md-sys-color-on-primary))' }}
        >
          <GitHubMark /> View on GitHub
        </a>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(install).then(() => {
              setCopied(true)
              setTimeout(() => setCopied(false), 1500)
            })
          }}
          className={`${pill} cursor-pointer border-0`}
          style={{
            fontFamily: "'JetBrains Mono', ui-monospace, monospace",
            backgroundColor: 'oklch(var(--md-sys-color-surface-container-high))',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
          title="Copy install command"
        >
          $ {install} <span className="opacity-60">{copied ? '✓ copied' : '⧉'}</span>
        </button>
      </div>
    </section>
  )
}

export function FooterLinks() {
  const link = { color: 'oklch(var(--md-sys-color-primary))' }
  return (
    <p className="text-sm mt-1">
      <a href={GITHUB_URL} target="_blank" rel="noreferrer" style={link}>GitHub</a>
      {' · '}
      <a href={NPM_URL} target="_blank" rel="noreferrer" style={link}>npm</a>
      {' · '}
      <a href={`${GITHUB_URL}/blob/main/LICENSE`} target="_blank" rel="noreferrer" style={link}>MIT License</a>
    </p>
  )
}
