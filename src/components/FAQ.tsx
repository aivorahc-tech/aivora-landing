import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { Reveal, SectionHeading } from './ui/Primitives'
import { FAQS } from '../lib/content'
import { cn } from '../lib/cn'

export function FAQ() {
  // Single-open accordion: -1 means everything is collapsed.
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Questions"
          title="The things advisors actually ask."
          lede="Mostly about where the numbers come from, and whether the output survives contact with a board."
        />

        <div className="mt-12 divide-y divide-ink-500 border-y border-ink-500">
          {FAQS.map((f, i) => {
            const on = i === open
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <div>
                  <button
                    type="button"
                    onClick={() => setOpen(on ? -1 : i)}
                    aria-expanded={on}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  >
                    <span
                      className={cn(
                        'text-[15px] font-semibold transition-colors',
                        on ? 'text-accent' : 'text-mist-100',
                      )}
                    >
                      {f.q}
                    </span>
                    <Plus
                      className={cn(
                        'mt-0.5 h-4 w-4 shrink-0 transition-transform duration-300',
                        on ? 'rotate-45 text-accent' : 'text-mist-700',
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        key="body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-10 text-[14px] leading-relaxed text-mist-500">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
