import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'
import { Building2, Target, Sparkles, Download } from 'lucide-react'
import { Backdrop, BrowserFrame, SectionHeading } from './ui/Primitives'
import { OnboardingMock, BriefMock, StudioRunMock, DeliverableMock } from './mock/ProductMocks'
import { cn } from '../lib/cn'

interface Step {
  num: string
  icon: typeof Building2
  title: string
  desc: string
  detail: string[]
  mock: ReactNode
  url: string
}

const STEPS: Step[] = [
  {
    num: '01',
    icon: Building2,
    title: 'Capture the client once',
    desc: 'Five structured steps take the engagement from a blank page to a reusable client profile: organisation, priorities, workforce context, evidence, review.',
    detail: ['Autosaves as you go', 'Uploads become searchable evidence', 'Read by all 27 studios'],
    mock: <OnboardingMock />,
    url: 'app.aivorahc.com/onboarding',
  },
  {
    num: '02',
    icon: Target,
    title: 'Frame the challenge',
    desc: 'The Challenge Brief turns a messy client ask into a scoped problem: domains, questions, constraints, and the outputs the board actually wants.',
    detail: ['Pre-filled from the client profile', 'Seven guided steps', 'Routes to the right studios'],
    mock: <BriefMock />,
    url: 'app.aivorahc.com/challenge-brief',
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'Run the studios',
    desc: 'Each studio inherits the full context and drafts against your evidence, never a blank prompt. You watch it reason, and you can see where every number came from.',
    detail: ['Benchmarks from stored peer profiles', 'Claims linked to source documents', 'Ungrounded points flagged, not invented'],
    mock: <StudioRunMock />,
    url: 'app.aivorahc.com/studio/succession',
  },
  {
    num: '04',
    icon: Download,
    title: 'Ship it under your brand',
    desc: 'Out comes a structured deliverable: summary, findings, maturity view, recommendations and a phased roadmap, all rendered through your brand kit and ready for the room.',
    detail: ['PPTX, PDF, DOCX and HTML', 'Your logo, colours and fonts', 'White-label on Enterprise'],
    mock: <DeliverableMock />,
    url: 'app.aivorahc.com/exports',
  },
]

/** One scroll panel. Reports itself as active when it crosses the viewport middle. */
function StepPanel({
  step,
  index,
  onActive,
}: {
  step: Step
  index: number
  onActive: (i: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' })

  useEffect(() => {
    if (inView) onActive(index)
  }, [inView, index, onActive])

  return (
    <div ref={ref} className="lg:min-h-[62vh] lg:py-[4vh] lg:first:pt-0">
      {/* Mobile-only heading — the sticky rail that carries this on desktop is hidden. */}
      <div className="mb-5 lg:hidden">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
            <step.icon className="h-4 w-4 text-accent" />
          </span>
          <span className="font-mono text-[12px] text-ink-400">{step.num}</span>
        </div>
        <h3 className="mt-3 text-title font-bold text-ink-900">{step.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-500">{step.desc}</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-15% 0px -15% 0px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <BrowserFrame url={step.url} tint={index === 3 ? 'teal' : 'blue'}>
          {step.mock}
        </BrowserFrame>
      </motion.div>
    </div>
  )
}

export function HowItWorks() {
  const [active, setActive] = useState(0)

  // No `overflow-hidden` on the section: it would become the scrollport for
  // `position: sticky` and the rail below would never pin. Backdrop clips its
  // own orbs instead.
  return (
    <section id="how" className="relative border-y border-line bg-paper-100 py-24 sm:py-32">
      <Backdrop variant="blue" />

      <div className="relative mx-auto max-w-shell px-5 sm:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="Four steps. One thread of context."
          lede="Follow a single engagement, Meridian Gulf Holdings with 4,200 people across the GCC, from an empty workspace to a deck the board can interrogate."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
          {/* ── Sticky rail (desktop) ── */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <ol className="space-y-1">
                {STEPS.map((s, i) => {
                  const on = i === active
                  return (
                    <li key={s.num}>
                      <div
                        className={cn(
                          'relative rounded-xl border p-4 transition-all duration-500',
                          on
                            ? 'border-accent/30 bg-accent/[0.06]'
                            : 'border-transparent opacity-45 hover:opacity-70',
                        )}
                      >
                        {on && (
                          <motion.span
                            layoutId="how-marker"
                            className="absolute left-0 top-4 h-[calc(100%-2rem)] w-0.5 rounded-full bg-accent"
                            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
                          />
                        )}
                        <div className="flex items-center gap-2.5">
                          <span
                            className={cn(
                              'flex h-8 w-8 items-center justify-center rounded-lg border transition-colors',
                              on ? 'border-accent/40 bg-accent/15' : 'border-line-strong bg-paper-100',
                            )}
                          >
                            <s.icon className={cn('h-4 w-4', on ? 'text-accent' : 'text-ink-400')} />
                          </span>
                          <span className="font-mono text-[12px] text-ink-400">{s.num}</span>
                        </div>

                        <h3
                          className={cn(
                            'mt-3 text-[16px] font-bold transition-colors',
                            on ? 'text-ink-900' : 'text-ink-500',
                          )}
                        >
                          {s.title}
                        </h3>

                        {/* Body copy only for the active step — keeps the rail short. */}
                        <motion.div
                          initial={false}
                          animate={{ height: on ? 'auto' : 0, opacity: on ? 1 : 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{s.desc}</p>
                          <ul className="mt-3 space-y-1.5">
                            {s.detail.map(d => (
                              <li key={d} className="flex items-center gap-2 text-[13px] text-ink-400">
                                <span className="h-1 w-1 rounded-full bg-accent-ai" />
                                {d}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>

          {/* ── Scrolling panels ── */}
          <div className="space-y-14 lg:space-y-0">
            {STEPS.map((s, i) => (
              <StepPanel key={s.num} step={s} index={i} onActive={setActive} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
