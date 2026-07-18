// المصدر: المقترح المحسّن §9 — ميزانية التسويق أول 6 أشهر (5 بنود)
export interface BudgetLine { id: string; item: string; monthly: string; note: string; tag: 'تقدير أولي'; source: string }

export const budgetLines: BudgetLine[] = [
  { id: 'BUDGET-001', item: 'LinkedIn (منشورات مدعومة)', monthly: '1,500 – 2,000 ريال', note: 'استهداف مهندسين ومديري مشاريع', tag: 'تقدير أولي', source: '§9' },
  { id: 'BUDGET-002', item: 'الموقع الإلكتروني (Frappe Cloud)', monthly: '150 – 200 ريال', note: 'استضافة سحابية', tag: 'تقدير أولي', source: '§9' },
  { id: 'BUDGET-003', item: 'Telemarketing (قاعدة بيانات + اتصالات)', monthly: '3,000 – 5,000 ريال', note: 'تأجير قاعدة بيانات + موظف جزئي', tag: 'تقدير أولي', source: '§9' },
  { id: 'BUDGET-004', item: 'ملف تعريفي عن الشركة', monthly: '~650 ريالًا (مرة كل 3 أشهر)', note: 'تصميم احترافي + 50 نسخة', tag: 'تقدير أولي', source: '§9' },
  { id: 'BUDGET-005', item: 'Canva Pro', monthly: '45 ريالًا/شهر', note: 'للتصاميم اليومية', tag: 'تقدير أولي', source: '§9' },
]

export const budgetMonthlyTotal = '~7,000 – 10,000 ريال'
export const budgetApprovalNote = 'إجمالي 7,000–10,000 ريال شهريًا هو التقدير المستهدف الوارد في المسودة الأصلية. يجب إجراء تسوية تفصيلية بين الإجمالي وبنود التكلفة قبل اعتماد الميزانية النهائية، من دون تغيير قيمة المقترح في هذه المرحلة.'
