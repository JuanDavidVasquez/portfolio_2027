<template>
  <section id="faq" class="faq">
    <div class="faq__inner">
      <div class="section-eyebrow">{{ t('faq.eyebrow') }}</div>
      <h2 class="section-title">{{ t('faq.title') }}</h2>

      <div class="faq__list">
        <div
          v-for="(item, i) in items"
          :key="item.qKey"
          class="faq-item"
          :class="{ 'faq-item--open': openIdx === i }"
        >
          <button
            class="faq-item__q"
            type="button"
            :aria-expanded="openIdx === i"
            :aria-controls="`faq-a-${i}`"
            @click="toggle(i)"
          >
            <span>{{ t(item.qKey) }}</span>
            <span class="faq-item__icon">+</span>
          </button>
          <div :id="`faq-a-${i}`" class="faq-item__a-wrap">
            <p class="faq-item__a">{{ t(item.aKey) }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useLocale()

const items = [
  { qKey: 'faq.q1.q', aKey: 'faq.q1.a' },
  { qKey: 'faq.q2.q', aKey: 'faq.q2.a' },
  { qKey: 'faq.q3.q', aKey: 'faq.q3.a' },
  { qKey: 'faq.q4.q', aKey: 'faq.q4.a' },
  { qKey: 'faq.q5.q', aKey: 'faq.q5.a' },
  { qKey: 'faq.q6.q', aKey: 'faq.q6.a' },
]

const openIdx = ref<number | null>(0)

function toggle(i: number) {
  openIdx.value = openIdx.value === i ? null : i
}
</script>

<style scoped>
.faq {
  padding: 120px 40px;
}
.faq__inner {
  max-width: 800px;
  margin: 0 auto;
}

.section-eyebrow {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--color-primary);
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 14px;
}
.section-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 900;
  color: var(--color-heading);
  margin: 0 0 48px 0;
  letter-spacing: -0.02em;
}

.faq__list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq-item {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 4px 22px;
  transition: border-color .3s ease;
}
.faq-item--open {
  border-color: rgba(59,130,246,.35);
}

.faq-item__q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  padding: 18px 0;
  cursor: pointer;
  background: transparent;
  border: 0;
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 700;
  color: var(--color-heading);
  text-align: left;
}

.faq-item__icon {
  font-family: var(--font-mono);
  font-size: 18px;
  color: var(--color-primary);
  flex-shrink: 0;
  transition: transform .3s cubic-bezier(.2,.7,.2,1);
}
.faq-item--open .faq-item__icon { transform: rotate(45deg); }

/* Height animation via grid-template-rows 0fr → 1fr (no JS height measuring needed) */
.faq-item__a-wrap {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows .3s cubic-bezier(.2,.7,.2,1);
}
.faq-item--open .faq-item__a-wrap {
  grid-template-rows: 1fr;
}

.faq-item__a {
  font-size: 14px;
  line-height: 1.7;
  color: var(--color-muted);
  margin: 0;
  padding-bottom: 18px;
  overflow: hidden;
  min-height: 0;
}

@media (max-width: 640px) {
  .faq { padding: 80px 20px; }
  .faq-item { padding: 2px 16px; }
}
</style>
