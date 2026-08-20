import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Coins } from 'lucide-react'
import { Backdrop, Reveal, SectionHeading } from './ui/Primitives'
import { STUDIOS, STUDIO_CATEGORIES, TIER_STYLES } from '../lib/content'
import { cn } from '../lib/cn'

/** Two counter-scrolling name bands — a glance at the full catalogue before the grid. */
function Marquee() {
  const half = Math.ceil(STUDIOS.length / 2)
  const rows = [STUDIOS.slice(0, half), STUDIOS.slice(half)]

  return (
    <div className="fade-x space-y-3 py-2">
      {rows.map((row, r) => (
        <div key={r} className="flex overflow-hidden">
          <div
            className={cn(
              'flex shrink-0 gap-3 pr-3',
              r === 0 ? 'animate-marquee' : 'animate-marquee-slow',
            )}
            style={r === 1 ? { animationDirection: 'reverse' } : undefined}
          >
            {/* Duplicated so the -50% translate loops seamlessly. */}
            {[...row, ...row].map((s, i) => (
              <span
                key={`${s.name}-${i}`}
                className="whitespace-nowrap rounded-full border border-ink-500 bg-ink-600/50 px-4 py-2 text-[13px] text-mist-500"
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export function Studios() {
  const [cat, setCat] = useState('All')

  const shown = useMemo(
    () => (cat === 'All' ? STUDIOS : STUDIOS.filter(s => s.category === cat)),
    [cat],
  )

  return (
    <section id="studios" className="relative overflow-hidden py-24 sm:py-32">
      <Backdrop variant="teal" grid={false} />

      <div className="relative mx-auto max-w-shell px-5 sm:px-8">
        <SectionHeading
          eyebrow="The catalogue"
          title="Twenty-seven studios, not twenty-seven prompts."
          lede="Each one is a structured engagement with its own inputs, method and output shape. Filter by discipline to see exactly what ships today."
        />

        <div className="mt-12">
          <Marquee />
        </div>

        {/* Category filter */}
        <Reveal>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {STUDIO_CATEGORIES.map(c => {
              const on = c === cat
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  aria-pressed={on}
                  className={cn(
                    'relative rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors',
                    on ? 'text-white' : 'text-mist-500 hover:text-mist-300',
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="studio-filter"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">
                    {c}
                    {c !== 'All' && (
                      <span className={cn('ml-1.5 text-[10px]', on ? 'text-white/70' : 'text-mist-700')}>
                        {STUDIOS.filter(s => s.category === c).length}
                      </span>
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <motion.div layout className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((s, i) => (
              <motion.article
                layout
                key={s.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.34, delay: Math.min(i * 0.02, 0.2), ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col rounded-xl border border-ink-500 bg-ink-600/50 p-4 transition-colors hover:border-accent/30 hover:bg-ink-600"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[14px] font-bold leading-snug text-mist-100 transition-colors group-hover:text-accent">
                    {s.name}
                  </h3>
                  <span
                    className={cn(
                      'shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold',
                      TIER_STYLES[s.tier],
                    )}
                  >
                    {s.tier}
                  </span>
                </div>

                <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-mist-500">{s.description}</p>

                <div className="mt-3 flex items-center justify-between border-t border-ink-500 pt-2.5">
                  <span className="text-[10px] uppercase tracking-wider text-mist-700">{s.category}</span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-mist-500">
                    <Coins className="h-3 w-3 text-accent/70" />
                    {s.credits === 0 ? 'Free to run' : `${s.credits} credits`}
                  </span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal>
          <p className="mt-8 text-center text-[13px] text-mist-700">
            Showing {shown.length} of {STUDIOS.length} studios
            {cat !== 'All' && (
              <>
                {' '}in{' '}
                <button
                  type="button"
                  onClick={() => setCat('All')}
                  className="font-semibold text-accent hover:text-accent-hover"
                >
                  {cat} — show all
                </button>
              </>
            )}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
