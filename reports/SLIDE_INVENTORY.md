# Slide Inventory — Baseline

Captured before any modernization work, on branch `modernize/slidev-professional-design`,
from commit `80ebd08` (clean tree). Slide numbers are 1-indexed as Slidev resolves them
(a slide's own YAML frontmatter block does not consume a slide number).

Total slides: **43** (42 content slides + 1 closing/colophon slide added in the prior session).

Entry file: `slides.md`. Slidev `52.18.0` (matches installed `@slidev/cli`). Theme: `default`
(no custom theme package — visual identity lives entirely in `styles/base.css`, project-local
per the preservation skill's own recommendation for a single deck).

| # | Title | Layout | Components | Notes | Narrative role | Existing strength | Problem / opportunity | Proposed treatment |
|---|---|---|---|---|---|---|---|---|
| 1 | (cover) | default | — | yes | Cover, sets expectations | Custom gradient cover, status framing | None found | Preserve as-is |
| 2 | (goal framing) | default | — | yes | Reading guide for status badges | Card-based explanation of badge system | Cards-only pattern (3 identical cards) | Visual refinement candidate, low priority |
| 3 | هدف هذا العرض | default | SectionNav, StatusBadge | yes | Opening orientation | SectionNav already a working interactive component | None found | Preserve |
| 4 | القرارات المطلوبة من الإدارة | default | StatusBadge | yes | The 5 asks | Clear numbered list + decision box | Static list, no interaction | Low priority |
| 5 | الملخص التنفيذي | default | ArabicTermTooltip, DetailDrawer | yes | Executive summary | Domains list uses inline tooltips (Civil, Low Current, CCTV) but is plain text | **Pilot candidate**: domain chips are exactly the "several related concepts, shared visual model" case the interaction skill describes | **Selected as interaction pilot** |
| 6 | نطاق الشركة والفروع والخدمات | default | StatusBadge | yes | Scale framing | 3-stat card row | Cards-only pattern | Low priority |
| 7 | القسم الثاني: الوضع الحالي | two-cols | — | no | Section divider | Distinct dark gradient treatment (`.slidev-layout.section`) already differentiates dividers from content | None found | Preserve as section-divider layout family |
| 8 | المشكلات السبع في الوضع الراهن | default | ProblemImpactGrid | yes | Problem statement | Custom component | Not reviewed in this pilot | Family-pass candidate later |
| 9 | أثر المشكلات على التشغيل | default | — | yes | Impact framing | 4-card grid | Cards-only pattern | Low priority |
| 10 | لماذا يجب التغيير الآن؟ | default | StatusBadge | yes | Urgency | List + recommendation box | None found | Preserve |
| 11 | الفجوة بين الوضع الحالي والنموذج المستهدف | default | ArabicTermTooltip, StatusBadge | yes | Before/after | Comparison table | Table-only; could become True comparison layout later | Deferred |
| 12 | القسم الثالث: الهيكل المقترح | two-cols | — | no | Section divider | — | — | Preserve |
| 13 | الهيكل التنظيمي العام | default | StatusBadge | yes | Org chart | Mermaid diagram, just fixed for RTL clipping this session | **Do not touch structurally** — fragile, recently fixed | Preserve exactly |
| 14 | نموذج الحوكمة بين جدة والرياض | default | StatusBadge | yes | Governance model | 2-column split | None found | Preserve |
| 15 | مستكشف الأدوار الوظيفية | default | RoleExplorer | yes | Role detail | **Already a tab-based interactive explorer** — same interaction family the mission asks to pioneer | Confirms deck already has real interaction; audit only | Preserve; reference as existing interaction pattern |
| 16 | توزيع الفريق: فرع جدة | default | BranchStaffing | yes | Staffing table | Table component | None found | Preserve |
| 17 | توزيع الفريق: فرع الرياض | default | BranchStaffing, StatusBadge | yes | Staffing table | Table component | None found | Preserve |
| 18 | التخصص والتدريب والزيارات | default | ArabicTermTooltip | yes | Policy notes | 3-column text | None found | Preserve |
| 19 | القسم الرابع: مسار العمل | two-cols | — | no | Section divider | — | — | Preserve |
| 20 | المسار الكامل: من الفرصة إلى التسليم | default | PipelineStepper | yes | 10-step pipeline | **Already interactive** (stepper with detail panel) | Audit only | Preserve; reference pattern |
| 21 | القواعد الذهبية الأربع | default | GoldenRules | yes | Rules | Custom component | Not reviewed | Deferred |
| 22 | خدمة ما بعد البيع | default | AfterSalesFlow, StatusBadge | yes | Post-sale flow | Custom component | Not reviewed | Deferred |
| 23 | مسارات أنواع الطلبات الستة | default | ArabicTermTooltip, RequestPathExplorer | yes | Request routing | **Already interactive** (tab explorer) | Audit only | Preserve; reference pattern |
| 24 | نظام إدارة المهام والتصعيد | default | StatusBadge | yes | Task rules | 2-column list | None found | Preserve |
| 25 | القسم الخامس: التسويق والأنظمة | two-cols | — | no | Section divider | — | — | Preserve |
| 26 | قنوات التسويق الست وأنواع المحتوى | default | MarketingChannelExplorer | yes | Channels | **Already interactive** (tab explorer) | Audit only | Preserve; reference pattern |
| 27 | المنظومة التقنية المقترحة | default | StatusBadge, TechnologyEcosystem | yes | Tooling | Table + component | Not reviewed | Deferred |
| 28 | العلاقة بين ERPNext والوحدات | default | StatusBadge | yes | Systems diagram | Mermaid diagram, just fixed this session | **Do not touch structurally** — fragile, recently fixed | Preserve exactly |
| 29 | القسم السادس: القياس والتنفيذ | two-cols | — | no | Section divider | — | — | Preserve |
| 30 | لوحة مؤشرات الأداء | default | KpiCockpit, StatusBadge | yes | KPI dashboard | Custom component with icons (user-added) | Not reviewed | Deferred |
| 31 | الميزانية التقديرية | default | BudgetBreakdown | yes | Budget table | Custom component | Not reviewed | Deferred |
| 32 | خارطة التنفيذ خلال ستة أشهر | default | ImplementationRoadmap | yes | Roadmap | Custom component | Not reviewed | Deferred |
| 33 | المخاطر وخطط التخفيف | default | RiskMatrix, StatusBadge | yes | Risk table | Custom component with zebra striping (user-added) | Not reviewed | Deferred |
| 34 | البنود السبعة التي تحتاج إلى تأكيد | default | ConfirmationChecklist | yes | Confirmation list | Custom component | Not reviewed | Deferred |
| 35 | معايير نجاح أول ستة أشهر | default | — | yes | Success criteria | 2-column list | None found | Preserve |
| 36 | التوصية والخطوات التالية | default | GlossaryDrawer, StatusBadge | yes | Closing recommendation | Drawer component | None found | Preserve |
| 37 | الملاحق | section | — | no | Appendix divider | — | — | Preserve |
| 38–42 | الملاحق أ–هـ | default | PipelineTable, StaffingTables, RoadmapTable, GlossaryTable, ConfirmationChecklist | no | Reference tables | Full-fidelity backup tables (content-fidelity requirement) | None found — these exist specifically so nothing is lost when main slides are concise | **Do not remove or restyle content**; may receive token-only pass later |
| 43 | (colophon) | center | — | yes | Closing/contact | Just added this session, distinct radial design | None found | Preserve exactly |

## Key finding

The deck already implements real Vue-state interaction (`RoleExplorer`, `PipelineStepper`,
`RequestPathExplorer`, `MarketingChannelExplorer`) — tab-based explorers with a stable detail
panel. This is functionally the same interaction family the mission's required pilot describes
(select an item → focused detail without leaving the slide). The genuine gap is **slide 5**
(الملخص التنفيذي), where the technical-domain list (`Civil`, `Electromechanical`, `Low Current`,
`Security Systems`, `Fire and Safety Systems`, `IT Solutions`, `Camera Systems`, `CCTV`) is
plain text with only two of eight terms wrapped in `ArabicTermTooltip` — exactly the "several
related concepts sharing one visual model, non-linear explanation" case the skill targets, and
not yet served by any existing component.

**Decision: slide 5 is the required interaction pilot.**

## Rollback path

- Working branch: `modernize/slidev-professional-design`
- Baseline commit: `80ebd08` on `master`
- To discard all modernization work: `git checkout master` (branch left untouched, deletable later)
- Production (`sama.appstation.top`) still serves the `80ebd08` build; nothing is deployed from
  this branch until explicitly requested.
