<script setup lang="ts">
import { glossary } from '../data/glossary'
const half = Math.ceil(glossary.length / 2)
const left = glossary.slice(0, half)
const right = glossary.slice(half)
</script>

<template>
  <div class="gt" dir="rtl">
    <table v-for="(col, i) in [left, right]" :key="i">
      <thead><tr><th>المصطلح</th><th>العربية</th><th>الشرح</th></tr></thead>
      <tbody>
        <tr v-for="t in col" :key="t.id">
          <td><bdi dir="ltr">{{ t.en }}</bdi></td>
          <td><strong>{{ t.ar }}</strong></td>
          <td>{{ t.explanation }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.gt { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.gt table { width: 100%; border-collapse: collapse; font-size: .58em; }
.gt th, .gt td { border: 1px solid #d5dde2; padding: 4px 7px; text-align: start; vertical-align: top; }
.gt th { background: #0b3a5c; color: #fff; }
</style>
