<script setup lang="ts">
import { pipelineSteps } from '../data/pipeline'
</script>

<template>
  <table class="pt" dir="rtl">
    <thead><tr><th style="width:40px">#</th><th>الخطوة</th><th>المسؤول</th><th>النشاط</th><th>المخرج</th></tr></thead>
    <tbody>
      <tr v-for="s in pipelineSteps" :key="s.id">
        <td class="pt-n">{{ s.order }}</td>
        <td><strong>{{ s.title }}</strong></td>
        <td>{{ s.owner }}</td>
        <td>{{ s.activity }}</td>
        <td class="pt-out">{{ s.output }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.pt { width: 100%; border-collapse: collapse; font-size: .62em; }
.pt th, .pt td { border: 1px solid #d5dde2; padding: 5px 8px; text-align: start; vertical-align: top; }
.pt th { background: #0b3a5c; color: #fff; }
.pt-n { text-align: center; font-weight: 800; color: #b07c1f; }
.pt-out { color: #1d5c34; }
</style>
