// المصدر: المقترح المحسّن §7 — التسويق (6 قنوات، 5 أنواع محتوى، 4 أدوات)
export interface MarketingChannel { id: string; channel: string; goal: string; activity: string; tag: 'مقترح'; source: string }
export const marketingChannels: MarketingChannel[] = [
  { id: 'CHANNEL-001', channel: 'LinkedIn', goal: 'B2B، المناقصات، البنية التحتية', activity: 'مشاركة مشاريع مكتملة، مقالات فنية، بوستات للمنتجات والخدمات', tag: 'مقترح', source: '§7.1' },
  { id: 'CHANNEL-002', channel: 'الموقع الإلكتروني', goal: 'الظهور والثقة', activity: 'معلومات الشركة + معرض الأعمال + طلب عرض سعر', tag: 'مقترح', source: '§7.1' },
  { id: 'CHANNEL-003', channel: 'Telemarketing', goal: 'استقطاب عملاء جدد', activity: 'اتصالات مخططة لقاعدة بيانات مستهدفة', tag: 'مقترح', source: '§7.1' },
  { id: 'CHANNEL-004', channel: 'منصات المناقصات الحكومية', goal: 'استخراج المناقصات', activity: 'متابعة يومية للمنصات الحكومية', tag: 'مقترح', source: '§7.1' },
  { id: 'CHANNEL-005', channel: 'ملف تعريفي عن الشركة', goal: 'بناء الثقة', activity: 'ملف PDF احترافي يُحدّث كل 3 أشهر', tag: 'مقترح', source: '§7.1' },
  { id: 'CHANNEL-006', channel: 'معرض Build (سنوي)', goal: 'التواجد في السوق', activity: 'جناح الشركة + توزيع بروشورات', tag: 'مقترح', source: '§7.1' },
]

export interface ContentType { id: string; text: string; tag: 'مقترح'; source: string }
export const contentTypes: ContentType[] = [
  { id: 'CONTENT-001', text: 'بوستات لبعض المنتجات والخدمات المميزة.', tag: 'مقترح', source: '§7.2' },
  { id: 'CONTENT-002', text: 'صور ومقاطع فيديو من المشاريع الجارية والمكتملة.', tag: 'مقترح', source: '§7.2' },
  { id: 'CONTENT-003', text: 'شهادات عملاء سابقين وشهادات تراخيص واعتماد الشركة.', tag: 'مقترح', source: '§7.2' },
  { id: 'CONTENT-004', text: 'مقالات عن أنظمة السلامة والحريق.', tag: 'مقترح', source: '§7.2' },
  { id: 'CONTENT-005', text: 'نصائح للصيانة الدورية.', tag: 'مقترح', source: '§7.2' },
]

export interface MarketingTool { id: string; tool: string; purpose: string; monthlyCost: string; tag: 'تقدير أولي'; source: string }
export const marketingTools: MarketingTool[] = [
  { id: 'TOOL-001', tool: 'ERPNext (Frappe Cloud)', purpose: 'نظام مركزي: CRM + مهام + محاسبة + مخزون + HR + مشاريع', monthlyCost: '~50 دولارًا/شهر', tag: 'تقدير أولي', source: '§7.3' },
  { id: 'TOOL-002', tool: 'Frappe Builder', purpose: 'الموقع الإلكتروني (landing page + portfolio + SEO)', monthlyCost: 'مدمج مع Frappe Cloud', tag: 'تقدير أولي', source: '§7.3' },
  { id: 'TOOL-003', tool: 'Canva Pro', purpose: 'تصميم المحتوى والبوستات', monthlyCost: '~45 ريالًا/شهر', tag: 'تقدير أولي', source: '§7.3' },
  { id: 'TOOL-004', tool: 'أداة تصميم فيديو', purpose: 'مقاطع فيديو قصيرة للمنشورات', monthlyCost: 'مجاني أو اشتراك بسيط', tag: 'تقدير أولي', source: '§7.3' },
]

export const marketingFinancialNote = 'أسعار الأدوات الواردة في هذه المسودة تقديرية، ويجب التحقق منها عند الشراء أو التعاقد لأنها قد تتغير حسب الخطة وعدد المستخدمين والمورد.'
export const oneSystemNote = 'النظام الواحد (Frappe Ecosystem) يغطي CRM + إدارة المشاريع + المحاسبة + الموقع الإلكتروني.'
