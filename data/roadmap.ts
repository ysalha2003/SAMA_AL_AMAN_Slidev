// المصدر: المقترح المحسّن §10 — الجدول الزمني (4 مراحل، 15 مهمة، بوابات انتقال)
export interface RoadmapTask { id: string; number: number; task: string; owner: string; tag: 'مقترح'; source: string }
export interface RoadmapPhase { id: string; title: string; period: string; tasks: RoadmapTask[]; gate: string; tag: 'مقترح'; source: string }

export const roadmapPhases: RoadmapPhase[] = [
  {
    id: 'ROADMAP-P1', title: 'المرحلة الأولى: التأسيس', period: 'أسبوع 1–4', tag: 'مقترح', source: '§10',
    tasks: [
      { id: 'ROADMAP-T01', number: 1, task: 'مراجعة هذا المقترح مع إدارة الشركة والموافقة عليه', owner: 'مدير عام', tag: 'مقترح', source: '§10' },
      { id: 'ROADMAP-T02', number: 2, task: 'تحديد المسؤول عن كل قسم وتأكيد الأسماء', owner: 'إدارة الشركة', tag: 'مقترح', source: '§10' },
      { id: 'ROADMAP-T03', number: 3, task: 'تأسيس ERPNext وتخصيص وحدات CRM + إدارة المشاريع', owner: 'متخصص Frappe أو شريك معتمد', tag: 'مقترح', source: '§10' },
      { id: 'ROADMAP-T04', number: 4, task: 'تعيين منسق تقني داخلي للنظام (حتى لو بدوام جزئي)', owner: 'إدارة الشركة', tag: 'مقترح', source: '§10' },
    ],
    gate: 'اعتماد الهيكل والمسؤوليات، وتحديد مالك داخلي للنظام، وبدء إعداد البيئة التقنية.',
  },
  {
    id: 'ROADMAP-P2', title: 'المرحلة الثانية: البناء', period: 'أسبوع 5–8', tag: 'مقترح', source: '§10',
    tasks: [
      { id: 'ROADMAP-T05', number: 5, task: 'بناء الموقع الإلكتروني بـ Frappe Builder', owner: 'مسوّق المحتوى + متخصص Frappe', tag: 'مقترح', source: '§10' },
      { id: 'ROADMAP-T06', number: 6, task: 'تدريب فريق المبيعات على ERPNext CRM', owner: 'مدير المبيعات + متخصص Frappe', tag: 'مقترح', source: '§10' },
      { id: 'ROADMAP-T07', number: 7, task: 'إعداد قاعدة بيانات العملاء المحتملين', owner: 'فريق المبيعات + Telemarketing', tag: 'مقترح', source: '§10' },
      { id: 'ROADMAP-T08', number: 8, task: 'تحضير ملف الشركة التعريفي', owner: 'مسوّق المحتوى', tag: 'مقترح', source: '§10' },
    ],
    gate: 'جاهزية المستخدمين، واكتمال الحد الأدنى من البيانات، واختبار مسار تسجيل Lead وإعداد العرض.',
  },
  {
    id: 'ROADMAP-P3', title: 'المرحلة الثالثة: التشغيل', period: 'أسبوع 9–12', tag: 'مقترح', source: '§10',
    tasks: [
      { id: 'ROADMAP-T09', number: 9, task: 'بدء التشغيل على ERPNext: تسجيل Leads + متابعة العروض', owner: 'فريق المبيعات', tag: 'مقترح', source: '§10' },
      { id: 'ROADMAP-T10', number: 10, task: 'إطلاق حملات Telemarketing الأولى', owner: 'فريق Telemarketing', tag: 'مقترح', source: '§10' },
      { id: 'ROADMAP-T11', number: 11, task: 'بدء نشر المحتوى على LinkedIn والموقع', owner: 'مسوّق المحتوى', tag: 'مقترح', source: '§10' },
      { id: 'ROADMAP-T12', number: 12, task: 'مراجعة أولى بعد 30 يومًا وضبط', owner: 'مدير عام + مدراء الأقسام', tag: 'مقترح', source: '§10' },
    ],
    gate: 'استخدام فعلي للنظام، ووجود بيانات تشغيلية قابلة للقياس، وإغلاق الملاحظات الحرجة من أول مراجعة.',
  },
  {
    id: 'ROADMAP-P4', title: 'المرحلة الرابعة: التحسين', period: 'شهر 4–6', tag: 'مقترح', source: '§10',
    tasks: [
      { id: 'ROADMAP-T13', number: 13, task: 'تحليل النتائج وتعديل الأهداف', owner: 'مدير المبيعات', tag: 'مقترح', source: '§10' },
      { id: 'ROADMAP-T14', number: 14, task: 'توسيع قاعدة بيانات العملاء', owner: 'فريق المبيعات + Telemarketing', tag: 'مقترح', source: '§10' },
      { id: 'ROADMAP-T15', number: 15, task: 'تقييم الحاجة لتوظيف إضافي', owner: 'إدارة الشركة', tag: 'مقترح', source: '§10' },
    ],
    gate: 'نتيجة المرحلة: نموذج تشغيلي مستقر، ومؤشرات أولية موثوقة، وقرار مبني على البيانات بشأن التوسع أو التوظيف.',
  },
]

export const roadmapTasks: RoadmapTask[] = roadmapPhases.flatMap(p => p.tasks)
