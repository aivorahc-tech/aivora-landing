import { motion } from 'framer-motion'
import { Check, Coins, ArrowRight } from 'lucide-react'
import { Backdrop, Reveal, SectionHeading } from './ui/Primitives'
import { PLANS } from '../lib/content'
import { APP_URL, CONTACT_EMAIL } from '../lib/links'
import { cn } from '../lib/cn'
import { useParallax } from '../lib/parallax'

const CREDIT_TIERS = [
  { tier: 'Foundation', cost: 'Free', note: 'HC Framework, Document & Brand Workspace' },
  { tier: 'Professional', cost: '5 credits', note: 'Strategy, Maturity, Benchmarking, Workforce Planning…' },
  { tier: 'Enterprise', cost: '10 credits', note: 'Succession, HiPo, Total Rewards, Mobility…' },
  { tier: 'Advisory', cost: '15 credits', note: 'Deck, Playbook and Infographic Studio' },
]

export function Pricing() {
  const rail = useParallax<HTMLDivElement>({ distance: 50, direction: -1 })

  return (
    <section id="pricing" className="relative overflow-hidden py-24 sm:py-32">
      <Backdrop variant="blue" />

      <div className="relative mx-auto max-w-shell px-5 sm:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Start free. Pay when it earns its keep."
          lede="Every plan includes the full onboarding, Challenge Brief and Document Workspace. What changes is how many studios you can reach and how many runs you get."
        />

        <div className="mt-16 grid items-start gap-5 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.key} delay={i * 0.08}>
              <div
                className={cn(
                  'relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 sm:p-7',
                  plan.featured
                    ? 'border-accent/40 bg-accent/[0.05] shadow-[0_30px_90px_-40px_rgba(46,125,250,0.6)] lg:-my-4 lg:py-11'
                    : 'border-ink-500 bg-ink-600/50',
                )}
              >
                {plan.featured && (
                  <>
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent/20 blur-[80px]"
                    />
                    <span className="absolute right-5 top-5 rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
                      Most chosen
                    </span>
                  </>
                )}

                <div className="relative">
                  <h3 className="text-[15px] font-bold text-mist-100">{plan.name}</h3>
                  <p className="mt-1.5 min-h-[2.5rem] text-[12.5px] leading-relaxed text-mist-500">
                    {plan.description}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-4xl font-bold tracking-tight text-mist-100">{plan.price}</span>
                    <span className="text-[13px] text-mist-700">{plan.period}</span>
                  </div>
                  <div className="mt-1 text-[11px] text-mist-700">{plan.seats}</div>

                  <a
                    href={plan.key === 'enterprise' ? `mailto:${CONTACT_EMAIL}` : `${APP_URL}/signup`}
                    className={cn(
                      'group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-[13.5px] font-semibold transition-colors',
                      plan.featured
                        ? 'bg-accent text-white shadow-glow hover:bg-accent-hover'
                        : 'border border-ink-400 text-mist-100 hover:border-accent/40 hover:bg-accent/[0.06]',
                    )}
                  >
                    {plan.cta}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>

                  <ul className="mt-6 space-y-2.5 border-t border-ink-500 pt-5">
                    {plan.highlights.map(h => (
                      <li key={h} className="flex items-start gap-2.5 text-[13px] text-mist-300">
                        <Check
                          className={cn(
                            'mt-0.5 h-3.5 w-3.5 shrink-0',
                            plan.featured ? 'text-accent' : 'text-accent-ai',
                          )}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* How credits work — the part every pricing page forgets to explain. */}
        <motion.div ref={rail.ref} style={{ y: rail.y }} className="mt-14">
          <div className="panel p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Coins className="h-4 w-4 text-accent" />
              <h3 className="text-[14.5px] font-bold text-mist-100">How credits work</h3>
            </div>
            <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-mist-500">
              Running a studio spends credits from your monthly allocation. Heavier studios cost more
              because they read more evidence and produce more. Top up any time — unused allocation
              does not roll over.
            </p>

            <div className="mt-5 grid gap-px overflow-hidden rounded-xl border border-ink-500 bg-ink-500 sm:grid-cols-2 lg:grid-cols-4">
              {CREDIT_TIERS.map(c => (
                <div key={c.tier} className="bg-ink-800 p-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-mist-700">
                    {c.tier}
                  </div>
                  <div className="mt-1 text-lg font-bold text-mist-100">{c.cost}</div>
                  <div className="mt-1 text-[11px] leading-relaxed text-mist-700">{c.note}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
