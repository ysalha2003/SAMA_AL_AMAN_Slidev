<script setup lang="ts">
import { afterSalesActivities } from '../data/pipeline'
</script>

<template>
  <ol class="asf" dir="rtl">
    <li v-for="a in afterSalesActivities" :key="a.id">
      <div class="asf-head"><strong>{{ a.step }}</strong><span class="asf-owner">{{ a.owner }}</span></div>
      <p>{{ a.activity }}</p>
    </li>
  </ol>
</template>

<style scoped>
.asf { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; font-size: .74em; }
.asf li { border: 1px solid #d5dde2; border-inline-start: 4px solid #1d5c34; border-radius: 9px; background: #fff; padding: 8px 12px; }
.asf-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.asf-head strong { color: #0b3a5c; }
.asf-owner { color: #5c6b73; font-size: .9em; }
.asf li p { margin: 3px 0 0; color: #33424c; line-height: 1.5; }
</style>
