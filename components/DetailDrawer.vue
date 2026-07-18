<script setup lang="ts">
import { nextTick, ref } from 'vue'

const props = defineProps<{ label: string; title?: string }>()
const open = ref(false)
const trigger = ref<HTMLButtonElement>()

function show() { open.value = true }
async function close() {
  open.value = false
  await nextTick()
  trigger.value?.focus()
}
</script>

<template>
  <button ref="trigger" type="button" class="drawer-trigger" @click="show">{{ props.label }}</button>
  <Teleport to="body">
    <div v-if="open" class="drawer-backdrop" @click.self="close" @keydown.escape.prevent="close">
      <aside class="drawer" role="dialog" aria-modal="true" :aria-label="props.title || props.label" dir="rtl">
        <header class="drawer-head">
          <h3>{{ props.title || props.label }}</h3>
          <button type="button" class="drawer-close" autofocus @click="close">إغلاق ✕</button>
        </header>
        <div class="drawer-body">
          <slot />
        </div>
      </aside>
    </div>
  </Teleport>
</template>

<style scoped>
.drawer-trigger {
  padding: 6px 16px; border: 1px solid #0b3a5c; border-radius: 999px;
  background: #fff; color: #0b3a5c; font: inherit; font-size: .75em; font-weight: 700; cursor: pointer;
}
.drawer-trigger:hover { background: #e8eef5; }
.drawer-trigger:focus-visible { outline: 2px solid #b07c1f; outline-offset: 2px; }
.drawer-backdrop {
  position: fixed; inset: 0; z-index: 90;
  background: rgb(11 42 60 / 42%); display: flex; justify-content: flex-start;
}
.drawer {
  width: min(560px, 92vw); height: 100%; overflow-y: auto;
  background: #fff; color: #1c2b33; padding: 22px 26px;
  box-shadow: 12px 0 40px rgb(0 0 0 / 25%);
  text-align: start; direction: rtl;
}
.drawer-head { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-bottom: 14px; border-bottom: 2px solid #0b3a5c; padding-bottom: 10px; }
.drawer-head h3 { margin: 0; font-size: 1.05rem; color: #0b3a5c; }
.drawer-close {
  padding: 5px 14px; border: 1px solid #0b3a5c; border-radius: 999px;
  background: #0b3a5c; color: #fff; font: inherit; font-size: .8rem; cursor: pointer;
}
.drawer-close:focus-visible { outline: 2px solid #b07c1f; outline-offset: 2px; }
.drawer-body { font-size: .85rem; line-height: 1.8; }
.drawer-body :deep(table) { width: 100%; border-collapse: collapse; font-size: .8rem; }
.drawer-body :deep(td), .drawer-body :deep(th) { border: 1px solid #d5dde2; padding: 6px 9px; text-align: start; }
.drawer-body :deep(th) { background: #eef2f5; color: #0b3a5c; }
</style>
