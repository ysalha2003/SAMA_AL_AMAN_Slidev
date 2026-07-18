<script setup lang="ts">
import { ref } from 'vue'
import { requestPaths } from '../data/taskManagement'
const active = ref(0)
</script>

<template>
  <div class="rpe" dir="rtl">
    <div class="rpe-tabs" role="tablist" aria-label="أنواع الطلبات الستة">
      <button
        v-for="(p, i) in requestPaths" :key="p.id" type="button" role="tab"
        :aria-selected="active === i" :class="{ active: active === i }" @click="active = i"
      >{{ p.type }}</button>
    </div>
    <div class="rpe-panel">
      <p class="rpe-first"><span class="rpe-label">الخطوة الأولى:</span> {{ requestPaths[active].firstStep }}</p>
      <div class="rpe-flow">
        <span v-for="(node, i) in requestPaths[active].internalPath.split('←').map(s => s.trim())" :key="i" class="rpe-node">
          {{ node }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.rpe { font-size: .74em; }
.rpe-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
.rpe-tabs button { padding: 5px 13px; border: 1px solid #c2ccd3; border-radius: 999px; background: #f4f6f8; color: #33424c; font: inherit; font-size: .95em; cursor: pointer; }
.rpe-tabs button.active { background: #0b3a5c; border-color: #0b3a5c; color: #fff; font-weight: 700; }
.rpe-tabs button:focus-visible { outline: 2px solid #b07c1f; outline-offset: 2px; }
.rpe-panel { border: 1px solid #d5dde2; border-radius: 12px; padding: 14px 18px; background: #fff; }
.rpe-first { margin: 0 0 12px; }
.rpe-label { color: #b07c1f; font-weight: 700; }
.rpe-flow { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.rpe-node {
  position: relative; padding: 6px 14px; background: #e8eef5; color: #0b3a5c;
  border: 1px solid #b7c8d8; border-radius: 8px; font-weight: 600;
}
.rpe-node:not(:last-child)::after {
  content: "←"; position: absolute; inset-inline-start: -12px; top: 50%; transform: translateY(-50%);
  color: #b07c1f; font-weight: 700;
}
</style>
