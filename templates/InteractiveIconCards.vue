<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { onSlideLeave } from '@slidev/client'

export interface InteractiveIconCardItem {
  id: string
  title: string
  summary: string
  details?: string[]
  kicker?: string
  icon?: string
  accent?: string
}

const props = withDefaults(defineProps<{
  items: InteractiveIconCardItem[]
  label?: string
  interactionHint?: string
  closeLabel?: string
}>(), {
  label: 'Interactive topics',
  interactionHint: 'Select an item to explore',
  closeLabel: 'Close details',
})

const activeId = ref<string | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
const lastTrigger = ref<HTMLButtonElement | null>(null)

const activeItem = computed(() =>
  props.items.find(item => item.id === activeId.value) ?? null,
)

async function openItem(item: InteractiveIconCardItem, event: MouseEvent) {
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
    class="interactive-icon-cards"
    :aria-label="label"
    @keydown.esc.stop.prevent="closeItem"
  >
    <p class="interactive-icon-cards__hint">
      {{ interactionHint }}
    </p>

    <div class="interactive-icon-cards__grid" role="list">
      <button
        v-for="(item, index) in items"
        :id="`interactive-trigger-${item.id}`"
        :key="item.id"
        class="interactive-icon-cards__trigger"
        type="button"
        role="listitem"
        :style="{ '--item-accent': item.accent || 'var(--deck-accent)' }"
        :aria-expanded="activeId === item.id"
        :aria-controls="`interactive-panel-${item.id}`"
        @click.stop="openItem(item, $event)"
        @keydown.enter.stop
        @keydown.space.stop
      >
        <span
          v-if="item.icon"
          class="interactive-icon-cards__icon"
          :class="item.icon"
          aria-hidden="true"
        />
        <span v-else class="interactive-icon-cards__index" aria-hidden="true">
          {{ index + 1 }}
        </span>

        <span class="interactive-icon-cards__label">
          {{ item.title }}
        </span>
      </button>
    </div>

    <Transition name="interactive-card">
      <div
        v-if="activeItem"
        class="interactive-icon-cards__overlay"
        @click.self="closeItem"
      >
        <article
          :id="`interactive-panel-${activeItem.id}`"
          class="interactive-icon-cards__panel"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="`interactive-title-${activeItem.id}`"
          :aria-describedby="`interactive-summary-${activeItem.id}`"
        >
          <button
            ref="closeButton"
            class="interactive-icon-cards__close"
            type="button"
            :aria-label="closeLabel"
            @click.stop="closeItem"
          >
            <span class="i-lucide:x" aria-hidden="true" />
          </button>

          <p v-if="activeItem.kicker" class="interactive-icon-cards__kicker">
            {{ activeItem.kicker }}
          </p>

          <h3
            :id="`interactive-title-${activeItem.id}`"
            class="interactive-icon-cards__title"
          >
            {{ activeItem.title }}
          </h3>

          <p
            :id="`interactive-summary-${activeItem.id}`"
            class="interactive-icon-cards__summary"
          >
            {{ activeItem.summary }}
          </p>

          <ul
            v-if="activeItem.details?.length"
            class="interactive-icon-cards__details"
          >
            <li v-for="detail in activeItem.details" :key="detail">
              {{ detail }}
            </li>
          </ul>
        </article>
      </div>
    </Transition>

    <span class="sr-only" aria-live="polite">
      {{ activeItem ? `${activeItem.title} opened` : '' }}
    </span>
  </section>
</template>

<style scoped>
.interactive-icon-cards {
  --local-surface: var(--deck-surface, rgba(255, 255, 255, 0.06));
  --local-surface-raised: var(--deck-surface-raised, rgba(20, 26, 34, 0.96));
  --local-text: var(--deck-text, currentColor);
  --local-muted: var(--deck-text-muted, color-mix(in srgb, currentColor 68%, transparent));
  --local-border: var(--deck-border, color-mix(in srgb, currentColor 16%, transparent));
  --local-focus: var(--deck-focus, var(--deck-accent, #60d4c8));

  position: relative;
  min-height: 18rem;
}

.interactive-icon-cards__hint {
  margin: 0 0 0.8rem;
  color: var(--local-muted);
  font-size: 0.78rem;
  letter-spacing: 0.02em;
}

.interactive-icon-cards__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
  gap: 0.8rem;
}

.interactive-icon-cards__trigger {
  display: grid;
  min-height: 7.4rem;
  place-items: center;
  gap: 0.65rem;
  padding: 1rem;
  border: 1px solid var(--local-border);
  border-radius: var(--deck-radius-md, 0.9rem);
  background: var(--local-surface);
  color: var(--local-text);
  cursor: pointer;
  transition:
    transform var(--deck-motion-fast, 160ms) var(--deck-ease, ease),
    border-color var(--deck-motion-fast, 160ms) var(--deck-ease, ease),
    background var(--deck-motion-fast, 160ms) var(--deck-ease, ease);
}

.interactive-icon-cards__trigger:hover,
.interactive-icon-cards__trigger[aria-expanded="true"] {
  transform: translateY(-0.14rem);
  border-color: var(--item-accent);
  background:
    linear-gradient(
      145deg,
      color-mix(in srgb, var(--item-accent) 14%, transparent),
      var(--local-surface)
    );
}

.interactive-icon-cards__trigger:focus-visible,
.interactive-icon-cards__close:focus-visible {
  outline: 3px solid var(--local-focus);
  outline-offset: 3px;
}

.interactive-icon-cards__icon,
.interactive-icon-cards__index {
  display: grid;
  width: 2.8rem;
  height: 2.8rem;
  place-items: center;
  color: var(--item-accent);
  font-size: 2rem;
}

.interactive-icon-cards__index {
  border: 1px solid currentColor;
  border-radius: 999px;
  font-size: 1rem;
  font-weight: 700;
}

.interactive-icon-cards__label {
  max-width: 12rem;
  text-align: center;
  font-size: 0.94rem;
  font-weight: 650;
  line-height: 1.2;
}

.interactive-icon-cards__overlay {
  position: absolute;
  z-index: 20;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: color-mix(in srgb, var(--deck-bg, #0d1117) 72%, transparent);
  backdrop-filter: blur(8px);
}

.interactive-icon-cards__panel {
  position: relative;
  width: min(34rem, 88%);
  max-height: 88%;
  overflow: auto;
  padding: 1.6rem 1.8rem 1.7rem;
  border: 1px solid var(--local-border);
  border-radius: var(--deck-radius-lg, 1.3rem);
  background: var(--local-surface-raised);
  color: var(--local-text);
  box-shadow: 0 1.2rem 3rem rgba(0, 0, 0, 0.34);
}

.interactive-icon-cards__close {
  position: absolute;
  top: 0.8rem;
  right: 0.8rem;
  display: grid;
  width: 2.25rem;
  height: 2.25rem;
  place-items: center;
  border: 1px solid var(--local-border);
  border-radius: 999px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.interactive-icon-cards__kicker {
  margin: 0 3rem 0.5rem 0;
  color: var(--deck-accent, currentColor);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.interactive-icon-cards__title {
  margin: 0 3rem 0.7rem 0;
  font-size: 1.65rem;
  line-height: 1.08;
}

.interactive-icon-cards__summary {
  margin: 0;
  color: var(--local-muted);
  font-size: 1rem;
  line-height: 1.5;
}

.interactive-icon-cards__details {
  display: grid;
  gap: 0.55rem;
  margin: 1.1rem 0 0;
  padding-inline-start: 1.15rem;
  font-size: 0.92rem;
  line-height: 1.4;
}

.interactive-card-enter-active,
.interactive-card-leave-active {
  transition:
    opacity var(--deck-motion-normal, 260ms) var(--deck-ease, ease);
}

.interactive-card-enter-active .interactive-icon-cards__panel,
.interactive-card-leave-active .interactive-icon-cards__panel {
  transition:
    transform var(--deck-motion-normal, 260ms) var(--deck-ease, ease);
}

.interactive-card-enter-from,
.interactive-card-leave-to {
  opacity: 0;
}

.interactive-card-enter-from .interactive-icon-cards__panel,
.interactive-card-leave-to .interactive-icon-cards__panel {
  transform: translateY(0.7rem) scale(0.985);
}

@media (prefers-reduced-motion: reduce) {
  .interactive-icon-cards__trigger,
  .interactive-card-enter-active,
  .interactive-card-leave-active,
  .interactive-card-enter-active .interactive-icon-cards__panel,
  .interactive-card-leave-active .interactive-icon-cards__panel {
    transition: none;
  }
}
</style>
