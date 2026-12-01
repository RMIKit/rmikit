import { useEffect, useMemo, useRef } from 'react'
import { marked } from 'marked'
import { codeToHtml } from 'shiki'
import { docs, docIdByFile, slugify, type DocId } from './docs'

interface DocsPageProps {
  doc: DocId
  anchor?: string
  onNavigate: (doc: DocId, anchor?: string) => void
}

export function DocsPage({ doc, anchor, onNavigate }: DocsPageProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  // Source is our own repo Markdown (trusted), rendered at runtime.
  const html = useMemo(() => marked.parse(docs[doc].source, { async: false }), [doc])

  // Give headings ids, open external links in a new tab, then scroll to the anchor.
  useEffect(() => {
    const root = containerRef.current
    if (!root) return
    root.querySelectorAll('h1, h2, h3').forEach((h) => (h.id = slugify(h.textContent ?? '')))
    root.querySelectorAll<HTMLAnchorElement>('a[href^="http"]').forEach((a) => {
      a.target = '_blank'
      a.rel = 'noreferrer'
    })
    const target = anchor ? root.querySelector(`#${CSS.escape(anchor)}`) : null
    if (target) target.scrollIntoView({ block: 'start' })
    else window.scrollTo({ top: 0 })
  }, [html, anchor])

  // Syntax-highlight fenced code blocks with Shiki. Both light and dark token colors are
  // emitted as CSS variables; index.css picks one based on <html data-theme>.
  useEffect(() => {
    const root = containerRef.current
    if (!root) return
    let cancelled = false
    const blocks = [...root.querySelectorAll<HTMLElement>('pre > code')]
    for (const code of blocks) {
      const lang = code.className.match(/language-([\w-]+)/)?.[1] ?? 'text'
      codeToHtml(code.textContent ?? '', {
        lang,
        themes: { light: 'github-light', dark: 'github-dark' },
        defaultColor: false
      })
        .then((highlighted) => {
          if (!cancelled && code.parentElement?.isConnected) code.parentElement.outerHTML = highlighted
        })
        .catch(() => {
          /* unknown language: keep the plain block */
        })
    }
    return () => {
      cancelled = true
    }
  }, [html])

  // Links between docs (e.g. "theming.md#dark-mode") navigate inside the playground.
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const link = (e.target as HTMLElement).closest('a')
    const href = link?.getAttribute('href')
    if (!href || href.startsWith('http')) return
    const [file, hash] = href.split('#')
    const target = file ? docIdByFile[file.replace(/^.*\//, '')] : doc
    if (!target) return
    e.preventDefault()
    onNavigate(target, hash)
  }

  return (
    <article
      ref={containerRef}
      className="docs max-w-4xl"
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
