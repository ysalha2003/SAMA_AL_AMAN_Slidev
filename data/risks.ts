// المصدر: المقترح المحسّن §11 — المخاطر (5) و§11.1 منهج المتابعة و§12 بنود التأكيد (7)
export interface Risk { id: string; risk: string; probability: string; impact: string; mitigation: string; tag: 'مقترح'; source: string }

export const risks: Risk[] = [
  { id: 'RISK-001', risk: 'مقاومة الموظفين للنظام الجديد', probability: 'متوسط', impact: 'عالي', mitigation: 'تدريب تدريجي + إظهار الفوائد المباشرة + متابعة شخصية', tag: 'مقترح', source: '§11' },
  { id: 'RISK-002', risk: 'تأخر التنفيذ', probability: 'متوسط', impact: 'متوسط', mitigation: 'جدول زمني واقعي + مسؤول تنفيذ مخصص', tag: 'مقترح', source: '§11' },
  { id: 'RISK-003', risk: 'ضعف جودة البيانات في النظام', probability: 'عالي', impact: 'عالي', mitigation: 'قواعد واضحة لإدخال البيانات + مراجعة أسبوعية', tag: 'مقترح', source: '§11' },
  { id: 'RISK-004', risk: 'عدم التزام المندوبين بتسجيل Leads', probability: 'عالي', impact: 'عالي', mitigation: 'جعل التسجيل شرطًا أساسيًا للحصول على عمولة', tag: 'مقترح', source: '§11' },
  { id: 'RISK-005', risk: 'تكلفة ERPNext غير متوقعة', probability: 'منخفض', impact: 'متوسط', mitigation: 'البدء بالاستضافة السحابية (50 دولارًا/شهر) قبل التوسع', tag: 'مقترح', source: '§11' },
]

export const riskFollowUp = [
  'يحدد مالك لكل خطر عند اعتماد الخطة.',
  'تراجع المخاطر أسبوعيًا خلال أول 12 أسبوعًا.',
  'تحول المخاطر ذات الاحتمال العالي والتأثير العالي إلى إجراءات تنفيذية بمواعيد ومسؤولين.',
  'تبقى الأسعار والتكاليف تقديرية إلى أن تعتمد عروض الموردين.',
]

export interface ConfirmationItem { id: string; number: number; item: string; status: 'مطلوب تأكيد'; tag: 'يحتاج تأكيدًا'; source: string }
export const confirmationItems: ConfirmationItem[] = [
  { id: 'CONFIRM-001', number: 1, item: 'أسماء الموظفين الحاليين وأدوارهم الفعلية', status: 'مطلوب تأكيد', tag: 'يحتاج تأكيدًا', source: '§12' },
  { id: 'CONFIRM-002', number: 2, item: 'العدد النهائي لكل نوع من المندوبين', status: 'مطلوب تأكيد', tag: 'يحتاج تأكيدًا', source: '§12' },
  { id: 'CONFIRM-003', number: 3, item: 'الميزانية الشهرية المتاحة للتقنية والتسويق', status: 'مطلوب تأكيد', tag: 'يحتاج تأكيدًا', source: '§12' },
  { id: 'CONFIRM-004', number: 4, item: 'أسماء منصات المناقصات المستخدمة حاليًا', status: 'مطلوب تأكيد', tag: 'يحتاج تأكيدًا', source: '§12' },
  { id: 'CONFIRM-005', number: 5, item: 'الإجراءات الحالية لخدمة ما بعد البيع', status: 'مطلوب تأكيد', tag: 'يحتاج تأكيدًا', source: '§12' },
  { id: 'CONFIRM-006', number: 6, item: 'الرقم الفعلي للدخل الشهري', status: 'مطلوب تأكيد', tag: 'يحتاج تأكيدًا', source: '§12' },
  { id: 'CONFIRM-007', number: 7, item: 'النظام التقني الحالي المستخدم (إن وُجد)', status: 'مطلوب تأكيد', tag: 'يحتاج تأكيدًا', source: '§12' },
]

export const editorialClarifications = [
  'المقصود باختصار HW في توزيع تخصصات مندوبَي جدة.',
  'متوسط الزمن الحالي لإعداد عرض السعر وتقديمه.',
  'الجهات المخولة بالموافقة على الأسعار والخصومات.',
  'مستوى توافر بيانات العملاء والمشاريع الحالية.',
]
// ملاحظة من المصدر: هذه الملاحظات إضافية ولا تغيّر العدد الرسمي للبنود السبعة أعلاه.
