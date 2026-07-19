<script setup lang="ts">
import { roadmapPhases } from '../data/roadmap'
</script>

<template>
  <div class="ir" dir="rtl">
    <div v-for="(p, i) in roadmapPhases" :key="p.id" class="ir-phase">
      <header>
        <span class="ir-num">{{ i + 1 }}</span>
        <div>
          <h3>{{ p.title }}</h3>
          <span class="ir-period">{{ p.period }}</span>
        </div>
      </header>
      <ul class="clean">
        <li v-for="t in p.tasks" :key="t.id">
          <span class="ir-t">{{ t.number }}</span> {{ t.task }}
          <span class="ir-owner">— {{ t.owner }}</span>
        </li>
      </ul>
      <p class="ir-gate"><strong>بوابة الانتقال:</strong> {{ p.gate }}</p>
    </div>
  </div>
</template>

<style scoped>
.ir { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; font-size: .64em; }
.ir-phase {
  border: 1px solid #d5dde2; border-left: 3px solid #b07c1f;
  border-radius: 12px; background: #fff; padding: 10px 12px;
  display: flex; flex-direction: column;
  box-shadow: 0 1px 2px rgba(11, 42, 60, 0.05), 0 6px 20px rgba(11, 42, 60, 0.03);
}
.ir-phase header { display: flex; gap: 8px; align-items: center; margin-bottom: 6px; }
.ir-num { display: grid; place-items: center; min-width: 24px; height: 24px; border-radius: 50%; background: #0b3a5c; color: #fff; font-weight: 800; }
.ir-phase h3 { margin: 0; font-size: .95em; color: #0b3a5c; }
.ir-period { color: #b07c1f; font-weight: 700; font-size: .85em; }
.ir-phase li { font-size: .95em; line-height: 1.45; padding: 3px 0; }
.ir-t { display: inline-block; min-width: 16px; color: #b07c1f; font-weight: 800; }
.ir-owner { color: #5c6b73; }
.ir-gate { margin: auto 0 0; padding-top: 6px; border-top: 1px dashed #c2ccd3; color: #1d5c34; font-size: .92em; line-height: 1.45; }
</style>
