import { Counter, Reveal } from './ui/Primitives'

const METRICS = [
  { to: 27, suffix: '', label: 'HC studios', sub: 'Foundation to Advisory' },
  { to: 1, suffix: '', label: 'Guided client onboarding', sub: 'Context captured once, reused everywhere' },
  { to: 4, suffix: '', label: 'Export formats', sub: 'PPTX · PDF · DOCX · HTML' },
  { to: 100, suffix: '%', label: 'Sourced claims', sub: 'evidence trail on every line' },
]

/**
 * Sits directly under the hero as the first "proof" beat. Deliberately plain —
 * the numbers do the work, and each counts up once on entry.
 */
export function Metrics() {
  return (
    <section className="relative border-y border-line bg-paper-50">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <div className="grid grid-cols-2 divide-x divide-y divide-line sm:grid-cols-4 sm:divide-y-0">
          {METRICS.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.07} className="px-4 py-8 text-center sm:px-6 sm:py-10">
              <div className="text-3xl font-bold tracking-tight text-ink-900 sm:text-4xl">
                <Counter to={m.to} suffix={m.suffix} />
              </div>
              <div className="mt-1.5 text-[14px] font-semibold text-ink-700">{m.label}</div>
              <div className="mt-0.5 text-[12px] text-ink-400">{m.sub}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
