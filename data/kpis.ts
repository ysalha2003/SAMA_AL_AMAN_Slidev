// المصدر: المقترح المحسّن §8 — مؤشرات الأداء (5+4+3+4) و§8.5 قواعد القياس
export interface Kpi { id: string; metric: string; target: string; tag: 'هدف مستهدف'; source: string }

export const salesKpis: Kpi[] = [
  { id: 'KPI-SALES-001', metric: 'عدد الزيارات المنفذة', target: '20–30 (للفريق كله) شهريًا', tag: 'هدف مستهدف', source: '§8.1' },
  { id: 'KPI-SALES-002', metric: 'عدد العروض المقدمة', target: '10–15 شهريًا', tag: 'هدف مستهدف', source: '§8.1' },
  { id: 'KPI-SALES-003', metric: 'نسبة التحويل (عرض ← عقد)', target: '25–35%', tag: 'هدف مستهدف', source: '§8.1' },
  { id: 'KPI-SALES-004', metric: 'متوسط مدة إغلاق الصفقة', target: '30–60 يومًا', tag: 'هدف مستهدف', source: '§8.1' },
  { id: 'KPI-SALES-005', metric: 'رضا العملاء (بعد التسليم)', target: '85%+', tag: 'هدف مستهدف', source: '§8.1' },
]

export const marketingKpis: Kpi[] = [
  { id: 'KPI-MKT-001', metric: 'زيارات الموقع', target: '500+ شهريًا', tag: 'هدف مستهدف', source: '§8.2' },
  { id: 'KPI-MKT-002', metric: 'متابعون على LinkedIn', target: 'نمو 10% شهريًا', tag: 'هدف مستهدف', source: '§8.2' },
  { id: 'KPI-MKT-003', metric: 'استفسارات من المحتوى', target: '5–10 شهريًا', tag: 'هدف مستهدف', source: '§8.2' },
  { id: 'KPI-MKT-004', metric: 'المناقصات المستخرجة من المنصات', target: '10+ شهريًا', tag: 'هدف مستهدف', source: '§8.2' },
]

export const telemarketingKpis: Kpi[] = [
  { id: 'KPI-TEL-001', metric: 'عدد الاتصالات', target: '100–150 شهريًا', tag: 'هدف مستهدف', source: '§8.3' },
  { id: 'KPI-TEL-002', metric: 'عدد Leads المولّدة', target: '20–30 شهريًا', tag: 'هدف مستهدف', source: '§8.3' },
  { id: 'KPI-TEL-003', metric: 'عدد Leads المحولة لـ Opportunity', target: '10–15 شهريًا', tag: 'هدف مستهدف', source: '§8.3' },
]

export const customerServiceKpis: Kpi[] = [
  { id: 'KPI-CS-001', metric: 'مدة الرد على الاستفسارات', target: '24 ساعة كحد أقصى', tag: 'هدف مستهدف', source: '§8.4' },
  { id: 'KPI-CS-002', metric: 'مدة حل الشكاوى البسيطة', target: '48 ساعة', tag: 'هدف مستهدف', source: '§8.4' },
  { id: 'KPI-CS-003', metric: 'مدة حل الشكاوى المعقدة', target: '5 أيام عمل', tag: 'هدف مستهدف', source: '§8.4' },
  { id: 'KPI-CS-004', metric: 'نسبة رضا العملاء', target: '85%+', tag: 'هدف مستهدف', source: '§8.4' },
]

export const kpiMeasurementRules = [
  'تعرض النتائج حسب الفرع وحسب المسؤول كلما أمكن.',
  'تراجع المؤشرات أسبوعيًا على مستوى المشرف، وشهريًا على مستوى الإدارة.',
  'ترتبط الأرقام بسجلات النظام، لا بتقارير يدوية منفصلة.',
  'توثّق طريقة احتساب كل مؤشر قبل بدء القياس لضمان ثبات المقارنة.',
]
