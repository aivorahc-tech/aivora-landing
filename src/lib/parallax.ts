import { useEffect, useRef, useState } from 'react'
import { useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'

/** True when the visitor asked for reduced motion — parallax collapses to nothing. */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

interface ParallaxOptions {
  /** Pixels of travel across the element's full pass through the viewport. */
  distance?: number
  /** Positive drifts down (slower than scroll), negative drifts up (faster). */
  direction?: 1 | -1
  /** Spring the output so fast flicks don't feel jittery. */
  smooth?: boolean
}

/**
 * Vertical parallax tied to one element's own progress through the viewport,
 * not to the page as a whole — so every layer starts neutral when it enters
 * and never arrives pre-offset.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>({
  distance = 80,
  direction = 1,
  smooth = true,
}: ParallaxOptions = {}) {
  const ref = useRef<T>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const travel = reduced ? 0 : distance * direction
  const raw = useTransform(scrollYProgress, [0, 1], [-travel / 2, travel / 2])
  const springed = useSpring(raw, { stiffness: 120, damping: 26, mass: 0.4 })

  return { ref, y: (smooth && !reduced ? springed : raw) as MotionValue<number>, progress: scrollYProgress }
}

/**
 * Progress of an element through the viewport, mapped to whatever range the
 * caller needs. Used for scale/opacity/rotation reveals.
 */
export function useSectionProgress<T extends HTMLElement = HTMLDivElement>(
  offset: [string, string] = ['start end', 'end start'],
) {
  const ref = useRef<T>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    // framer's offset type is a template-literal union; the callers pass valid
    // pairs and widening here keeps the call sites readable.
    offset: offset as never,
  })
  return { ref, progress: scrollYProgress }
}
