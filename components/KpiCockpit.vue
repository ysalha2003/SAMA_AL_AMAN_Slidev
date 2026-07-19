<script setup lang="ts">
import { salesKpis, marketingKpis, telemarketingKpis, customerServiceKpis } from '../data/kpis'

const groups = [
  { title: 'فريق المبيعات', icon: 'i-lucide-trending-up', items: salesKpis },
  { title: 'التسويق', icon: 'i-lucide-bullhorn', items: marketingKpis },
  { title: 'التسويق الهاتفي', icon: 'i-lucide-phone', items: telemarketingKpis },
  { title: 'خدمة العملاء', icon: 'i-lucide-headphones', items: customerServiceKpis },
]
</script>

<template>
  <div class="kpi-cockpit" dir="rtl">
    <section v-for="g in groups" :key="g.title" class="kpi-group">
      <div class="kpi-header">
        <div class="kpi-icon" :class="g.icon" />
        <h3>{{ g.title }}</h3>
      </div>
      <ul>
        <li v-for="k in g.items" :key="k.id">
          <span class="kpi-metric">{{ k.metric }}</span>
          <span class="kpi-target">{{ k.target }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.kpi-cockpit { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; font-size: .68em; }
.kpi-group {
  border: 1px solid #d5dde2; border-left: 3px solid #b07c1f;
  border-radius: 12px; padding: 12px 14px; background: #fff;
  box-shadow: 0 1px 3px rgba(11, 42, 60, 0.06), 0 8px 24px rgba(11, 42, 60, 0.04);
}
.kpi-header { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; border-bottom: 2px solid #b07c1f; padding-bottom: 4px; }
.kpi-icon { font-size: 1rem; color: #b07c1f; }
.kpi-group h3 { margin: 0; color: #0b3a5c; font-size: 1em; }
.kpi-group ul { margin: 0; padding: 0; list-style: none; }
.kpi-group li { display: flex; justify-content: space-between; gap: 12px; padding: 3px 0; border-top: 1px solid #eef1f4; }
.kpi-group li:first-child { border-top: 0; }
.kpi-metric { color: #33424c; }
.kpi-target { color: #1d5c34; font-weight: 700; white-space: nowrap; }
</style>
