<script setup lang="ts">
import { afterSalesActivities } from '../data/pipeline'

const icons = [
  'i-lucide-heart-handshake',
  'i-lucide-wrench',
  'i-lucide-clipboard-list',
  'i-lucide-database',
]
</script>

<template>
  <ol class="asf" dir="rtl">
    <v-clicks>
    <li v-for="(a, i) in afterSalesActivities" :key="a.id">
      <div class="asf-icon" :class="icons[i] || 'i-lucide-check-circle'" />
      <div class="asf-head"><strong>{{ a.step }}</strong><span class="asf-owner">{{ a.owner }}</span></div>
      <p>{{ a.activity }}</p>
    </li>
    </v-clicks>
  </ol>
</template>

<style scoped>
.asf { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; font-size: .74em; }
.asf li {
  display: flex; flex-direction: column;
  border: 1px solid #d5dde2; border-inline-start: 4px solid #1d5c34;
  border-radius: 12px; background: #fff; padding: 12px 14px;
  box-shadow: 0 1px 3px rgba(11, 42, 60, 0.06), 0 8px 24px rgba(11, 42, 60, 0.04);
}
.asf-icon { font-size: 1.1rem; color: #1d5c34; margin-bottom: 4px; }
.asf-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.asf-head strong { color: #0b3a5c; }
.asf-owner { color: #5c6b73; font-size: .9em; }
.asf li p { margin: 3px 0 0; color: #33424c; line-height: 1.5; }
</style>
