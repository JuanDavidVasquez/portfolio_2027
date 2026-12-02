import type { Ref } from 'vue'

/**
 * Makes an element drift toward the cursor on hover and spring back on leave.
 * Uses gsap.quickTo for cheap per-frame updates; skipped entirely under
 * prefers-reduced-motion since the movement itself is the whole effect.
 */
export function useMagneticHover(elRef: Ref<HTMLElement | null>, strength = 0.35) {
  let cleanup = () => {}

  onMounted(async () => {
    const el = elRef.value
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const { gsap } = await import('gsap')
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })

    function onMove(e: MouseEvent) {
      const rect = el!.getBoundingClientRect()
      const relX = e.clientX - (rect.left + rect.width / 2)
      const relY = e.clientY - (rect.top + rect.height / 2)
      xTo(relX * strength)
      yTo(relY * strength)
    }
    function onLeave() {
      xTo(0)
      yTo(0)
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    cleanup = () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  })

  onUnmounted(() => cleanup())
}
