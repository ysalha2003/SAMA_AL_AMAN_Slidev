<script setup lang="ts">
import { computed } from 'vue'
import { jeddahStaffing, jeddahTotal, riyadhStaffing, riyadhTotal } from '../data/staffing'

const props = defineProps<{ branch: 'jeddah' | 'riyadh' }>()
const rows = computed(() => props.branch === 'jeddah' ? jeddahStaffing : riyadhStaffing)
const total = computed(() => props.branch === 'jeddah' ? jeddahTotal : riyadhTotal)
</script>

<template>
  <table class="bs" dir="rtl">
    <thead><tr><th>الدور</th><th style="width:70px">العدد</th><th>ملاحظة</th></tr></thead>
    <tbody>
      <tr v-for="r in rows" :key="r.id">
        <td class="bs-role">{{ r.role }}</td>
        <td class="bs-count number">{{ r.count }}</td>
        <td>{{ r.note }} <StatusBadge v-if="r.tag === 'يحتاج تأكيدًا'" tag="يحتاج تأكيدًا" /></td>
      </tr>
      <tr class="bs-total"><td>الإجمالي</td><td class="number">{{ total }}</td><td>—</td></tr>
    </tbody>
  </table>
</template>

<style scoped>
.bs { width: 100%; border-collapse: collapse; font-size: .74em; }
.bs th, .bs td { border: 1px solid #d5dde2; padding: 7px 11px; text-align: start; vertical-align: top; }
.bs th { background: #0b3a5c; color: #fff; }
.bs-role { font-weight: 700; color: #1c2b33; }
.bs-count { text-align: center; font-weight: 700; color: #0b3a5c; }
.bs-total td { background: #eef3f7; font-weight: 800; color: #072a44; }
</style>
