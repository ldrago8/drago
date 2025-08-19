import { useEffect } from 'react'

export function useRevealOnScroll(options = {}) {
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      const fallbacks = document.querySelectorAll('[data-reveal]')
      fallbacks.forEach((el) => el.classList.add('in-view'))
      return
    }

    const { root = null, rootMargin = '0px 0px -10% 0px', threshold = 0.1, once = true } = options

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const target = entry.target
        if (entry.isIntersecting) {
          target.classList.add('in-view')
          if (once) observer.unobserve(target)
        } else if (!once) {
          target.classList.remove('in-view')
        }
      })
    }, { root, rootMargin, threshold })

    const elements = document.querySelectorAll('[data-reveal]')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}


