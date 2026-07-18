// المصدر: المقترح المحسّن §6 — نظام إدارة المهام (6 مسارات، 4 قواعد، 4 عروض)
export interface RequestPath { id: string; type: string; firstStep: string; internalPath: string; tag: 'مقترح'; source: string }
export const requestPaths: RequestPath[] = [
  { id: 'PATH-001', type: 'طلب صيانة', firstStep: 'مندوب أو خدمة عملاء يسجّل Lead', internalPath: 'Lead ← Task (صيانة) ← فريق التنفيذ ← متابعة ← إغلاق', tag: 'مقترح', source: '§6.1' },
  { id: 'PATH-002', type: 'طلب CCTV / Camera', firstStep: 'مندوب يسجّل Lead', internalPath: 'Lead ← Opportunity ← Quotation ← عقد ← Project ← Tasks', tag: 'مقترح', source: '§6.1' },
  { id: 'PATH-003', type: 'مشروع Construction', firstStep: 'مندوب يسجّل Lead', internalPath: 'Lead ← Opportunity ← Value Engineering ← Quotation ← عقد ← Project ← Tasks', tag: 'مقترح', source: '§6.1' },
  { id: 'PATH-004', type: 'مشروع فيلا', firstStep: 'مندوب يسجّل Lead', internalPath: 'Lead ← Opportunity ← Quotation ← عقد ← Project ← Tasks', tag: 'مقترح', source: '§6.1' },
  { id: 'PATH-005', type: 'مناقصة حكومية', firstStep: 'Telemarketing يستخرج المناقصة', internalPath: 'مناقصة ← تقييم الجدية ← تحضير عرض ← مراجعة ← تقديم ← متابعة', tag: 'مقترح', source: '§6.1' },
  { id: 'PATH-006', type: 'عرض Duct System', firstStep: 'مندوب يسجّل Lead', internalPath: 'Lead ← Opportunity ← Quotation ← عقد ← Project ← Tasks', tag: 'مقترح', source: '§6.1' },
]

export interface TaskRule { id: string; text: string; tag: 'مقترح'; source: string }
export const taskRules: TaskRule[] = [
  { id: 'TASKRULE-001', text: 'لا يُكدّس العمل على شخص واحد. كل مهمة لها مسؤول واحد واضح.', tag: 'مقترح', source: '§6.2' },
  { id: 'TASKRULE-002', text: 'تاريخ تسليم محدد لكل مهمة.', tag: 'مقترح', source: '§6.2' },
  { id: 'TASKRULE-003', text: 'حالة المهمة: جديد ← قيد التنفيذ ← مكتمل ← متأخر.', tag: 'مقترح', source: '§6.2' },
  { id: 'TASKRULE-004', text: 'إذا تأخرت مهمة وتأخيرها يعطل آخرين: النظام يُبلّغ المشرف تلقائيًا.', tag: 'مقترح', source: '§6.2' },
]

export interface TaskView { id: string; view: string; details: string; tag: 'مقترح'; source: string }
export const taskViews: TaskView[] = [
  { id: 'TASKVIEW-001', view: 'لوحة المهام الشخصية', details: 'كل مندوب يرى مهامه فقط ومواعيدها', tag: 'مقترح', source: '§6.3' },
  { id: 'TASKVIEW-002', view: 'لوحة المشرف', details: 'يرى مهام الفريق كله، من أكمل، من تأخر، من يعطل الآخرين', tag: 'مقترح', source: '§6.3' },
  { id: 'TASKVIEW-003', view: 'تقرير أسبوعي', details: 'ملخص إنجاز فريق المبيعات يوم الخميس', tag: 'مقترح', source: '§6.3' },
  { id: 'TASKVIEW-004', view: 'تنبيهات التأخير', details: 'إشعار تلقائي عند تجاوز تاريخ التسليم', tag: 'مقترح', source: '§6.3' },
]

// §6.4 — الحد الأدنى لبيانات كل مهمة
export const taskMinimumFields = 'معرّف واضح، ومسؤول واحد، وتاريخ استحقاق، وحالة، وأولوية، ووصف للمخرج المطلوب، وفرصة أو مشروع مرتبط. هذا توضيح تطبيقي للقواعد الواردة أعلاه ولا يلغي أيًا منها.'
