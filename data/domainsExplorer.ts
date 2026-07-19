// مصدر القائمة: data/company.ts (domains) — هذا الملف يضيف شرحًا موجزًا لكل مجال
// للعرض التفاعلي في شريحة الملخص التنفيذي فقط. لا يغيّر قائمة المجالات نفسها.
export interface DomainItem {
  id: string
  title: string
  ar: string
  summary: string
  icon: string
}

export const domainsExplorer: DomainItem[] = [
  { id: 'civil', title: 'Civil', ar: 'الأعمال المدنية', summary: 'الأعمال المدنية والإنشائية المرتبطة بالمشاريع.', icon: 'i-lucide-building-2' },
  { id: 'electromechanical', title: 'Electromechanical', ar: 'كهروميكانيكي', summary: 'الأنظمة الكهربائية والميكانيكية المدمجة داخل المشروع.', icon: 'i-lucide-zap' },
  { id: 'low-current', title: 'Low Current', ar: 'التيار الخفيف', summary: 'أنظمة الجهد المنخفض مثل الشبكات والإنذار والمراقبة.', icon: 'i-lucide-radio' },
  { id: 'security', title: 'Security Systems', ar: 'أنظمة الأمن', summary: 'أنظمة الحماية والتحكم في الدخول ومكافحة السرقة.', icon: 'i-lucide-shield' },
  { id: 'fire-safety', title: 'Fire and Safety Systems', ar: 'السلامة والحريق', summary: 'أنظمة الإنذار والإطفاء والسلامة من الحريق.', icon: 'i-lucide-flame' },
  { id: 'it', title: 'IT Solutions', ar: 'حلول تقنية المعلومات', summary: 'حلول الشبكات والبنية التحتية الرقمية.', icon: 'i-lucide-server' },
  { id: 'camera', title: 'Camera Systems', ar: 'أنظمة الكاميرات', summary: 'أنظمة الكاميرات والمراقبة البصرية للمواقع.', icon: 'i-lucide-camera' },
  { id: 'cctv', title: 'CCTV', ar: 'الدوائر التلفزيونية المغلقة', summary: 'أنظمة كاميرات المراقبة.', icon: 'i-lucide-video' },
]
