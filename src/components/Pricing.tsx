import { motion } from 'framer-motion'
import { Check, Coins, ArrowRight } from 'lucide-react'
import { Backdrop, Reveal, SectionHeading } from './ui/Primitives'
import { APP_URL, CONTACT_EMAIL } from '../lib/links'
import { cn } from '../lib/cn'
import { useParallax } from '../lib/parallax'
import { usePricing } from '../lib/pricing'

export function Pricing() {
  const rail = useParallax<HTMLDivElement>({ distance: 50, direction: -1 })
  // Plans, tiers and copy are managed from the admin dashboard and served by
  // the app's public pricing endpoint; the bundled content is the fallback.
  const { heading, lede, creditsNote, plans, creditTiers } = usePricing()

  return (
    <section id="pricing" className="relative overflow-hidden py-24 sm:py-32">
      <Backdrop variant="blue" />

      <div className="relative mx-auto max-w-shell px-5 sm:px-8">
        <SectionHeading eyebrow="Pricing" title={heading} lede={lede} />

        <div
          className={cn(
            'mt-16 grid items-start gap-5',
            plans.length === 2 ? 'lg:grid-cols-2' : plans.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
          )}
        >
          {plans.map((plan, i) => (
            <Reveal key={plan.key} delay={i * 0.08}>
              <div
                className={cn(
                  'relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 sm:p-7',
                  plan.featured
                    ? 'border-accent/40 bg-accent/[0.05] shadow-[0_30px_90px_-40px_rgba(46,125,250,0.6)] lg:-my-4 lg:py-11'
                    : 'border-line bg-white',
                )}
              >
                {plan.featured && (
                  <>
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-accent/20 blur-[80px]"
                    />
                    <span className="absolute right-5 top-5 rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-accent">
                      Most chosen
                    </span>
                  </>
                )}

                <div className="relative">
                  <h3 className="text-[16px] font-bold text-ink-900">{plan.name}</h3>
                  <p className="mt-1.5 min-h-[2.5rem] text-[13.5px] leading-relaxed text-ink-500">
                    {plan.description}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-4xl font-bold tracking-tight text-ink-900">{plan.price}</span>
                    <span className="text-[14px] text-ink-400">{plan.period}</span>
                  </div>
                  <div className="mt-1 text-[12px] text-ink-400">{plan.seats}</div>

                  <a
                    href={plan.contactSales ? `mailto:${CONTACT_EMAIL}` : `${APP_URL}/signup`}
                    className={cn(
                      'group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-[14.5px] font-semibold transition-colors',
                      plan.featured
                        ? 'bg-accent text-white shadow-glow hover:bg-accent-hover'
                        : 'border border-line-strong text-ink-900 hover:border-accent/40 hover:bg-accent/[0.06]',
                    )}
                  >
                    {plan.cta}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>

                  <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                    {plan.highlights.map(h => (
                      <li key={h} className="flex items-start gap-2.5 text-[14px] text-ink-700">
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
              <h3 className="text-[15.5px] font-bold text-ink-900">How credits work</h3>
            </div>
            <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-ink-500">{creditsNote}</p>

            <div className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {creditTiers.map(c => (
                <div key={c.tier} className="bg-white p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
                    {c.tier}
                  </div>
                  <div className="mt-1 text-lg font-bold text-ink-900">{c.cost}</div>
                  <div className="mt-1 text-[12px] leading-relaxed text-ink-400">{c.note}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
