import { motion } from 'framer-motion'
import { FileText, Palette, ShieldCheck, Layers, Quote } from 'lucide-react'
import { Backdrop, Reveal, SectionHeading, Pill } from './ui/Primitives'
import { useParallax } from '../lib/parallax'
import { cn } from '../lib/cn'

/* ── Page previews ───────────────────────────────────────────────────────
   Three pages from the same deck, stacked and drifting at different rates so
   the pile reads as depth rather than as a flat collage. */

function PageCover() {
  return (
    <div className="flex h-full flex-col justify-between bg-gradient-to-br from-ink-700 to-ink-900 p-5">
      <div className="h-1 w-10 rounded-full bg-accent" />
      <div>
        <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
          Meridian Gulf Holdings
        </div>
        <div className="mt-2 text-[15px] font-bold leading-tight text-mist-100">
          Succession &amp; Leadership
          <br />
          Bench Review
        </div>
        <div className="mt-2 text-[9px] text-mist-700">Board submission · Q3 2026</div>
      </div>
      <div className="flex items-center justify-between text-[8px] text-mist-700">
        <span>Prepared by your firm</span>
        <span className="h-3 w-8 rounded-sm bg-mist-700/30" />
      </div>
    </div>
  )
}

function PageFindings() {
  return (
    <div className="h-full bg-ink-800 p-5">
      <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-mist-700">
        02 · Key findings
      </div>
      <div className="mt-3 space-y-2.5">
        {[
          ['Bench coverage at 31%', '27 pts below peer median'],
          ['12 of 40 critical roles unbacked', 'three are country MDs'],
          ['Leadership trust index 61', 'down 7 points year on year'],
        ].map(([h, s]) => (
          <div key={h} className="border-l-2 border-accent/50 pl-2.5">
            <div className="text-[10px] font-semibold text-mist-100">{h}</div>
            <div className="text-[9px] text-mist-700">{s}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-1">
        {[100, 82, 91, 68].map((w, i) => (
          <div key={i} className="h-1 rounded-full bg-ink-500" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="mt-3 flex items-center gap-1 text-[8px] text-accent/70">
        <Quote className="h-2 w-2" /> engagement-survey-2023.pdf · p.14
      </div>
    </div>
  )
}

function PageRoadmap() {
  return (
    <div className="h-full bg-ink-800 p-5">
      <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-mist-700">
        05 · Roadmap
      </div>
      <div className="mt-4 space-y-3">
        {[
          ['0–3 mo', 'Nine-box calibration', 'bg-accent'],
          ['3–9 mo', 'HiPo acceleration', 'bg-accent-ai'],
          ['9–18 mo', 'MD transition plan', 'bg-[#A78BFA]'],
        ].map(([ph, txt, tone], i) => (
          <div key={ph} className="flex items-center gap-2">
            <span className="w-11 shrink-0 font-mono text-[8px] text-mist-700">{ph}</span>
            <div className="h-1.5 flex-1 rounded-full bg-ink-500">
              <div className={cn('h-full rounded-full', tone)} style={{ width: `${45 + i * 22}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-1.5">
        {['9', '12', '40'].map((n, i) => (
          <div key={i} className="rounded border border-ink-500 bg-ink-900/60 p-1.5 text-center">
            <div className="text-[11px] font-bold text-mist-100">{n}</div>
            <div className="text-[7px] text-mist-700">{['ready', 'at risk', 'roles'][i]}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

const ANATOMY = [
  { icon: Layers, title: 'Structured, not conversational', body: 'Executive summary, findings, maturity or benchmark view, recommendations, phased roadmap. The same skeleton every time, so a reviewer knows where to look.' },
  { icon: Quote, title: 'Sourced line by line', body: 'Each claim links back to the evidence it came from — a survey page, a benchmark profile, a row in the org chart. Anything ungrounded is flagged rather than filled in.' },
  { icon: Palette, title: 'Rendered in your brand', body: 'The Brand Workspace holds logo, colours and type. Export pushes the deliverable through it, so nothing arrives looking like a tool made it.' },
  { icon: FileText, title: 'Three formats, one click', body: 'PPTX for the room, PDF for the pack, DOCX when legal wants to redline it. Enterprise strips every Aivora mark for white-label delivery.' },
]

export function Deliverable() {
  const a = useParallax<HTMLDivElement>({ distance: 40, direction: -1 })
  const b = useParallax<HTMLDivElement>({ distance: 74, direction: -1 })
  const c = useParallax<HTMLDivElement>({ distance: 108, direction: -1 })

  return (
    <section
      id="deliverable"
      className="relative overflow-hidden border-y border-ink-500 bg-ink-900 py-24 sm:py-32"
    >
      <Backdrop variant="mixed" />

      <div className="relative mx-auto max-w-shell px-5 sm:px-8">
        <SectionHeading
          eyebrow="The output"
          title="What actually lands on the board table."
          lede="Not a wall of chat text. A structured document your partner can defend line by line, in the format the client expects."
        />

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Fanned pages.
              Positioning lives on the outer div and the animated `y` + `rotate`
              live on the motion child: framer writes `style.transform`
              wholesale, so a Tailwind `-rotate-6` or `-translate-x-1/2` on the
              same element would be silently overwritten. */}
          <div className="relative mx-auto h-[23rem] w-full max-w-xl sm:h-[26rem]">
            <div className="absolute left-0 top-12 z-10">
              <motion.div
                ref={a.ref}
                style={{ y: a.y, rotate: -7 }}
                className="h-56 w-36 overflow-hidden rounded-xl border border-ink-400 shadow-panel sm:h-64 sm:w-44"
              >
                <PageCover />
              </motion.div>
            </div>

            <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2">
              <motion.div
                ref={b.ref}
                style={{ y: b.y }}
                className="h-56 w-36 overflow-hidden rounded-xl border border-ink-400 shadow-panel sm:h-64 sm:w-44"
              >
                <PageFindings />
              </motion.div>
            </div>

            <div className="absolute right-0 top-16 z-30">
              <motion.div
                ref={c.ref}
                style={{ y: c.y, rotate: 7 }}
                className="h-56 w-36 overflow-hidden rounded-xl border border-accent/30 shadow-[0_30px_90px_-30px_rgba(46,125,250,0.55)] sm:h-64 sm:w-44"
              >
                <PageRoadmap />
              </motion.div>
            </div>

            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-20 bg-gradient-to-t from-ink-900 to-transparent"
            />
          </div>

          {/* Anatomy */}
          <div>
            <div className="flex flex-wrap gap-2">
              <Pill className="border-accent/25 bg-accent/10 text-accent">PPTX</Pill>
              <Pill className="border-accent/25 bg-accent/10 text-accent">PDF</Pill>
              <Pill className="border-accent/25 bg-accent/10 text-accent">DOCX</Pill>
              <Pill className="border-accent-ai/25 bg-accent-ai/10 text-accent-ai">
                <ShieldCheck className="h-3 w-3" /> Sourced
              </Pill>
            </div>

            <div className="mt-7 space-y-6">
              {ANATOMY.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.07}>
                  <div className="flex gap-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-ink-400 bg-ink-600">
                      <item.icon className="h-4 w-4 text-accent" />
                    </span>
                    <div>
                      <h3 className="text-[14.5px] font-bold text-mist-100">{item.title}</h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-mist-500">{item.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
