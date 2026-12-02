<template>
  <section id="proceso" class="process">
    <div class="process__inner">
      <div class="section-eyebrow">{{ t('process.eyebrow') }}</div>
      <h2 class="section-title">{{ t('process.title') }}</h2>
      <p class="process__lead">{{ t('process.lead') }}</p>

      <div class="process__flow">
        <article v-for="(step, i) in steps" :key="step.titleKey" class="step-card">
          <div class="step-card__top">
            <span class="step-card__num">{{ String(i + 1).padStart(2, '0') }}</span>
            <span v-if="i < steps.length - 1" class="step-card__connector" />
          </div>
          <h3 class="step-card__title">{{ t(step.titleKey) }}</h3>
          <p class="step-card__desc">{{ t(step.descKey) }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useLocale()

const steps = [
  { titleKey: 'process.step1.title', descKey: 'process.step1.desc' },
  { titleKey: 'process.step2.title', descKey: 'process.step2.desc' },
  { titleKey: 'process.step3.title', descKey: 'process.step3.desc' },
  { titleKey: 'process.step4.title', descKey: 'process.step4.desc' },
  { titleKey: 'process.step5.title', descKey: 'process.step5.desc' },
]
</script>

<style scoped>
.process {
  padding: 120px 40px;
}
.process__inner {
  max-width: var(--container-max);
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
  margin: 0 0 16px 0;
  letter-spacing: -0.02em;
}
.process__lead {
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-muted);
  margin: 0 0 56px 0;
  max-width: 600px;
}

.process__flow {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}
@media (max-width: 1024px) {
  .process__flow { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 560px) {
  .process__flow { grid-template-columns: 1fr; }
}

.step-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.step-card__top {
  display: flex;
  align-items: center;
  gap: 10px;
}
.step-card__num {
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 700;
  color: var(--color-primary);
  background: rgba(59,130,246,.08);
  border: 1px solid rgba(59,130,246,.25);
  border-radius: var(--radius-full);
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.step-card__connector {
  flex: 1;
  height: 1px;
  background: linear-gradient(to right, rgba(59,130,246,.4), transparent);
}
@media (max-width: 1024px) {
  .step-card__connector { display: none; }
}

.step-card__title {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 700;
  color: var(--color-heading);
  margin: 0;
  letter-spacing: -0.01em;
}

.step-card__desc {
  font-size: 13px;
  line-height: 1.6;
  color: var(--color-muted);
  margin: 0;
}

@media (max-width: 768px) {
  .process { padding: 80px 20px; }
}
</style>
