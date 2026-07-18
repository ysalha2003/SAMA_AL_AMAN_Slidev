<script setup lang="ts">
import { goldenRules } from '../data/pipeline'
</script>

<template>
  <div class="gr" dir="rtl">
    <article v-for="(r, i) in goldenRules" :key="r.id" class="gr-card">
      <span class="gr-badge">قاعدة {{ i + 1 }}</span>
      <p>{{ r.text }}</p>
    </article>
  </div>
</template>

<style scoped>
.gr { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-size: .8em; }
.gr-card { border: 1px solid #b7c8d8; border-radius: 12px; background: #eef3f7; padding: 14px 16px; }
.gr-badge { display: inline-block; background: #0b3a5c; color: #fff; padding: 2px 12px; border-radius: 999px; font-size: .8em; font-weight: 700; margin-bottom: 6px; }
.gr-card p { margin: 0; color: #072a44; font-weight: 600; line-height: 1.6; }
</style>
