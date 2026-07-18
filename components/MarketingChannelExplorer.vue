<script setup lang="ts">
import { marketingChannels, contentTypes } from '../data/marketing'
</script>

<template>
  <div class="mce" dir="rtl">
    <div class="mce-channels">
      <article v-for="c in marketingChannels" :key="c.id" class="mce-card">
        <h3>{{ c.channel }}</h3>
        <p class="mce-goal">{{ c.goal }}</p>
        <p class="mce-act">{{ c.activity }}</p>
      </article>
    </div>
    <aside class="mce-content">
      <h3>أنواع المحتوى المقترح</h3>
      <ul class="clean">
        <li v-for="ct in contentTypes" :key="ct.id">{{ ct.text }}</li>
      </ul>
    </aside>
  </div>
</template>

<style scoped>
.mce { display: grid; grid-template-columns: 1.7fr 1fr; gap: 14px; font-size: .7em; }
.mce-channels { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 9px; }
.mce-card { border: 1px solid #d5dde2; border-radius: 10px; background: #fff; padding: 9px 12px; }
.mce-card h3 { margin: 0 0 3px; font-size: .95em; color: #0b3a5c; }
.mce-goal { margin: 0; color: #b07c1f; font-weight: 700; font-size: .85em; }
.mce-act { margin: 3px 0 0; color: #5c6b73; line-height: 1.5; font-size: .82em; }
.mce-content { border: 1px solid #d5dde2; border-radius: 10px; background: #f6f8fa; padding: 10px 14px; }
.mce-content h3 { margin: 0 0 6px; font-size: .95em; color: #0b3a5c; }
.mce-content li { font-size: .85em; }
</style>
