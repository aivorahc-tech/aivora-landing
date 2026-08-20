import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Reveal } from './ui/Primitives'
import { LogoMark } from './AivoraLogo'
import { APP_URL, CONTACT_EMAIL } from '../lib/links'
import { useParallax } from '../lib/parallax'

export function CTA() {
  const mark = useParallax<HTMLDivElement>({ distance: 120, direction: -1 })
  const glow = useParallax<HTMLDivElement>({ distance: 200, direction: 1 })

  return (
    <section className="relative overflow-hidden border-t border-ink-500 bg-ink-900 py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-texture absolute inset-0 opacity-40" />
        <motion.div
          ref={glow.ref}
          style={{ y: glow.y }}
          className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/[0.18] blur-[150px]"
        />
        {/* Oversized watermark logomark, drifting against the scroll. */}
        <motion.div
          ref={mark.ref}
          style={{ y: mark.y }}
          className="absolute -right-16 top-1/2 -translate-y-1/2 opacity-[0.04]"
        >
          <LogoMark height={420} fill="#FFFFFF" />
        </motion.div>
      </div>

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <h2 className="text-headline font-bold text-mist-100">
            Your next engagement starts
            <br className="hidden sm:block" /> with a five-minute profile.
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mx-auto mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-mist-500">
            Free tier, no card. Capture one client, run a studio, and see what the
            output looks like before you decide anything.
          </p>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`${APP_URL}/signup`}
              className="group inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 font-semibold text-white shadow-glow transition-colors hover:bg-accent-hover"
            >
              Create your workspace
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-xl border border-ink-400 px-8 py-4 font-medium text-mist-300 transition-colors hover:border-mist-700 hover:text-mist-100"
            >
              Talk to us
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
