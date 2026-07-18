// المصدر: المقترح المحسّن §1 — تحليل الوضع الراهن (7 مشاكل)
export type Tag = 'وضع حالي' | 'مقترح' | 'هدف مستهدف' | 'تقدير أولي' | 'يحتاج تأكيدًا' | 'قرار مطلوب'

export interface Problem {
  id: string
  title: string
  impact: string
  tag: Tag
  source: string
}

export const problems: Problem[] = [
  { id: 'PROBLEM-001', title: 'لا يوجد هيكل تنظيمي واضح لإدارة المبيعات', impact: 'تداخل الصلاحيات وغياب المسؤولية', tag: 'وضع حالي', source: '§1' },
  { id: 'PROBLEM-002', title: 'المندوبون يعملون بصورة عشوائية بدون Leads مجهزة', impact: 'هدر الوقت وضياع الفرص', tag: 'وضع حالي', source: '§1' },
  { id: 'PROBLEM-003', title: 'اعتماد على شخص أو شخصين في جلب المشاريع', impact: 'تكدس العمل على فرد وخمول الآخرين', tag: 'وضع حالي', source: '§1' },
  { id: 'PROBLEM-004', title: 'بطء مسار المناقصات (التقييم ← المشتريات ← التسعير ← التقديم)', impact: 'ضياع الفرص', tag: 'وضع حالي', source: '§1' },
  { id: 'PROBLEM-005', title: 'لا يوجد نظام Telemarketing لتوليد Leads', impact: 'عدم استقرار تدفق الفرص الجديدة', tag: 'وضع حالي', source: '§1' },
  { id: 'PROBLEM-006', title: 'لا يوجد نظام مهام يوضح من أكمل ومن تأخر', impact: 'غياب المساءلة وإعاقة الفريق', tag: 'وضع حالي', source: '§1' },
  { id: 'PROBLEM-007', title: 'ضعف تأهيل فريق المبيعات', impact: 'جودة تواصل منخفضة مع العملاء', tag: 'وضع حالي', source: '§1' },
]
