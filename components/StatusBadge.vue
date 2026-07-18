<script setup lang="ts">
const props = defineProps<{ tag: string }>()

const tones: Record<string, string> = {
  'وضع حالي': 'badge-current',
  'مقترح': 'badge-proposed',
  'هدف مستهدف': 'badge-target',
  'تقدير أولي': 'badge-estimate',
  'يحتاج تأكيدًا': 'badge-confirm',
  'قرار مطلوب': 'badge-decision',
  'مطلوب تأكيد': 'badge-confirm',
}
</script>

<template>
  <span class="badge" :class="tones[props.tag] || 'badge-proposed'">{{ props.tag }}</span>
</template>

<style scoped>
.badge {
  display: inline-block; padding: 2px 10px; border-radius: 999px;
  font-size: .68em; font-weight: 700; white-space: nowrap; line-height: 1.7;
  border: 1px solid transparent;
}
.badge-current { background: #eef1f4; color: #33424c; border-color: #c6cfd6; }
.badge-proposed { background: #e8eef5; color: #0b3a5c; border-color: #b7c8d8; }
.badge-target { background: #e7f0e9; color: #1d5c34; border-color: #b5cfbd; }
.badge-estimate { background: #fdf3e3; color: #8a5a10; border-color: #e3c890; }
.badge-confirm { background: #fdece3; color: #9a4a1f; border-color: #ecc4a8; }
.badge-decision { background: #f7e6e4; color: #8f2f26; border-color: #e0b4af; }
</style>
