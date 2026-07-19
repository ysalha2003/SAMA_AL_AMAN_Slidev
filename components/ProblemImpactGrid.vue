<script setup lang="ts">
import { problems } from '../data/problems'

const icons = [
  'i-lucide-file-search',
  'i-lucide-target',
  'i-lucide-briefcase',
  'i-lucide-bar-chart-2',
  'i-lucide-award',
  'i-lucide-globe',
  'i-lucide-trending-down',
]
</script>

<template>
  <div class="pig" dir="rtl">
    <v-clicks>
    <article v-for="(p, i) in problems" :key="p.id" class="pig-card">
      <div class="pig-left">
        <div class="pig-icon" :class="icons[i] || 'i-lucide-alert-triangle'" />
        <span class="pig-num">{{ i + 1 }}</span>
      </div>
      <div>
        <h3>{{ p.title }}</h3>
        <p><span class="pig-arrow">←</span> {{ p.impact }}</p>
      </div>
    </article>
    </v-clicks>
  </div>
</template>

<style scoped>
.pig { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: .72em; }
.pig-card {
  display: flex; gap: 10px; align-items: flex-start;
  border: 1px solid #d5dde2; border-left: 3px solid #8f2f26;
  border-radius: 12px; background: #fff; padding: 12px 14px;
  box-shadow: 0 1px 3px rgba(11, 42, 60, 0.06), 0 8px 24px rgba(11, 42, 60, 0.04);
}
.pig-left { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.pig-icon { font-size: 1.2rem; color: #8f2f26; }
.pig-num { display: grid; place-items: center; min-width: 24px; height: 24px; border-radius: 50%; background: #0b3a5c; color: #fff; font-weight: 800; font-size: .85em; }
.pig-card h3 { margin: 0 0 2px; font-size: .98em; color: #1c2b33; }
.pig-card p { margin: 0; color: #8f2f26; font-size: .92em; line-height: 1.5; }
.pig-arrow { color: #b07c1f; font-weight: 700; }
</style>
