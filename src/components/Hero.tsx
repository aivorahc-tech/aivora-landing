import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Sparkles, ShieldCheck, Clock } from 'lucide-react'
import { BrowserFrame, Pill, Reveal } from './ui/Primitives'
import { DashboardMock } from './mock/ProductMocks'
import { usePrefersReducedMotion } from '../lib/parallax'
import { APP_URL } from '../lib/links'

/**
 * The hero's parallax is built from one scroll driver, not several:
 * `scrollYProgress` over the hero section feeds every layer at a different
 * multiplier. That keeps the layers locked in relative motion instead of
 * drifting apart at different spring rates.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: 0.4 })

  const k = reduced ? 0 : 1
  // Copy lifts and fades as the product screen takes over.
  const copyY = useTransform(p, [0, 1], [0, -120 * k])
  const copyOpacity = useTransform(p, [0, 0.65], [1, reduced ? 1 : 0])
  // The screen counter-rotates flat and rises — a "coming to meet you" tilt.
  const screenY = useTransform(p, [0, 1], [0, -40 * k])
  const screenRotate = useTransform(p, [0, 0.5], [6.5 * k, 0])
  const screenScale = useTransform(p, [0, 0.5], [0.94 + 0.06 * (1 - k), 1])
  // Background layers move fastest, so they read as furthest away.
  const gridY = useTransform(p, [0, 1], [0, 180 * k])
  const orbY = useTransform(p, [0, 1], [0, 260 * k])
  const floatA = useTransform(p, [0, 1], [0, -90 * k])
  const floatB = useTransform(p, [0, 1], [0, -150 * k])

  return (
    <section ref={ref} id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* ── Parallax backdrop ── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          style={{ y: gridY }}
          className="grid-texture absolute inset-x-0 -top-24 h-[140%] opacity-[0.55]"
        />
        <motion.div
          style={{ y: orbY }}
          className="absolute left-1/2 top-[-18rem] h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-brand/[0.14] blur-[150px]"
        />
        <motion.div
          style={{ y: orbY }}
          className="absolute -left-40 top-40 h-[26rem] w-[26rem] rounded-full bg-accent-ai/[0.08] blur-[140px]"
        />
        {/* Horizon line — grounds the composition and hides the grid's bottom edge. */}
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-white via-white/70 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-shell px-5 sm:px-8">
        <motion.div style={{ y: copyY, opacity: copyOpacity }} className="mx-auto max-w-4xl text-center">
          <Reveal>
            <Pill className="border-accent-ai/25 bg-accent-ai/10 text-accent-ai">
              <Sparkles className="h-3 w-3" />
              AI-powered human capital advisory
            </Pill>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-display font-bold">
              <span className="text-ink-900">One client context.</span>
              <br />
              <span className="text-gradient">Board-ready in minutes.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-ink-500 sm:text-lg">
              Capture the engagement once. Twenty-seven HC studios turn it into sourced,
              board-grade deliverables, exported under your brand, not a chat transcript
              you still have to rewrite.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`${APP_URL}/signup`}
                className="group inline-flex items-center gap-2 rounded-xl bg-accent px-7 py-3.5 font-semibold text-white shadow-glow transition-colors hover:bg-accent-hover"
              >
                Start free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#how"
                className="inline-flex items-center gap-2 rounded-xl border border-line-strong px-7 py-3.5 font-medium text-ink-700 transition-colors hover:border-brand/40 hover:text-ink-900"
              >
                See how it works
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-accent-ai" /> Every claim carries its source
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-accent-ai" /> Free tier, no card required
              </span>
            </div>
          </Reveal>
        </motion.div>

        {/* ── Product screen ── */}
        <motion.div
          style={{ y: screenY, rotateX: screenRotate, scale: screenScale }}
          className="relative mx-auto mt-16 max-w-4xl [perspective:1600px] [transform-style:preserve-3d]"
        >
          <BrowserFrame>
            <DashboardMock />
          </BrowserFrame>

          {/* Floating callouts, each on its own parallax rate. Hidden on small
              screens where there is no room beside the frame. */}
          <motion.div
            style={{ y: floatA }}
            className="panel absolute -left-[11rem] top-1/3 hidden w-40 p-3 shadow-panel xl:block"
          >
            <div className="text-[11px] uppercase tracking-wider text-ink-400">Turnaround</div>
            <div className="mt-0.5 text-lg font-bold text-ink-900">9 minutes</div>
            <div className="text-[11px] text-ink-400">from brief to deck</div>
          </motion.div>

          <motion.div
            style={{ y: floatB }}
            className="panel absolute -right-[11rem] bottom-1/4 hidden w-40 p-3 shadow-panel xl:block"
          >
            <div className="text-[11px] uppercase tracking-wider text-ink-400">Evidence trail</div>
            <div className="mt-0.5 text-lg font-bold text-accent-ai">100%</div>
            <div className="text-[11px] text-ink-400">of claims sourced</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
