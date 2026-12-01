let activeFrameId: number | null = null

export function smoothScrollTo(targetId: string, offset = 92) {
  const cleanId = targetId.replace(/^#/, '')
  const element = document.getElementById(cleanId)
  if (!element) return

  if (activeFrameId !== null) {
    window.cancelAnimationFrame(activeFrameId)
    activeFrameId = null
  }

  const startY = window.scrollY
  const targetY =
    cleanId === 'hero'
      ? 0
      : Math.max(0, element.getBoundingClientRect().top + window.scrollY - offset)
  const distance = targetY - startY

  if (Math.abs(distance) < 2) return

  const duration = Math.min(580, Math.max(280, Math.abs(distance) * 0.3))
  const startTime = performance.now()

  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

  const step = (now: number) => {
    const elapsed = Math.max(0, now - startTime)
    const progress = Math.min(1, elapsed / duration)
    const eased = easeOutCubic(progress)
    window.scrollTo({
      top: startY + distance * eased,
      behavior: 'instant' as ScrollBehavior,
    })

    if (progress < 1) {
      activeFrameId = window.requestAnimationFrame(step)
    } else {
      activeFrameId = null
    }
  }

  activeFrameId = window.requestAnimationFrame(step)
}
