<script setup lang="ts">
import { ref } from 'vue'
import { pipelineSteps } from '../data/pipeline'

const active = ref(0)
</script>

<template>
  <div class="pipeline" dir="rtl">
    <ol class="pipe-track" aria-label="خطوات المسار العشر">
      <li v-for="(step, i) in pipelineSteps" :key="step.id">
        <button
          type="button"
          :class="{ active: active === i }"
          :aria-current="active === i ? 'step' : undefined"
          @click="active = i"
        >
          <span class="pipe-num">{{ step.order }}</span>
          <span class="pipe-title">{{ step.title }}</span>
        </button>
      </li>
    </ol>
    <div class="pipe-detail">
      <h3>{{ pipelineSteps[active].order }}. {{ pipelineSteps[active].title }}</h3>
      <dl>
        <div><dt>المسؤول</dt><dd>{{ pipelineSteps[active].owner }}</dd></div>
        <div><dt>النشاط</dt><dd>{{ pipelineSteps[active].activity }}</dd></div>
        <div><dt>المخرج</dt><dd class="pipe-output">{{ pipelineSteps[active].output }}</dd></div>
      </dl>
    </div>
  </div>
</template>

<style scoped>
.pipeline { font-size: .72em; }
.pipe-track {
  display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px;
  list-style: none; margin: 0 0 12px; padding: 0;
}
.pipe-track button {
  display: flex; align-items: center; gap: 7px; width: 100%;
  padding: 6px 9px; border: 1px solid #c2ccd3; border-radius: 9px;
  background: #f4f6f8; color: #33424c; font: inherit; font-size: .9em; cursor: pointer; text-align: start;
}
.pipe-track button.active { background: #0b3a5c; border-color: #0b3a5c; color: #fff; }
.pipe-track button:focus-visible { outline: 2px solid #b07c1f; outline-offset: 2px; }
.pipe-num {
  display: grid; place-items: center; min-width: 20px; height: 20px;
  border-radius: 50%; background: #b07c1f; color: #fff; font-weight: 700; font-size: .85em;
}
.pipe-title { line-height: 1.2; }
.pipe-detail { border: 1px solid #d5dde2; border-radius: 12px; padding: 12px 18px; background: #fff; }
.pipe-detail h3 { margin: 0 0 8px; color: #0b3a5c; font-size: 1em; }
.pipe-detail dl { margin: 0; display: grid; gap: 4px; }
.pipe-detail div { display: flex; gap: 10px; }
.pipe-detail dt { min-width: 64px; color: #5c6b73; font-weight: 700; }
.pipe-detail dd { margin: 0; line-height: 1.6; }
.pipe-output { color: #1d5c34; font-weight: 700; }
</style>
