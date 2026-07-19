// المصدر: المقترح المحسّن §5 — هيكل فريق المبيعات والتسويق (جدة 7 صفوف، الرياض 5 صفوف)
export interface StaffRow {
  id: string
  role: string
  count: string
  note: string
  tag: 'مقترح' | 'يحتاج تأكيدًا'
  source: string
}

export const jeddahStaffing: StaffRow[] = [
  { id: 'STAFF-JED-001', role: 'مدير مبيعات وتسويق', count: '1', note: 'يغطي الفرعَين استشاريًا، يقيّم العروض قبل الإرسال', tag: 'مقترح', source: '§5' },
  { id: 'STAFF-JED-002', role: 'مشرف مبيعات', count: '1', note: 'مسؤول عن المندوبين في جدة', tag: 'مقترح', source: '§5' },
  { id: 'STAFF-JED-003', role: 'مندوب مبيعات', count: '2', note: 'تصنيف: 1 لأنظمة السلامة/HW، 1 لأنظمة IT/Camera (المقصود بـ HW يحتاج تأكيدًا)', tag: 'يحتاج تأكيدًا', source: '§5' },
  { id: 'STAFF-JED-004', role: 'منسق مبيعات', count: '1', note: 'ربط المبيعات بالهندسي والمشتريات', tag: 'مقترح', source: '§5' },
  { id: 'STAFF-JED-005', role: 'مسوّق محتوى', count: '1', note: 'محتوى رقمي + موقع + LinkedIn', tag: 'مقترح', source: '§5' },
  { id: 'STAFF-JED-006', role: 'مندوبة سعودية', count: '1', note: 'الوصول للمستويات العليا', tag: 'مقترح', source: '§5' },
  { id: 'STAFF-JED-007', role: 'Telemarketing', count: '1–2', note: 'توليد Leads وتجهيز فرص', tag: 'مقترح', source: '§5' },
]
export const jeddahTotal = '8–9'

export const riyadhStaffing: StaffRow[] = [
  { id: 'STAFF-RUH-001', role: 'مشرف مبيعات', count: '1', note: 'يُبلّغ لمدير المبيعات', tag: 'مقترح', source: '§5' },
  { id: 'STAFF-RUH-002', role: 'مندوب مبيعات', count: '2', note: 'تصنيف حسب مجالات الشركة', tag: 'مقترح', source: '§5' },
  { id: 'STAFF-RUH-003', role: 'منسق مبيعات', count: '1', note: 'دعم إداري وتنسيق', tag: 'مقترح', source: '§5' },
  { id: 'STAFF-RUH-004', role: 'مندوبة سعودية', count: '1', note: 'الوصول للمستويات العليا', tag: 'مقترح', source: '§5' },
  { id: 'STAFF-RUH-005', role: 'Telemarketing', count: '1', note: 'توليد Leads', tag: 'مقترح', source: '§5' },
]
export const riyadhTotal = '6'
export const combinedTotal = '14–15'

export const staffingNotes = [
  'تصنيف المندوبين: يُحدد حسب مجالات الشركة (Security Systems, Fire Safety, IT Solutions, Camera/CCTV, Electromechanical). كل مندوب يتخصص في مجال أو مجالين ويعرف بالضبط ما الذي يقدمه ولمن يقدمه.',
  'التدريب: دورة تأهيلية لمدة أسبوع لكل مندوب جديد تشمل: معرفة المنتجات، معرفة العميل المستهدف، آليات CRM، وقواعد العروض.',
  'الزيارات: لا تُقبل زيارة بدون Leads مجهز مسبقًا من Telemarketing أو من قاعدة البيانات. المندوب لا يخرج للبحث بصورة عشوائية.',
]
