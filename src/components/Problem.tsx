import { motion } from 'framer-motion'
import { ArrowRight, X, Check } from 'lucide-react'
import { Backdrop, Reveal, SectionHeading } from './ui/Primitives'
import { useParallax } from '../lib/parallax'

const BEFORE = [
  'Client context re-explained in every kickoff, deck and hand-off',
  'Two weeks of desk research before a single slide exists',
  'Benchmarks pasted from a PDF nobody can trace back',
  'Junior time burned reformatting output into the house template',
  'Findings that a partner cannot defend line by line in the room',
]

const AFTER = [
  'Captured once in onboarding; every studio and brief reads from it',
  'A first full draft in minutes, from the same context',
  'Benchmarks pulled from stored profiles with the source attached',
  'Export renders straight into your brand kit: PPTX, PDF, DOCX, HTML',
  'Every claim carries its evidence, so the partner can defend it',
]

export function Problem() {
  const left = useParallax<HTMLDivElement>({ distance: 60, direction: 1 })
  const right = useParallax<HTMLDivElement>({ distance: 60, direction: -1 })

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <Backdrop variant="mixed" />

      <div className="relative mx-auto max-w-shell px-5 sm:px-8">
        <SectionHeading
          eyebrow="The problem"
          title={
            <>
              Advisory work is slow in the same
              <br className="hidden sm:block" /> five places, every time.
            </>
          }
          lede="None of it is the thinking. It is the re-entry, the reformatting, and the scramble to source a number an hour before the board meeting."
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          {/* Before */}
          <motion.div ref={left.ref} style={{ y: left.y }}>
            <div className="panel h-full p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-signal-risk/30 bg-signal-risk/10">
                  <X className="h-3.5 w-3.5 text-signal-risk" />
                </span>
                <h3 className="text-[16px] font-bold text-ink-900">Without Aivora</h3>
              </div>
              <ul className="mt-5 space-y-3.5">
                {BEFORE.map((t, i) => (
                  <Reveal key={t} delay={i * 0.05}>
                    <li className="flex gap-3 text-[14.5px] leading-relaxed text-ink-500">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal-risk/60" />
                      {t}
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Connector */}
          <div className="flex items-center justify-center py-2 lg:py-0">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/30 bg-accent/10">
              <ArrowRight className="h-4 w-4 rotate-90 text-accent lg:rotate-0" />
            </div>
          </div>

          {/* After */}
          <motion.div ref={right.ref} style={{ y: right.y }}>
            <div className="relative h-full overflow-hidden rounded-2xl border border-accent/25 bg-accent/[0.05] p-6 sm:p-7">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/20 blur-[70px]"
              />
              <div className="relative flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-accent-ai/30 bg-accent-ai/12">
                  <Check className="h-3.5 w-3.5 text-accent-ai" />
                </span>
                <h3 className="text-[16px] font-bold text-ink-900">With Aivora</h3>
              </div>
              <ul className="relative mt-5 space-y-3.5">
                {AFTER.map((t, i) => (
                  <Reveal key={t} delay={i * 0.05}>
                    <li className="flex gap-3 text-[14.5px] leading-relaxed text-ink-700">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-ai" />
                      {t}
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
