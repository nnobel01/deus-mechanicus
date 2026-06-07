import { pick } from '../lib/text.js'

export const PLACEHOLDERS = [
  'Speak your query, Magos…',
  'Try "explain this codebase"',
  'Try "write a test for…"',
  'Try "refactor the sacred module"',
  'Try "/help" for litanies of use',
  'Try "purge the lint heresies"',
  'Try "how does the cogitator load its config?"'
]

export const PLACEHOLDER = pick(PLACEHOLDERS)
