import { useEffect } from 'react'
import Lenis from 'lenis'

/**
 * Lenis-driven smooth scrolling for the whole page.
 *
 * Two things matter here:
 *  1. Lenis hijacks the scroll position, so framer-motion's `useScroll` only
 *     stays in sync if we let Lenis run on rAF and never call native
 *     `scrollTo` ourselves — anchor clicks go through `lenis.scrollTo`.
 *  2. Anyone who asked for reduced motion gets native scrolling instead. We
 *     never instantiate Lenis for them, so there is no rAF loop at all.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      document.documentElement.classList.add('lenis-disabled')
      return
    }

    const lenis = new Lenis({
      duration: 1.05,
      // Gentle exponential ease-out: fast to respond, long to settle.
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    })

    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    // Route in-page anchors through Lenis so they ease instead of jumping.
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return
      const id = anchor.getAttribute('href')
      if (!id || id === '#') return
      const target = document.querySelector(id)
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target as HTMLElement, { offset: -80 })
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])
}
