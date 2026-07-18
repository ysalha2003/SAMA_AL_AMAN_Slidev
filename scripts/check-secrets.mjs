// فحص الأسرار: يمنع تسرّب مفاتيح أو Tokens إلى المستودع.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve, join } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const skip = new Set(['node_modules', '.git', 'dist', '.slidev', 'source-documents'])
const patterns = [
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\bsk-[A-Za-z0-9]{20,}/,
  /\bghp_[A-Za-z0-9]{20,}/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bAIza[0-9A-Za-z_-]{30,}/,
  /(?:password|passwd|secret|api[_-]?key|token)\s*[:=]\s*['"][^'"\s]{8,}['"]/i,
]

let hits = 0
function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) walk(p)
    else if (/\.(ts|js|mjs|vue|md|css|json|ya?ml|env)$/.test(name)) {
      const txt = readFileSync(p, 'utf8')
      for (const re of patterns) {
        if (re.test(txt)) { hits++; console.log(`✗ نمط سر محتمل في ${p.replace(root, '.')}: ${re}`) }
      }
    }
  }
}
walk(root)

if (hits) { console.error(`\nفشل فحص الأسرار: ${hits} تطابق.`); process.exit(1) }
console.log('✓ لا أسرار أو مفاتيح مكشوفة.')
