<script setup lang="ts">
import { risks } from '../data/risks'

const tone = (v: string) => v === 'عالي' ? 'high' : v === 'متوسط' ? 'mid' : 'low'
</script>

<template>
  <table class="risk-table" dir="rtl">
    <thead>
      <tr><th>المخاطرة</th><th>الاحتمال</th><th>التأثير</th><th>خطة التخفيف</th></tr>
    </thead>
    <tbody>
      <tr v-for="r in risks" :key="r.id">
        <td class="risk-name">{{ r.risk }}</td>
        <td><span class="chip" :class="tone(r.probability)">{{ r.probability }}</span></td>
        <td><span class="chip" :class="tone(r.impact)">{{ r.impact }}</span></td>
        <td>{{ r.mitigation }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.risk-table { width: 100%; border-collapse: collapse; font-size: .68em; }
.risk-table th, .risk-table td { border: 1px solid #d5dde2; padding: 7px 10px; text-align: start; vertical-align: top; }
.risk-table th { background: #0b3a5c; color: #fff; font-weight: 700; }
.risk-table tbody tr:nth-child(even) { background: #f4f7f9; }
.risk-name { font-weight: 700; color: #1c2b33; }
.chip { display: inline-block; padding: 2px 10px; border-radius: 999px; font-weight: 700; font-size: .9em; }
.chip.high { background: #f7e0dd; color: #8f2f26; }
.chip.mid { background: #fdf0da; color: #8a5a10; }
.chip.low { background: #e7f0e9; color: #1d5c34; }
</style>
