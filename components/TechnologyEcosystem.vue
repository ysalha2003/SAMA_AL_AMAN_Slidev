<script setup lang="ts">
import { marketingTools, oneSystemNote } from '../data/marketing'
</script>

<template>
  <div class="te" dir="rtl">
    <table>
      <thead><tr><th>الأداة</th><th>الغرض</th><th style="width:150px">التكلفة الشهرية</th></tr></thead>
      <tbody>
        <tr v-for="t in marketingTools" :key="t.id">
          <td><strong><bdi dir="ltr">{{ t.tool }}</bdi></strong></td>
          <td>{{ t.purpose }}</td>
          <td class="te-cost">{{ t.monthlyCost }} <StatusBadge tag="تقدير أولي" /></td>
        </tr>
      </tbody>
    </table>
    <p class="te-note">{{ oneSystemNote }}</p>
  </div>
</template>

<style scoped>
.te { font-size: .74em; }
.te table { width: 100%; border-collapse: collapse; }
.te th, .te td { border: 1px solid #d5dde2; padding: 7px 11px; text-align: start; vertical-align: top; }
.te th { background: #0b3a5c; color: #fff; }
.te-cost { color: #1c2b33; }
.te-note { margin: .6rem 0 0; background: #eef3f7; border: 1px solid #b7c8d8; border-radius: 9px; padding: 7px 12px; color: #072a44; font-weight: 600; }
</style>
