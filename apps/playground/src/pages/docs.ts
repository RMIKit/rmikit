import gettingStarted from '../../../../documentation/getting-started.md?raw'
import components from '../../../../documentation/components.md?raw'
import theming from '../../../../documentation/theming.md?raw'

// The playground renders the same Markdown files that ship in the repo's documentation/
// folder, so the in-app docs and the GitHub docs never drift apart.
export const docs = {
  'docs-start': { file: 'getting-started.md', source: gettingStarted },
  'docs-components': { file: 'components.md', source: components },
  'docs-theming': { file: 'theming.md', source: theming }
} as const

export type DocId = keyof typeof docs

export const isDocId = (id: string): id is DocId => id in docs

export const docIdByFile = Object.fromEntries(
  Object.entries(docs).map(([id, { file }]) => [file, id as DocId])
) as Record<string, DocId>

/** GitHub-style heading slug, so links like theming.md#dark-mode keep working. */
export const slugify = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
