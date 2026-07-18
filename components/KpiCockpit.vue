<script setup lang="ts">
import { salesKpis, marketingKpis, telemarketingKpis, customerServiceKpis } from '../data/kpis'

const groups = [
  { title: 'فريق المبيعات', items: salesKpis },
  { title: 'التسويق', items: marketingKpis },
  { title: 'التسويق الهاتفي', items: telemarketingKpis },
  { title: 'خدمة العملاء', items: customerServiceKpis },
]
</script>

<template>
  <div class="kpi-cockpit" dir="rtl">
    <section v-for="g in groups" :key="g.title" class="kpi-group">
      <h3>{{ g.title }}</h3>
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
.kpi-group { border: 1px solid #d5dde2; border-radius: 12px; padding: 10px 14px; background: #fff; }
.kpi-group h3 { margin: 0 0 6px; color: #0b3a5c; font-size: 1em; border-bottom: 2px solid #b07c1f; padding-bottom: 4px; display: inline-block; }
.kpi-group ul { margin: 0; padding: 0; list-style: none; }
.kpi-group li { display: flex; justify-content: space-between; gap: 12px; padding: 3px 0; border-top: 1px solid #eef1f4; }
.kpi-group li:first-child { border-top: 0; }
.kpi-metric { color: #33424c; }
.kpi-target { color: #1d5c34; font-weight: 700; white-space: nowrap; }
</style>
