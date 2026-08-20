import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { useParallax, usePrefersReducedMotion } from '../../lib/parallax'

/* ── Reveal ──────────────────────────────────────────────────────────────
   The page's single entrance animation. Everything fades up the same way at
   the same speed so the scroll never feels like a variety show. */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
  once = true,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  once?: boolean
}) {
  const reduced = usePrefersReducedMotion()
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-12% 0px -12% 0px' }}
      transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ── ParallaxLayer ───────────────────────────────────────────────────────
   Wraps any decorative element and drifts it against the scroll. */
export function ParallaxLayer({
  children,
  distance = 90,
  direction = 1,
  className,
}: {
  children: ReactNode
  distance?: number
  direction?: 1 | -1
  className?: string
}) {
  const { ref, y } = useParallax<HTMLDivElement>({ distance, direction })
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  )
}

/* ── Backdrop ────────────────────────────────────────────────────────────
   Recurring section background: blueprint grid plus two drifting colour
   orbs at different parallax rates, which is what gives the page depth. */
export function Backdrop({
  variant = 'blue',
  grid = true,
}: {
  variant?: 'blue' | 'teal' | 'mixed'
  grid?: boolean
}) {
  const a = useParallax<HTMLDivElement>({ distance: 140, direction: -1 })
  const b = useParallax<HTMLDivElement>({ distance: 220, direction: 1 })

  const orbA = variant === 'teal' ? 'bg-accent-ai/[0.10]' : 'bg-brand/[0.13]'
  const orbB = variant === 'blue' ? 'bg-brand-mid/[0.16]' : 'bg-accent-ai/[0.09]'

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {grid && (
        <div
          className="grid-texture absolute inset-0 opacity-[0.5]"
          style={{
            maskImage: 'radial-gradient(ellipse at 50% 0%, black, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, black, transparent 78%)',
          }}
        />
      )}
      <motion.div
        ref={a.ref}
        style={{ y: a.y }}
        className={cn('absolute -left-24 top-[-10%] h-[26rem] w-[26rem] rounded-full blur-[130px]', orbA)}
      />
      <motion.div
        ref={b.ref}
        style={{ y: b.y }}
        className={cn('absolute -right-32 bottom-[-15%] h-[30rem] w-[30rem] rounded-full blur-[150px]', orbB)}
      />
    </div>
  )
}

/* ── SectionHeading ──────────────────────────────────────────────────── */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = 'center',
  className,
}: {
  eyebrow: string
  title: ReactNode
  lede?: ReactNode
  align?: 'center' | 'left'
  className?: string
}) {
  return (
    <div className={cn(align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl', className)}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-3 text-headline font-bold text-ink-900">{title}</h2>
      </Reveal>
      {lede && (
        <Reveal delay={0.12}>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-500">{lede}</p>
        </Reveal>
      )}
    </div>
  )
}

/* ── Counter ─────────────────────────────────────────────────────────────
   Counts up once when scrolled into view. Springs the value rather than
   stepping it so the last digits settle instead of snapping. */
export function Counter({
  to,
  suffix = '',
  prefix = '',
  decimals = 0,
  className,
}: {
  to: number
  suffix?: string
  prefix?: string
  decimals?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20% 0px' })
  const reduced = usePrefersReducedMotion()

  const value = useMotionValue(0)
  const spring = useSpring(value, { stiffness: 62, damping: 20, mass: 0.8 })
  const text = useTransform(spring, latest =>
    prefix + latest.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suffix,
  )

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      value.jump(to)
      return
    }
    value.set(to)
  }, [inView, reduced, to, value])

  return (
    <span ref={ref} className={className}>
      <motion.span>{text}</motion.span>
    </span>
  )
}

/* ── BrowserFrame ────────────────────────────────────────────────────────
   Chrome around every product demo, so a mock always reads as a screenshot
   of the app rather than as decoration invented for the marketing page. */
export function BrowserFrame({
  url = 'app.aivorahc.com',
  children,
  className,
  tint = 'blue',
}: {
  url?: string
  children: ReactNode
  className?: string
  tint?: 'blue' | 'teal' | 'none'
}) {
  const glow =
    tint === 'teal'
      ? 'shadow-[0_28px_70px_-30px_rgba(15,156,130,0.30)]'
      : tint === 'blue'
        ? 'shadow-[0_28px_70px_-30px_rgba(23,95,204,0.30)]'
        : 'shadow-panel'

  return (
    <div className={cn('overflow-hidden rounded-2xl border border-ink-900/[0.12] bg-white ring-1 ring-ink-900/[0.03]', glow, className)}>
      <div className="flex items-center gap-3 border-b border-line-strong bg-paper-100 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E0645F]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E0A94E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#5FBE85]" />
        </div>
        <div className="mx-auto flex items-center gap-2 rounded-md border border-line bg-white px-3 py-1 text-[12px] text-ink-400">
          <svg viewBox="0 0 24 24" className="h-3 w-3 text-accent-ai" fill="none" stroke="currentColor" strokeWidth="2.4">
            <rect x="4" y="10" width="16" height="10" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
          {url}
        </div>
      </div>
      {children}
    </div>
  )
}

/* ── Pill ────────────────────────────────────────────────────────────── */
export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[12px] font-semibold',
        className,
      )}
    >
      {children}
    </span>
  )
}
