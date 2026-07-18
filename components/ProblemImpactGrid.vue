<script setup lang="ts">
import { problems } from '../data/problems'
</script>

<template>
  <div class="pig" dir="rtl">
    <article v-for="(p, i) in problems" :key="p.id" class="pig-card">
      <span class="pig-num">{{ i + 1 }}</span>
      <div>
        <h3>{{ p.title }}</h3>
        <p><span class="pig-arrow">←</span> {{ p.impact }}</p>
      </div>
    </article>
  </div>
</template>

<style scoped>
.pig { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: .72em; }
.pig-card { display: flex; gap: 10px; align-items: flex-start; border: 1px solid #d5dde2; border-radius: 11px; background: #fff; padding: 10px 13px; }
.pig-num { display: grid; place-items: center; min-width: 26px; height: 26px; border-radius: 50%; background: #0b3a5c; color: #fff; font-weight: 800; }
.pig-card h3 { margin: 0 0 2px; font-size: .98em; color: #1c2b33; }
.pig-card p { margin: 0; color: #8f2f26; font-size: .92em; line-height: 1.5; }
.pig-arrow { color: #b07c1f; font-weight: 700; }
</style>
