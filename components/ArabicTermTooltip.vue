<script setup lang="ts">
import { nextTick, ref } from 'vue'

const props = defineProps<{
  en: string
  ar: string
  explanation?: string
  example?: string
}>()

const open = ref(false)
const trigger = ref<HTMLButtonElement>()

function toggle() {
  open.value = !open.value
}
async function close() {
  open.value = false
  await nextTick()
  trigger.value?.focus()
}
</script>

<template>
  <span class="term-wrap">
    <button
      ref="trigger"
      type="button"
      class="term"
      :aria-expanded="open"
      :aria-label="`${props.en}: ${props.ar}`"
      @click="toggle"
      @keydown.escape.prevent="close"
    >
      <bdi dir="ltr">{{ props.en }}</bdi><span class="term-mark" aria-hidden="true">؟</span>
    </button>
    <span v-if="open" class="term-pop" role="dialog" :aria-label="`شرح ${props.en}`" @keydown.escape.prevent="close">
      <strong class="term-ar">{{ props.ar }}</strong>
      <span v-if="props.explanation" class="term-explain">{{ props.explanation }}</span>
      <span v-if="props.example" class="term-example">مثال: {{ props.example }}</span>
      <button type="button" class="term-close" @click="close">إغلاق</button>
    </span>
  </span>
</template>

<style scoped>
.term-wrap { position: relative; display: inline-block; }
.term {
  display: inline-flex; align-items: center; gap: 2px;
  border: 0; background: none; padding: 0 2px; cursor: pointer;
  font: inherit; color: #0b3a5c;
  border-bottom: 1px dashed #0b3a5c;
}
.term:focus-visible { outline: 2px solid #b07c1f; outline-offset: 2px; border-radius: 3px; }
.term-mark { font-size: .62em; vertical-align: super; color: #b07c1f; font-weight: 700; }
.term-pop {
  position: absolute; z-index: 60; top: calc(100% + 6px); inset-inline-start: 0;
  display: flex; flex-direction: column; gap: 6px;
  min-width: 240px; max-width: 340px; padding: 12px 14px;
  background: #fff; border: 1px solid #c9d2d8; border-radius: 10px;
  box-shadow: 0 14px 34px rgb(11 42 60 / 18%);
  font-size: .78em; line-height: 1.6; text-align: start; color: #1c2b33;
}
.term-ar { color: #0b3a5c; font-size: 1.05em; }
.term-example { color: #5c6b73; }
.term-close {
  align-self: flex-start; margin-top: 2px; padding: 3px 12px;
  border: 1px solid #0b3a5c; border-radius: 999px; background: #0b3a5c; color: #fff;
  font: inherit; font-size: .95em; cursor: pointer;
}
.term-close:focus-visible { outline: 2px solid #b07c1f; outline-offset: 2px; }
</style>
