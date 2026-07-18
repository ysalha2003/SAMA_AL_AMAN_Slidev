# خريطة مطابقة المحتوى — CONTENT_FIDELITY

تربط هذه الوثيقة كل عنصر من المقترح المصدري (`source-documents/SAMA_AL_AMAN_restructuring_proposal_optimized.md`) بمكان عرضه في العرض. الحالة: ✅ = محفوظ ومعروض.

| القسم في المصدر | المعرفات | ملف البيانات | المكوّن | يظهر في | الحالة |
|---|---|---|---|---|---|
| بيانات الوثيقة | — | `company.ts` (documentMeta) | الغلاف / نطاق الشركة | رئيسي | ✅ |
| الملخص التنفيذي — النتائج (7) | — | `company.ts` (targetOutcomes) | الملخص التنفيذي + DetailDrawer | رئيسي + تفاصيل | ✅ |
| القرارات المطلوبة (5) | — | `company.ts` (managementDecisions) | القرارات المطلوبة | رئيسي | ✅ |
| المجالات (8) | — | `company.ts` (domains) | الملخص التنفيذي | رئيسي | ✅ |
| §1 المشكلات (7) | PROBLEM-001..007 | `problems.ts` | ProblemImpactGrid | رئيسي | ✅ |
| §2 الهيكل + ملاحظاته | — | `company.ts` (structureNotes) | الهيكل العام (Mermaid) | رئيسي | ✅ |
| §2.3 الحوكمة | — | `company.ts` (governanceModel) | نموذج الحوكمة | رئيسي | ✅ |
| §3 الأدوار (7) | ROLE-001..007 | `roles.ts` | RoleExplorer | رئيسي + ملحق | ✅ |
| §4.1 المسار (10) | PIPELINE-001..010 | `pipeline.ts` | PipelineStepper + PipelineTable | رئيسي + ملحق أ | ✅ |
| §4.2 القواعد الذهبية (4) | RULE-001..004 | `pipeline.ts` | GoldenRules | رئيسي | ✅ |
| §4.3 ما بعد البيع (4) | AFTER-001..004 | `pipeline.ts` | AfterSalesFlow | رئيسي | ✅ |
| §5 توظيف جدة (7) | STAFF-JED-001..007 | `staffing.ts` | BranchStaffing | رئيسي + ملحق ب | ✅ |
| §5 توظيف الرياض (5) | STAFF-RUH-001..005 | `staffing.ts` | BranchStaffing | رئيسي + ملحق ب | ✅ |
| §5 ملاحظات (تخصص/تدريب/زيارات) | — | `staffing.ts` (staffingNotes) | التخصص والتدريب | رئيسي + ملحق ب | ✅ |
| §6.1 مسارات الطلبات (6) | PATH-001..006 | `taskManagement.ts` | RequestPathExplorer | رئيسي | ✅ |
| §6.2 قواعد المهام (4) | TASKRULE-001..004 | `taskManagement.ts` | نظام إدارة المهام | رئيسي | ✅ |
| §6.3 عروض النظام (4) | TASKVIEW-001..004 | `taskManagement.ts` | نظام إدارة المهام | رئيسي | ✅ |
| §6.4 الحد الأدنى للمهمة | — | `taskManagement.ts` (taskMinimumFields) | نظام إدارة المهام | رئيسي | ✅ |
| §7.1 قنوات التسويق (6) | CHANNEL-001..006 | `marketing.ts` | MarketingChannelExplorer | رئيسي | ✅ |
| §7.2 أنواع المحتوى (5) | CONTENT-001..005 | `marketing.ts` | MarketingChannelExplorer | رئيسي | ✅ |
| §7.3 الأدوات (4) | TOOL-001..004 | `marketing.ts` | TechnologyEcosystem | رئيسي | ✅ |
| §8.1 مؤشرات المبيعات (5) | KPI-SALES-001..005 | `kpis.ts` | KpiCockpit | رئيسي | ✅ |
| §8.2 مؤشرات التسويق (4) | KPI-MKT-001..004 | `kpis.ts` | KpiCockpit | رئيسي | ✅ |
| §8.3 مؤشرات Telemarketing (3) | KPI-TEL-001..003 | `kpis.ts` | KpiCockpit | رئيسي | ✅ |
| §8.4 مؤشرات خدمة العملاء (4) | KPI-CS-001..004 | `kpis.ts` | KpiCockpit | رئيسي | ✅ |
| §8.5 قواعد القياس | — | `kpis.ts` (kpiMeasurementRules) | لوحة المؤشرات | رئيسي | ✅ |
| §9 الميزانية (5) | BUDGET-001..005 | `budget.ts` | BudgetBreakdown | رئيسي | ✅ |
| §10 المراحل (4) + المهام (15) | ROADMAP-P1..P4 / T01..T15 | `roadmap.ts` | ImplementationRoadmap + RoadmapTable | رئيسي + ملحق ج | ✅ |
| §11 المخاطر (5) | RISK-001..005 | `risks.ts` | RiskMatrix | رئيسي | ✅ |
| §11.1 منهج المتابعة | — | `risks.ts` (riskFollowUp) | المخاطر | رئيسي | ✅ |
| §12 بنود التأكيد (7) | CONFIRM-001..007 | `risks.ts` | ConfirmationChecklist | رئيسي + ملحق هـ | ✅ |
| §12 ملاحظات تحريرية (4) | — | `risks.ts` (editorialClarifications) | ملحق هـ | ملحق | ✅ |
| §13 معايير النجاح (7) | — | `company.ts` (successCriteria) | معايير النجاح | رئيسي | ✅ |
| ملاحظة ختامية + التوصية | — | `company.ts` (closingNote) | التوصية | رئيسي | ✅ |
| قاموس المصطلحات (22) | TERM-* | `glossary.ts` | GlossaryDrawer + GlossaryTable | ملحق د + Tooltips | ✅ |

## ملاحظات

- لا يوجد عنصر من المصدر بلا ربط.
- لم تُخترع أسماء موظفين أو إيرادات أو عملاء أو نتائج فعلية.
- كل قيمة موسومة (وضع حالي / مقترح / هدف / تقدير / يحتاج تأكيدًا) عبر مكوّن `StatusBadge`.
- التحقق الآلي من الأعداد في `scripts/validate-content.mjs`.
