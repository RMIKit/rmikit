// Runs before `pnpm pack` / `pnpm publish` in each package (cwd = package dir).
// Copies the root LICENSE in and refuses to pack if required build outputs are missing.
import { copyFileSync, existsSync } from 'node:fs'

const required = process.argv.slice(2)
const missing = required.filter((file) => !existsSync(file))
if (missing.length) {
  console.error(`prepack: missing build output(s): ${missing.join(', ')}. Run \`pnpm build\` first.`)
  process.exit(1)
}
copyFileSync('../../LICENSE', 'LICENSE')
