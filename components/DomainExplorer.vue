<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { onSlideLeave } from '@slidev/client'
import { domainsExplorer } from '../data/domainsExplorer'

const activeId = ref<string | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
const lastTrigger = ref<HTMLButtonElement | null>(null)

const activeItem = computed(() =>
  domainsExplorer.find(item => item.id === activeId.value) ?? null,
)

async function openItem(item: typeof domainsExplorer[number], event: MouseEvent) {
  lastTrigger.value = event.currentTarget as HTMLButtonElement
  activeId.value = item.id
  await nextTick()
  closeButton.value?.focus()
}

async function closeItem() {
  activeId.value = null
  await nextTick()
  lastTrigger.value?.focus()
}

onSlideLeave(() => {
  activeId.value = null
})
</script>

<template>
  <section
    class="domain-explorer"
    dir="rtl"
    aria-label="المجالات الفنية"
    @keydown.esc.stop.prevent="closeItem"
  >
    <p class="domain-explorer__hint">اضغط أي مجال لعرض شرح موجز</p>

    <div class="domain-explorer__grid" role="list">
      <button
        v-for="item in domainsExplorer"
        :id="`domain-trigger-${item.id}`"
        :key="item.id"
        class="domain-explorer__trigger"
        type="button"
        role="listitem"
        :aria-expanded="activeId === item.id"
        :aria-controls="`domain-panel-${item.id}`"
        @click.stop="openItem(item, $event)"
        @keydown.enter.stop
        @keydown.space.stop
      >
        <span class="domain-explorer__icon" :class="item.icon" aria-hidden="true" />
        <span class="domain-explorer__label">{{ item.title }}</span>
      </button>
    </div>

    <Transition name="domain-card">
      <div
        v-if="activeItem"
        class="domain-explorer__overlay"
        @click.self="closeItem"
      >
        <article
          :id="`domain-panel-${activeItem.id}`"
          class="domain-explorer__panel"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="`domain-title-${activeItem.id}`"
          :aria-describedby="`domain-summary-${activeItem.id}`"
        >
          <button
            ref="closeButton"
            class="domain-explorer__close"
            type="button"
            aria-label="إغلاق"
            @click.stop="closeItem"
          >
            <span class="i-lucide-x" aria-hidden="true" />
          </button>

          <span class="domain-explorer__panel-icon" :class="activeItem.icon" aria-hidden="true" />

          <p class="domain-explorer__kicker">
            <bdi dir="ltr">{{ activeItem.title }}</bdi>
          </p>
          <h3 :id="`domain-title-${activeItem.id}`" class="domain-explorer__title">
            {{ activeItem.ar }}
          </h3>
          <p :id="`domain-summary-${activeItem.id}`" class="domain-explorer__summary">
            {{ activeItem.summary }}
          </p>
        </article>
      </div>
    </Transition>

    <span class="sr-only" aria-live="polite">
      {{ activeItem ? `${activeItem.ar} مفتوح` : '' }}
    </span>
  </section>
</template>

<style scoped>
.domain-explorer {
  position: relative;
}

.domain-explorer__hint {
  margin: 0 0 0.55rem;
  color: var(--deck-muted);
  font-size: 0.72rem;
}

.domain-explorer__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.5rem;
}

.domain-explorer__trigger {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding: 0.65rem 0.4rem;
  border: 1px solid var(--deck-border);
  border-radius: var(--deck-radius-sm);
  background: var(--deck-surface);
  color: var(--deck-text);
  cursor: pointer;
  font-family: inherit;
  transition: transform var(--deck-transition), border-color var(--deck-transition), background var(--deck-transition);
}

.domain-explorer__trigger:hover,
.domain-explorer__trigger[aria-expanded="true"] {
  transform: translateY(-2px);
  border-color: var(--deck-accent);
  background: var(--deck-accent-soft);
}

.domain-explorer__trigger:focus-visible,
.domain-explorer__close:focus-visible {
  outline: 2px solid var(--deck-accent);
  outline-offset: 2px;
}

.domain-explorer__icon {
  width: 1.3rem;
  height: 1.3rem;
  color: var(--deck-accent);
}

.domain-explorer__label {
  font-size: 0.68rem;
  font-weight: 650;
  text-align: center;
  line-height: 1.15;
  direction: ltr;
  unicode-bidi: isolate;
}

.domain-explorer__overlay {
  position: absolute;
  z-index: 20;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 0.5rem;
  background: rgba(11, 42, 60, 0.28);
  backdrop-filter: blur(3px);
  border-radius: var(--deck-radius);
}

.domain-explorer__panel {
  position: relative;
  width: min(20rem, 92%);
  padding: 1.2rem 1.3rem 1.3rem;
  border: 1px solid var(--deck-border);
  border-radius: var(--deck-radius);
  background: var(--deck-surface);
  color: var(--deck-text);
  box-shadow: var(--deck-shadow-hover);
  text-align: center;
}

.domain-explorer__close {
  position: absolute;
  top: 0.55rem;
  left: 0.55rem;
  display: grid;
  width: 1.8rem;
  height: 1.8rem;
  place-items: center;
  border: 1px solid var(--deck-border);
  border-radius: 999px;
  background: transparent;
  color: var(--deck-muted);
  cursor: pointer;
}

.domain-explorer__panel-icon {
  display: inline-block;
  width: 1.9rem;
  height: 1.9rem;
  color: var(--deck-accent);
  margin-bottom: 0.4rem;
}

.domain-explorer__kicker {
  margin: 0 0 0.15rem;
  color: var(--deck-muted);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.domain-explorer__title {
  margin: 0 0 0.4rem;
  color: var(--deck-heading);
  font-size: 1.05rem;
}

.domain-explorer__summary {
  margin: 0;
  color: var(--deck-text);
  font-size: 0.82rem;
  line-height: 1.55;
}

.domain-card-enter-active,
.domain-card-leave-active {
  transition: opacity var(--deck-transition);
}

.domain-card-enter-active .domain-explorer__panel,
.domain-card-leave-active .domain-explorer__panel {
  transition: transform var(--deck-transition);
}

.domain-card-enter-from,
.domain-card-leave-to {
  opacity: 0;
}

.domain-card-enter-from .domain-explorer__panel,
.domain-card-leave-to .domain-explorer__panel {
  transform: translateY(0.4rem) scale(0.98);
}

@media (prefers-reduced-motion: reduce) {
  .domain-explorer__trigger,
  .domain-card-enter-active,
  .domain-card-leave-active,
  .domain-card-enter-active .domain-explorer__panel,
  .domain-card-leave-active .domain-explorer__panel {
    transition: none;
  }
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
</style>
