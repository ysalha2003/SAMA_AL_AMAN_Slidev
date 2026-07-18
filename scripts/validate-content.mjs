// التحقق الآلي من المحتوى — يفشل برمز خروج غير صفري إذا اختلّ أي عدد أو تكررت المعرفات.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

// عدّاد بسيط: يعدّ الكائنات ذات id في كل ملف بيانات دون الحاجة إلى تحويل TS.
function countIds(file) {
  const txt = readFileSync(resolve(root, 'data', file), 'utf8')
  const ids = [...txt.matchAll(/^\s*(?:{\s*)?id:\s*['"]([^'"]+)['"]/gm)].map(m => m[1])
  return ids
}
function arrayLen(file, exportName) {
  const txt = readFileSync(resolve(root, 'data', file), 'utf8')
  const re = new RegExp(`export const ${exportName}[^=]*=\\s*\\[([\\s\\S]*?)\\n\\]`, 'm')
  const m = txt.match(re)
  if (!m) return -1
  return (m[1].match(/\bid:\s*['"]/g) || []).length
}

const expected = {
  currentProblems: 7,
  roleGroups: 7,
  pipelineSteps: 10,
  goldenRules: 4,
  afterSalesActivities: 4,
  jeddahStaffingRows: 7,
  riyadhStaffingRows: 5,
  requestPaths: 6,
  taskRules: 4,
  taskViews: 4,
  marketingChannels: 6,
  marketingContentTypes: 5,
  marketingTools: 4,
  salesKpis: 5,
  marketingKpis: 4,
  telemarketingKpis: 3,
  customerServiceKpis: 4,
  budgetLines: 5,
  roadmapPhases: 4,
  roadmapTasks: 15,
  risks: 5,
  confirmationItems: 7,
}

const actual = {
  currentProblems: arrayLen('problems.ts', 'problems'),
  roleGroups: arrayLen('roles.ts', 'roles'),
  pipelineSteps: arrayLen('pipeline.ts', 'pipelineSteps'),
  goldenRules: arrayLen('pipeline.ts', 'goldenRules'),
  afterSalesActivities: arrayLen('pipeline.ts', 'afterSalesActivities'),
  jeddahStaffingRows: arrayLen('staffing.ts', 'jeddahStaffing'),
  riyadhStaffingRows: arrayLen('staffing.ts', 'riyadhStaffing'),
  requestPaths: arrayLen('taskManagement.ts', 'requestPaths'),
  taskRules: arrayLen('taskManagement.ts', 'taskRules'),
  taskViews: arrayLen('taskManagement.ts', 'taskViews'),
  marketingChannels: arrayLen('marketing.ts', 'marketingChannels'),
  marketingContentTypes: arrayLen('marketing.ts', 'contentTypes'),
  marketingTools: arrayLen('marketing.ts', 'marketingTools'),
  salesKpis: arrayLen('kpis.ts', 'salesKpis'),
  marketingKpis: arrayLen('kpis.ts', 'marketingKpis'),
  telemarketingKpis: arrayLen('kpis.ts', 'telemarketingKpis'),
  customerServiceKpis: arrayLen('kpis.ts', 'customerServiceKpis'),
  budgetLines: arrayLen('budget.ts', 'budgetLines'),
  roadmapPhases: [...readFileSync(resolve(root, 'data/roadmap.ts'), 'utf8').matchAll(/id:\s*['"]ROADMAP-P\d+['"]/g)].length,
  roadmapTasks: [...readFileSync(resolve(root, 'data/roadmap.ts'), 'utf8').matchAll(/id:\s*['"]ROADMAP-T\d+['"]/g)].length,
  risks: arrayLen('risks.ts', 'risks'),
  confirmationItems: arrayLen('risks.ts', 'confirmationItems'),
}

let failed = 0
for (const [k, want] of Object.entries(expected)) {
  const got = actual[k]
  const ok = got === want
  if (!ok) failed++
  console.log(`${ok ? '✓' : '✗'} ${k}: expected ${want}, got ${got}`)
}

// تفرّد المعرفات عبر كل ملفات البيانات
const files = ['problems.ts', 'roles.ts', 'pipeline.ts', 'staffing.ts', 'taskManagement.ts', 'marketing.ts', 'kpis.ts', 'budget.ts', 'roadmap.ts', 'risks.ts', 'glossary.ts']
const all = files.flatMap(countIds)
const dupes = all.filter((id, i) => all.indexOf(id) !== i)
if (dupes.length) { failed++; console.log('✗ معرفات مكررة:', [...new Set(dupes)].join(', ')) }
else console.log(`✓ لا معرفات مكررة (${all.length} معرفًا)`)

// القاموس: 21 مصطلحًا إلزاميًا موجودة
const glossaryTxt = readFileSync(resolve(root, 'data/glossary.ts'), 'utf8')
const required = ['Lead', 'Opportunity', 'CRM', 'ERP', 'ERPNext', 'Quotation', 'Draft Quotation', 'Sales Order', 'Project', 'Task', 'Activity Log', 'Status', 'SLA', 'Telemarketing', 'B2B', 'KPI', 'RACI', 'Value Engineering', 'CCTV', 'Low Current', 'Frappe Cloud', 'Frappe Builder']
const missing = required.filter(t => !glossaryTxt.includes(`en: '${t}'`))
if (missing.length) { failed++; console.log('✗ مصطلحات ناقصة في القاموس:', missing.join(', ')) }
else console.log(`✓ جميع المصطلحات الإلزامية (${required.length}) موجودة`)

// حقول أساسية غير فارغة (title/text/metric/item/role/risk حسب الملف)
const emptyTitle = /(?:title|text|metric|item|role|risk|step|type|channel|tool):\s*['"]\s*['"]/.test(files.map(f => readFileSync(resolve(root, 'data', f), 'utf8')).join('\n'))
if (emptyTitle) { failed++; console.log('✗ يوجد حقل أساسي فارغ') }
else console.log('✓ لا حقول أساسية فارغة')

// حدود من البرومبت
const staffTxt = readFileSync(resolve(root, 'data/staffing.ts'), 'utf8')
const checks = [
  [staffTxt.includes("jeddahTotal = '8–9'"), 'جدة 8–9'],
  [staffTxt.includes("riyadhTotal = '6'"), 'الرياض 6'],
  [staffTxt.includes("combinedTotal = '14–15'"), 'الإجمالي 14–15'],
  [readFileSync(resolve(root, 'data/budget.ts'), 'utf8').includes('7,000 – 10,000 ريال'), 'الميزانية الشهرية 7,000–10,000'],
]
for (const [ok, label] of checks) { if (!ok) { failed++; console.log(`✗ ${label}`) } else console.log(`✓ ${label}`) }

if (failed) { console.error(`\nفشل التحقق: ${failed} اختبار.`); process.exit(1) }
console.log('\nنجح التحقق من المحتوى بالكامل.')
