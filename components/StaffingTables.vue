<script setup lang="ts">
import { staffingNotes, combinedTotal } from '../data/staffing'
</script>

<template>
  <div class="st" dir="rtl">
    <div class="st-cols">
      <div><h3>فرع جدة (8–9)</h3><BranchStaffing branch="jeddah" /></div>
      <div><h3>فرع الرياض (6)</h3><BranchStaffing branch="riyadh" /></div>
    </div>
    <p class="st-total">الإجمالي المقترح للفرعين: <strong>{{ combinedTotal }}</strong> موظفًا</p>
    <ul class="clean st-notes">
      <li v-for="(n, i) in staffingNotes" :key="i">{{ n }}</li>
    </ul>
  </div>
</template>

<style scoped>
.st { font-size: .95em; }
.st-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.st-cols h3 { margin: 0 0 5px; color: #0b3a5c; font-size: .82rem; }
.st-total { margin: .6rem 0 .3rem; color: #072a44; }
.st-notes li { font-size: .68rem; color: #5c6b73; }
</style>
