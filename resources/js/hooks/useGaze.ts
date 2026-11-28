import { useEffect, useRef } from 'react'

/**
 * Oriente le regard d'un élément vers le pointeur via `--px` / `--py`
 * (souris uniquement, désactivé si l'utilisateur réduit les animations).
 */
export function useGaze<T extends SVGElement | HTMLElement>({ reach = 300 } = {}) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const element = ref.current
    const canTrack = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!element || !canTrack.matches) return

    let frame = 0
    let pointer = { x: 0, y: 0 }
    const update = () => {
      frame = 0
      const box = element.getBoundingClientRect()
      const dx = pointer.x - (box.left + box.width / 2)
      const dy = pointer.y - (box.top + box.height * 0.35)
      const distance = Math.hypot(dx, dy) || 1
      const strength = Math.min(distance / reach, 1)
      element.style.setProperty('--px', ((dx / distance) * strength).toFixed(3))
      element.style.setProperty('--py', ((dy / distance) * strength).toFixed(3))
    }
    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY }
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [reach])

  return ref
}
