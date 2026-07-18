<script setup lang="ts">
import { roadmapTasks, roadmapPhases } from '../data/roadmap'
function phaseOf(number: number) {
  return roadmapPhases.find(p => p.tasks.some(t => t.number === number))?.title.replace('المرحلة', 'م.') ?? ''
}
</script>

<template>
  <table class="rt" dir="rtl">
    <thead><tr><th style="width:40px">#</th><th>المهمة</th><th>المسؤول</th><th>المرحلة</th></tr></thead>
    <tbody>
      <tr v-for="t in roadmapTasks" :key="t.id">
        <td class="rt-n">{{ t.number }}</td>
        <td>{{ t.task }}</td>
        <td>{{ t.owner }}</td>
        <td class="rt-phase">{{ phaseOf(t.number) }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.rt { width: 100%; border-collapse: collapse; font-size: .6em; }
.rt th, .rt td { border: 1px solid #d5dde2; padding: 4px 8px; text-align: start; vertical-align: top; }
.rt th { background: #0b3a5c; color: #fff; }
.rt-n { text-align: center; font-weight: 800; color: #b07c1f; }
.rt-phase { color: #5c6b73; white-space: nowrap; }
</style>
