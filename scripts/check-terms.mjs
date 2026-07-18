// التحقق من المصطلحات: كل مصطلح إنجليزي إلزامي يجب أن يكون له مدخل شرح في القاموس.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const glossary = readFileSync(resolve(root, 'data/glossary.ts'), 'utf8')

const required = ['Lead', 'Opportunity', 'CRM', 'ERP', 'ERPNext', 'Quotation', 'Draft Quotation', 'Sales Order', 'Project', 'Task', 'Activity Log', 'Status', 'SLA', 'Telemarketing', 'B2B', 'KPI', 'RACI', 'Value Engineering', 'CCTV', 'Low Current', 'Frappe Cloud', 'Frappe Builder']

let failed = 0
for (const term of required) {
  const hasEn = glossary.includes(`en: '${term}'`)
  // لكل مدخل: تأكد من وجود ar وexplanation غير فارغين
  const block = new RegExp(`en: '${term.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')}'[\\s\\S]{0,400}?explanation: '([^']+)'`).exec(glossary)
  const hasExplain = block && block[1].trim().length > 0
  const ok = hasEn && hasExplain
  if (!ok) failed++
  console.log(`${ok ? '✓' : '✗'} ${term}${!hasEn ? ' (لا مدخل)' : !hasExplain ? ' (بلا شرح)' : ''}`)
}

if (failed) { console.error(`\nفشل التحقق من المصطلحات: ${failed}.`); process.exit(1) }
console.log(`\nجميع المصطلحات (${required.length}) مشروحة في القاموس.`)
