import { useEffect, useRef } from 'react'

// Un seul IntersectionObserver partagé par tous les éléments révélés.
let observer: IntersectionObserver | null = null

function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer?.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  )
  return observer
}

export function useReveal<T extends Element>() {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const io = getObserver()
    io.observe(element)
    return () => io.unobserve(element)
  }, [])

  return ref
}
