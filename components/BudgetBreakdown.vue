<script setup lang="ts">
import { budgetLines, budgetMonthlyTotal, budgetApprovalNote } from '../data/budget'
</script>

<template>
  <div class="bb" dir="rtl">
    <table>
      <thead><tr><th>البند</th><th style="width:170px">الميزانية الشهرية</th><th>ملاحظة</th></tr></thead>
      <tbody>
        <tr v-for="b in budgetLines" :key="b.id">
          <td class="bb-item">{{ b.item }}</td>
          <td class="bb-cost">{{ b.monthly }}</td>
          <td>{{ b.note }}</td>
        </tr>
        <tr class="bb-total"><td>الإجمالي الشهري</td><td>{{ budgetMonthlyTotal }}</td><td><StatusBadge tag="تقدير أولي" /></td></tr>
      </tbody>
    </table>
    <p class="bb-note">{{ budgetApprovalNote }}</p>
  </div>
</template>

<style scoped>
.bb { font-size: .74em; }
.bb table { width: 100%; border-collapse: collapse; }
.bb th, .bb td { border: 1px solid #d5dde2; padding: 7px 11px; text-align: start; vertical-align: top; }
.bb th { background: #0b3a5c; color: #fff; }
.bb-item { font-weight: 700; color: #1c2b33; }
.bb-cost { color: #1d5c34; font-weight: 700; }
.bb-total td { background: #eef3f7; font-weight: 800; color: #072a44; }
.bb-note { margin: .5rem 0 0; background: #fdf3e3; border: 1px solid #e3c890; border-radius: 9px; padding: 7px 12px; color: #6f4a10; font-size: .92em; line-height: 1.55; }
</style>
