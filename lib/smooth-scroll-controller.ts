import type Lenis from 'lenis'

let lenisInstance: Lenis | null = null

export function setLenisInstance(lenis: Lenis | null) {
  lenisInstance = lenis
}

export function stopLenis() {
  lenisInstance?.stop()
}

export function startLenis() {
  lenisInstance?.start()
}

export function scrollToY(y: number, duration = 1.1) {
  if (lenisInstance) {
    lenisInstance.scrollTo(y, { duration })
    return
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' })
}

export function scrollToHash(hash: string) {
  const target = document.querySelector<HTMLElement>(hash)
  if (!target) return

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: 0, duration: 1.35 })
    return
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}
