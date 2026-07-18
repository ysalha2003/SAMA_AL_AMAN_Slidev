<script setup lang="ts">
const sections = [
  { n: 'أ', label: 'الافتتاح والقرار', slide: 3 },
  { n: 'ب', label: 'الوضع الحالي', slide: 8 },
  { n: 'ج', label: 'الهيكل المقترح', slide: 12 },
  { n: 'د', label: 'مسار العمل', slide: 18 },
  { n: 'هـ', label: 'التسويق والأنظمة', slide: 24 },
  { n: 'و', label: 'القياس والتنفيذ', slide: 28 },
]
</script>

<template>
  <nav class="section-nav" aria-label="أقسام العرض" dir="rtl">
    <a v-for="s in sections" :key="s.n" :href="`#${s.slide}`" class="sn-item">
      <span class="sn-n">{{ s.n }}</span>
      <span class="sn-label">{{ s.label }}</span>
    </a>
  </nav>
</template>

<style scoped>
.section-nav { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
.sn-item {
  display: flex; align-items: center; gap: 8px; padding: 8px 16px;
  border: 1px solid #c2ccd3; border-radius: 999px; background: #fff; color: #0b3a5c;
  text-decoration: none; font-size: .8em; font-weight: 600;
}
.sn-item:hover { background: #e8eef5; border-color: #0b3a5c; }
.sn-n { display: grid; place-items: center; min-width: 24px; height: 24px; border-radius: 50%; background: #0b3a5c; color: #fff; font-weight: 800; }
</style>
