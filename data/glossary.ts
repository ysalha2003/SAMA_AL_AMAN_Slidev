// قاموس المصطلحات — 21 مصطلحًا (القائمة الإلزامية من البرومبت §7ج)
export interface Term { id: string; en: string; ar: string; explanation: string; example?: string }

export const glossary: Term[] = [
  { id: 'TERM-LEAD', en: 'Lead', ar: 'عميل محتمل', explanation: 'جهة أو شخص أبدى اهتمامًا أولياً ولم يُقيَّم بعد كفرصة بيع.' },
  { id: 'TERM-OPPORTUNITY', en: 'Opportunity', ar: 'فرصة بيع', explanation: 'عميل محتمل جرى تقييم جديته وأصبح فرصة تجارية تُتابع حتى الإغلاق.' },
  { id: 'TERM-CRM', en: 'CRM', ar: 'إدارة علاقات العملاء', explanation: 'نظام لتسجيل العملاء المحتملين والفرص والعروض والمتابعة.' },
  { id: 'TERM-ERP', en: 'ERP', ar: 'نظام تخطيط موارد المؤسسة', explanation: 'نظام موحّد يجمع المبيعات والمشتريات والمحاسبة والمخزون والمشاريع في مكان واحد.' },
  { id: 'TERM-ERPNEXT', en: 'ERPNext', ar: 'إي آر بي نكست', explanation: 'نظام ERP مفتوح المصدر مبني على منظومة Frappe، مقترح كنظام مركزي للشركة.' },
  { id: 'TERM-QUOTATION', en: 'Quotation', ar: 'عرض سعر', explanation: 'مستند رسمي يقدَّم للعميل بالسعر والنطاق والشروط.' },
  { id: 'TERM-DRAFT-QUOTATION', en: 'Draft Quotation', ar: 'مسودة عرض سعر', explanation: 'نسخة أولية من العرض قبل المراجعة والاعتماد.' },
  { id: 'TERM-SALES-ORDER', en: 'Sales Order', ar: 'أمر بيع', explanation: 'المستند الذي يتحول إليه العرض بعد قبول العميل وتوقيع العقد.' },
  { id: 'TERM-PROJECT', en: 'Project', ar: 'مشروع', explanation: 'سجل التنفيذ في النظام بعد توقيع العقد، وتتفرع منه المهام.' },
  { id: 'TERM-TASK', en: 'Task', ar: 'مهمة', explanation: 'وحدة عمل لها مسؤول واحد وتاريخ استحقاق وحالة.' },
  { id: 'TERM-ACTIVITY-LOG', en: 'Activity Log', ar: 'سجل نشاط', explanation: 'توثيق كل تواصل أو زيارة أو إجراء على العميل أو الفرصة داخل النظام.' },
  { id: 'TERM-STATUS', en: 'Status', ar: 'حالة', explanation: 'الموقع الحالي للعنصر في مساره: جديد، قيد التنفيذ، مكتمل، متأخر، إلخ.' },
  { id: 'TERM-SLA', en: 'SLA', ar: 'اتفاقية مستوى الخدمة', explanation: 'التزام موثّق بمدد الرد والحل بعد البيع (Service Level Agreement).' },
  { id: 'TERM-TELEMARKETING', en: 'Telemarketing', ar: 'تسويق هاتفي', explanation: 'اتصالات مخططة بقاعدة بيانات مستهدفة لتوليد عملاء محتملين وتجهيز الفرص قبل الزيارات.' },
  { id: 'TERM-B2B', en: 'B2B', ar: 'أعمال إلى أعمال', explanation: 'بيع الشركات إلى شركات ومؤسسات، لا إلى الأفراد.' },
  { id: 'TERM-KPI', en: 'KPI', ar: 'مؤشر أداء رئيسي', explanation: 'رقم قابل للقياس يُتابَع دوريًا للحكم على الأداء مقابل هدف.' },
  { id: 'TERM-RACI', en: 'RACI', ar: 'مصفوفة المسؤوليات', explanation: 'أسلوب لتحديد المسؤول والمنفّذ والمستشار والمُطلَع لكل نشاط.' },
  { id: 'TERM-VALUE-ENGINEERING', en: 'Value Engineering', ar: 'هندسة القيمة', explanation: 'مراجعة فنية لخفض التكلفة مع الحفاظ على الوظيفة، وتظهر في مسار مشاريع Construction.' },
  { id: 'TERM-CCTV', en: 'CCTV', ar: 'الدوائر التلفزيونية المغلقة', explanation: 'أنظمة كاميرات المراقبة، أحد مجالات الشركة وأحد أنواع الطلبات الستة.' },
  { id: 'TERM-LOW-CURRENT', en: 'Low Current', ar: 'التيار الخفيف', explanation: 'أنظمة الجهد المنخفض مثل الشبكات والإنذار والمراقبة، ضمن مجالات الشركة.' },
  { id: 'TERM-FRAPPE-CLOUD', en: 'Frappe Cloud', ar: 'فرابي كلاود', explanation: 'الاستضافة السحابية الرسمية لمنظومة Frappe التي يعمل عليها ERPNext.' },
  { id: 'TERM-FRAPPE-BUILDER', en: 'Frappe Builder', ar: 'فرابي بيلدر', explanation: 'أداة بناء المواقع ضمن منظومة Frappe، مقترحة لموقع الشركة.' },
]
