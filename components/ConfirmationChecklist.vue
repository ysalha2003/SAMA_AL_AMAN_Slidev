<script setup lang="ts">
import { confirmationItems, editorialClarifications } from '../data/risks'
defineProps<{ showClarifications?: boolean }>()
</script>

<template>
  <div class="cc" dir="rtl">
    <ol class="cc-list">
      <li v-for="item in confirmationItems" :key="item.id">
        <span class="cc-box" aria-hidden="true">☐</span>
        <span class="cc-text">{{ item.item }}</span>
        <StatusBadge tag="يحتاج تأكيدًا" />
      </li>
    </ol>
    <div v-if="showClarifications" class="cc-clar">
      <h4>ملاحظات تحريرية تحتاج توضيحًا أثناء جلسة الاعتماد</h4>
      <ul class="clean">
        <li v-for="(c, i) in editorialClarifications" :key="i">{{ c }}</li>
      </ul>
      <p class="cc-note">هذه الملاحظات إضافية ولا تغيّر العدد الرسمي للبنود السبعة أعلاه.</p>
    </div>
  </div>
</template>

<style scoped>
.cc { font-size: .78em; }
.cc-list { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 6px 18px; }
.cc-list li { display: flex; align-items: center; gap: 9px; border: 1px solid #ecc4a8; background: #fdece3; border-radius: 9px; padding: 7px 11px; }
.cc-box { color: #9a4a1f; font-size: 1.1em; }
.cc-text { flex: 1; color: #1c2b33; }
.cc-clar { margin-top: 12px; border-top: 1px dashed #c2ccd3; padding-top: 10px; }
.cc-clar h4 { margin: 0 0 5px; color: #0b3a5c; font-size: .95em; }
.cc-clar li { font-size: .95em; }
.cc-note { margin: 6px 0 0; color: #5c6b73; font-size: .88em; }
</style>
