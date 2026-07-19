<script setup lang="ts">
import { goldenRules } from '../data/pipeline'

const icons = [
  'i-lucide-file-check',
  'i-lucide-shield-check',
  'i-lucide-clock',
  'i-lucide-users',
]
</script>

<template>
  <div class="gr" dir="rtl">
    <v-clicks>
    <article v-for="(r, i) in goldenRules" :key="r.id" class="gr-card">
      <div class="gr-icon" :class="icons[i] || 'i-lucide-check'" />
      <span class="gr-badge">قاعدة {{ i + 1 }}</span>
      <p>{{ r.text }}</p>
    </article>
    </v-clicks>
  </div>
</template>

<style scoped>
.gr { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; font-size: .8em; }
.gr-card {
  border: 1px solid #d5dde2;
  border-left: 3px solid #b07c1f;
  border-radius: 12px;
  background: #fff;
  padding: 16px 18px;
  box-shadow: 0 1px 3px rgba(11, 42, 60, 0.06), 0 8px 24px rgba(11, 42, 60, 0.04);
}
.gr-icon { font-size: 1.6rem; color: #b07c1f; margin-bottom: 6px; }
.gr-badge {
  display: inline-block;
  background: #0b3a5c;
  color: #fff;
  padding: 2px 12px;
  border-radius: 999px;
  font-size: .78em;
  font-weight: 700;
  margin-bottom: 6px;
}
.gr-card p { margin: 0; color: #1c2b33; font-weight: 600; line-height: 1.6; }
</style>
