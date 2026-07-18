// المصدر: المقترح المحسّن §4.1 — مسار المناقصات والعروض (10 خطوات) و§4.2 و§4.3
export interface PipelineStep {
  id: string
  order: number
  title: string
  owner: string
  activity: string
  output: string
  tag: 'مقترح'
  source: string
}

export const pipelineSteps: PipelineStep[] = [
  { id: 'PIPELINE-001', order: 1, title: 'استفسار جديد', owner: 'مندوب المبيعات أو Telemarketing', activity: 'يتلقى استفسارًا أو يكتشف فرصة', output: 'Lead مسجّل في النظام ببيانات العميل ونوع المشروع', tag: 'مقترح', source: '§4.1' },
  { id: 'PIPELINE-002', order: 2, title: 'تقييم الجدية', owner: 'مشرف المبيعات + مندوب', activity: 'يُقيّم حجم المشروع ومدى توافقه مع قدرات الشركة', output: 'Lead مُرقّى إلى Opportunity أو مُغلق', tag: 'مقترح', source: '§4.1' },
  { id: 'PIPELINE-003', order: 3, title: 'زيارة ميدانية', owner: 'مندوب المبيعات', activity: 'يفهم الاحتياج ويقيس المبنى ميدانيًا', output: 'Activity Log مسجّل في النظام', tag: 'مقترح', source: '§4.1' },
  { id: 'PIPELINE-004', order: 4, title: 'تحضير العرض الفني', owner: 'مندوب + قسم هندسي', activity: 'يُحضّر العرض الفني والتقديري', output: 'Draft Quotation', tag: 'مقترح', source: '§4.1' },
  { id: 'PIPELINE-005', order: 5, title: 'مراجعة العرض', owner: 'مدير المبيعات أو مشرف', activity: 'مراجعة السعر والشروط قبل الإرسال', output: 'Quotation معتمدة', tag: 'مقترح', source: '§4.1' },
  { id: 'PIPELINE-006', order: 6, title: 'تقديم العرض', owner: 'مندوب المبيعات', activity: 'يُقدّم العرض للعميل', output: 'نسخة مقدّمة + تاريخ التقديم مسجّل', tag: 'مقترح', source: '§4.1' },
  { id: 'PIPELINE-007', order: 7, title: 'متابعة', owner: 'مندوب المبيعات', activity: 'يتواصل مع العميل (تكرار حسب حجم العقد)', output: 'تحديث Status في CRM', tag: 'مقترح', source: '§4.1' },
  { id: 'PIPELINE-008', order: 8, title: 'قبول / رفض', owner: 'الإدارة', activity: 'العميل يقبل ← توقيع العقد', output: 'Quotation ← Sales Order', tag: 'مقترح', source: '§4.1' },
  { id: 'PIPELINE-009', order: 9, title: 'تنفيذ', owner: 'فريق المشاريع', activity: 'يُسلّم المشروع ويتبع التنفيذ', output: 'Project + Tasks منشأة في النظام', tag: 'مقترح', source: '§4.1' },
  { id: 'PIPELINE-010', order: 10, title: 'ما بعد البيع', owner: 'خدمة العملاء', activity: 'متابعة رضا العميل + عقد صيانة', output: 'Service Level Agreement', tag: 'مقترح', source: '§4.1' },
]

export interface GoldenRule { id: string; text: string; tag: 'مقترح'; source: string }
export const goldenRules: GoldenRule[] = [
  { id: 'RULE-001', text: 'لا عرض أسعار بدون تسجيل Lead في النظام.', tag: 'مقترح', source: '§4.2' },
  { id: 'RULE-002', text: 'لا عقد بدون مراجعة مدير المبيعات أو مشرف.', tag: 'مقترح', source: '§4.2' },
  { id: 'RULE-003', text: 'لا تسليم بدون توثيق Project + Tasks.', tag: 'مقترح', source: '§4.2' },
  { id: 'RULE-004', text: 'كل عرض يجب أن يكون مرتبطًا بـ Opportunity واحدة فقط.', tag: 'مقترح', source: '§4.2' },
]

export interface AfterSalesActivity { id: string; step: string; owner: string; activity: string; tag: 'مقترح'; source: string }
export const afterSalesActivities: AfterSalesActivity[] = [
  { id: 'AFTER-001', step: 'متابعة الرضا', owner: 'خدمة العملاء', activity: 'اتصال خلال أسبوع من التسليم', tag: 'مقترح', source: '§4.3' },
  { id: 'AFTER-002', step: 'عرض الصيانة', owner: 'خدمة العملاء + مندوب', activity: 'تقديم عقد صيانة سنوي', tag: 'مقترح', source: '§4.3' },
  { id: 'AFTER-003', step: 'تسجيل الشكاوى', owner: 'خدمة العملاء', activity: 'تسجيل في النظام + تحديد مسؤول + متابعة حل خلال 48 ساعة', tag: 'مقترح', source: '§4.3' },
  { id: 'AFTER-004', step: 'قاعدة بيانات المعدات', owner: 'خدمة العملاء + مشتريات', activity: 'تسجيل جميع المنتجات المباعة مع بيانات الصيانة', tag: 'مقترح', source: '§4.3' },
]
