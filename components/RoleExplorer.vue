<script setup lang="ts">
import { ref } from 'vue'
import { roles } from '../data/roles'

const active = ref(0)
</script>

<template>
  <div class="role-explorer" dir="rtl">
    <div class="role-tabs" role="tablist" aria-label="الأدوار الوظيفية">
      <button
        v-for="(role, i) in roles"
        :key="role.id"
        type="button"
        role="tab"
        :aria-selected="active === i"
        :class="{ active: active === i }"
        @click="active = i"
      >
        {{ role.title.split('(')[0].trim() }}
      </button>
    </div>
    <div class="role-panel" role="tabpanel">
      <header class="role-head">
        <h3>{{ roles[active].title }}</h3>
        <StatusBadge :tag="roles[active].tag" />
      </header>
      <dl class="role-grid">
        <div><dt>المستوى</dt><dd>{{ roles[active].level }}</dd></div>
        <div><dt>يُبلّغ إليه</dt><dd>{{ roles[active].reportsTo }}</dd></div>
        <div v-if="roles[active].supervises"><dt>الإشراف المباشر</dt><dd>{{ roles[active].supervises }}</dd></div>
        <div><dt>المؤهلات</dt><dd>{{ roles[active].qualifications }}</dd></div>
      </dl>
      <div class="role-cols">
        <div>
          <h4>المسؤوليات الرئيسية</h4>
          <ul><li v-for="r in roles[active].responsibilities" :key="r">{{ r }}</li></ul>
        </div>
        <div>
          <h4>المؤشرات</h4>
          <ul><li v-for="k in roles[active].kpis" :key="k">{{ k }}</li></ul>
          <p v-if="roles[active].note" class="role-note">{{ roles[active].note }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.role-explorer { font-size: .72em; }
.role-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
.role-tabs button {
  padding: 5px 12px; border: 1px solid #c2ccd3; border-radius: 999px;
  background: #f4f6f8; color: #33424c; font: inherit; font-size: .92em; cursor: pointer;
}
.role-tabs button.active { background: #0b3a5c; border-color: #0b3a5c; color: #fff; font-weight: 700; }
.role-tabs button:focus-visible { outline: 2px solid #b07c1f; outline-offset: 2px; }
.role-panel { border: 1px solid #d5dde2; border-radius: 12px; padding: 14px 18px; background: #fff; }
.role-head { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.role-head h3 { margin: 0; font-size: 1.05em; color: #0b3a5c; }
.role-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 22px; margin: 0 0 8px; }
.role-grid div { display: flex; gap: 8px; }
.role-grid dt { color: #5c6b73; font-weight: 700; white-space: nowrap; }
.role-grid dd { margin: 0; }
.role-cols { display: grid; grid-template-columns: 1.2fr 1fr; gap: 18px; }
.role-cols h4 { margin: 0 0 4px; color: #0b3a5c; font-size: .95em; }
.role-cols ul { margin: 0; padding-inline-start: 18px; }
.role-cols li { margin-bottom: 2px; line-height: 1.55; }
.role-note { margin: 6px 0 0; color: #8a5a10; background: #fdf3e3; border-radius: 8px; padding: 5px 9px; }
</style>
