import { motion } from 'framer-motion'
import {
  Building2, Check, ChevronRight, FileText, Sparkles, Users, Target,
  BarChart3, ShieldCheck, Quote, Download, Presentation, FileType2, Code2,
} from 'lucide-react'
import { cn } from '../../lib/cn'

/**
 * Faithful, static reconstructions of the real product screens.
 *
 * These are deliberately not screenshots: they stay sharp at any width, adapt
 * to dark backgrounds, and animate on scroll. The data shown is one coherent
 * worked example — Meridian Gulf Holdings, a fictional GCC client — carried
 * across every mock so the visitor follows a single engagement end to end.
 */

/* ── Shared bits ─────────────────────────────────────────────────────── */

/**
 * Every benchmark number in these mocks comes from the fictional Meridian Gulf
 * worked example. Anywhere one is on screen this badge has to be too, so a
 * visitor never reads a demo figure as a real peer statistic.
 */
function IllustrativeBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md border border-line-strong bg-paper-100 px-1.5 py-0.5',
        'font-mono text-[10px] font-medium uppercase tracking-wider text-ink-400',
        className,
      )}
    >
      Illustrative example
    </span>
  )
}


function Field({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <div className="text-[11px] font-bold uppercase tracking-wider text-ink-400">{label}</div>
      <div
        className={cn(
          'mt-1 rounded-lg border px-3 py-2 text-[14px]',
          accent
            ? 'border-accent/30 bg-accent/[0.07] text-ink-900'
            : 'border-line-strong bg-white text-ink-700',
        )}
      >
        {value}
      </div>
    </div>
  )
}

function Chip({ children, on }: { children: React.ReactNode; on?: boolean }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] font-medium',
        on
          ? 'border-accent/40 bg-accent/10 text-accent'
          : 'border-line-strong bg-paper-50 text-ink-400',
      )}
    >
      {on && <Check className="h-3 w-3" />}
      {children}
    </span>
  )
}

/* ── 1. Onboarding — the guided client profile ───────────────────────── */

const ONBOARDING_STEPS = ['Organisation', 'Priorities', 'Workforce', 'Evidence', 'Review']

export function OnboardingMock() {
  return (
    <div className="bg-white p-5 sm:p-6">
      {/* Stepper */}
      <div className="flex items-center gap-2">
        {ONBOARDING_STEPS.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold',
                i < 2
                  ? 'border-accent-ai/40 bg-accent-ai/15 text-accent-ai'
                  : i === 2
                    ? 'border-accent bg-accent text-white'
                    : 'border-line-strong bg-paper-100 text-ink-400',
              )}
            >
              {i < 2 ? <Check className="h-3 w-3" /> : i + 1}
            </div>
            {i < ONBOARDING_STEPS.length - 1 && (
              <div className={cn('h-px flex-1', i < 2 ? 'bg-accent-ai/40' : 'bg-line')} />
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[11px] text-ink-400">
        <span>Step 2 of 3 · Workforce context</span>
        <span className="text-accent-ai">Autosaved</span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Field label="Client" value="Meridian Gulf Holdings" accent />
        <Field label="Industry" value="Financial Services" />
        <Field label="Region" value="GCC: UAE, KSA, Qatar" />
        <Field label="Headcount" value="4,200 across 6 entities" />
      </div>

      <div className="mt-5">
        <div className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
          Top HC priorities
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <Chip on>Succession risk</Chip>
          <Chip on>Emiratisation targets</Chip>
          <Chip on>Leadership bench</Chip>
          <Chip>Total rewards</Chip>
          <Chip>Hybrid policy</Chip>
          <Chip>DEI reporting</Chip>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-accent-ai/25 bg-accent-ai/[0.06] p-3">
        <div className="flex items-start gap-2.5">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent-ai" />
          <p className="text-[13px] leading-relaxed text-ink-700">
            <span className="font-semibold text-accent-ai">Context saved.</span> All 27 studios and
            every Challenge Brief will now open pre-populated with this profile. You never retype it.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ── 2. Challenge Brief — framing the engagement ─────────────────────── */

export function BriefMock() {
  return (
    <div className="bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-accent" />
          <span className="text-[14px] font-semibold text-ink-900">Challenge Brief</span>
        </div>
        <span className="rounded-full border border-line-strong bg-paper-100 px-2 py-0.5 text-[11px] text-ink-500">
          Step 3 of 4
        </span>
      </div>

      <div className="mt-4 rounded-xl border border-line-strong bg-paper-50 p-3">
        <div className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
          The challenge
        </div>
        <p className="mt-1.5 text-[14px] leading-relaxed text-ink-700">
          “Twelve of our top 40 leadership roles have no ready successor, and three country MDs
          reach retirement within 18 months. The board wants a defensible bench plan before Q3.”
        </p>
        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-ink-400">
          <Building2 className="h-3 w-3" />
          Pre-filled from Meridian Gulf Holdings
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
            HC domains
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Chip on>Succession</Chip>
            <Chip on>Leadership</Chip>
            <Chip on>HiPo</Chip>
            <Chip>Rewards</Chip>
          </div>
        </div>
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
            Desired outputs
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Chip on>Board deck</Chip>
            <Chip on>9-box grid</Chip>
            <Chip on>Roadmap</Chip>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-line-strong bg-paper-100 px-3 py-2.5">
        <div className="flex items-center gap-2 text-[13px] text-ink-500">
          <FileText className="h-3.5 w-3.5" />
          4 evidence files attached
        </div>
        <span className="flex items-center gap-1 text-[13px] font-semibold text-accent">
          Route to studios <ChevronRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  )
}

/* ── 3. Studio run — AI drafting with an evidence trail ──────────────── */

const RUN_LINES = [
  { t: 'Reading client profile: 4,200 employees, 6 entities, GCC', done: true },
  { t: 'Parsing evidence: 2023 engagement survey, org chart, grade structure', done: true },
  { t: 'Scoring bench strength across 40 critical roles', done: true },
  { t: 'Benchmarking against Financial Services · Global · 1000+', done: true },
  { t: 'Drafting recommendations and 3-phase roadmap', done: false },
]

export function StudioRunMock() {
  return (
    <div className="bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#6D4AC7]/25 bg-[#6D4AC7]/[0.08]">
            <Users className="h-3.5 w-3.5 text-[#6D4AC7]" />
          </span>
          <div>
            <div className="text-[14px] font-semibold text-ink-900">Succession Planning</div>
            <div className="text-[11px] text-ink-400">Enterprise studio · 10 credits</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-ai/30 bg-accent-ai/10 px-2.5 py-1 text-[12px] font-semibold text-accent-ai">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-ai opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-ai" />
          </span>
          Running
        </span>
      </div>

      <div className="mt-4 space-y-2">
        {RUN_LINES.map((l, i) => (
          <motion.div
            key={l.t}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12 * i, duration: 0.4 }}
            className="flex items-start gap-2.5"
          >
            {l.done ? (
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-ai" />
            ) : (
              <span className="mt-1 h-3 w-3 shrink-0 animate-spin rounded-full border border-accent/30 border-t-accent" />
            )}
            <span className={cn('text-[13px]', l.done ? 'text-ink-500' : 'text-ink-700')}>{l.t}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-line-strong bg-paper-50 p-3">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-400">
          <Quote className="h-3 w-3" /> Evidence trail
          <IllustrativeBadge className="ml-auto" />
        </div>
        <div className="mt-2 space-y-1.5">
          {[
            ['Bench coverage 31% vs 58% peer median', 'Benchmark · FS Global 1000+'],
            ['12 of 40 critical roles unbacked', 'org-chart-2026.xlsx · sheet 2'],
            ['Leadership trust index 61 (−7 YoY)', 'engagement-survey-2023.pdf · p.14'],
          ].map(([claim, src]) => (
            <div key={claim} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <span className="text-[13px] text-ink-700">{claim}</span>
              <span className="font-mono text-[11px] text-accent/80">{src}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── 4. Deliverable — what actually lands on the board table ─────────── */

const MATURITY = [
  { dim: 'Succession', score: 2, target: 4 },
  { dim: 'Leadership', score: 3, target: 4 },
  { dim: 'Talent acq.', score: 4, target: 4 },
  { dim: 'Rewards', score: 3, target: 4 },
  { dim: 'Learning', score: 2, target: 3 },
]

const HEAT = ['bg-signal-risk', 'bg-signal-risk', 'bg-signal-warn', 'bg-accent', 'bg-signal-ok']

export function DeliverableMock() {
  return (
    <div className="bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-accent">
            Meridian Gulf Holdings
          </div>
          <div className="mt-0.5 text-[16px] font-bold text-ink-900">
            Succession &amp; Leadership Bench Review
          </div>
          <div className="mt-0.5 text-[11px] text-ink-400">
            Board submission · Q3 2026 · Prepared by your firm
          </div>
        </div>
        <span className="shrink-0 rounded-lg border border-line-strong bg-paper-100 px-2 py-1 text-[11px] text-ink-500">
          Your brand kit
        </span>
      </div>

      <div className="mt-3 flex justify-end">
        <IllustrativeBadge />
      </div>

      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        {[
          { k: 'Bench coverage', v: '31%', d: 'vs 58% peer median', tone: 'text-signal-risk' },
          { k: 'Roles at risk', v: '12', d: 'of 40 critical roles', tone: 'text-signal-warn' },
          { k: 'Ready now', v: '9', d: 'HiPos identified', tone: 'text-signal-ok' },
        ].map(m => (
          <div key={m.k} className="rounded-xl border border-line-strong bg-paper-50 p-3">
            <div className="text-[11px] uppercase tracking-wider text-ink-400">{m.k}</div>
            <div className={cn('mt-1 text-xl font-bold', m.tone)}>{m.v}</div>
            <div className="text-[11px] text-ink-400">{m.d}</div>
          </div>
        ))}
      </div>

      {/* Maturity heat-map */}
      <div className="mt-4 rounded-xl border border-line-strong bg-paper-50 p-3">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-400">
          <BarChart3 className="h-3 w-3" /> Maturity vs target
        </div>
        <div className="mt-2.5 space-y-1.5">
          {MATURITY.map((m, r) => (
            <div key={m.dim} className="flex items-center gap-3">
              <span className="w-20 shrink-0 text-[12px] text-ink-500">{m.dim}</span>
              <div className="flex flex-1 gap-1">
                {[0, 1, 2, 3, 4].map(i => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scaleX: 0.4 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.03 * (r * 5 + i), duration: 0.35 }}
                    className={cn(
                      'h-3 flex-1 rounded-[3px] origin-left',
                      i < m.score ? HEAT[i] : i < m.target ? 'bg-line-strong' : 'bg-paper-200',
                    )}
                  />
                ))}
              </div>
              <span className="w-8 shrink-0 text-right font-mono text-[11px] text-ink-400">
                {m.score}/{m.target}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-line-strong bg-paper-50 p-3">
        <div className="text-[11px] font-bold uppercase tracking-wider text-ink-400">
          Recommended roadmap
        </div>
        <div className="mt-2 space-y-2">
          {[
            ['Phase 1 · 0–3 mo', 'Nine-box calibration across all 40 critical roles', 'text-accent'],
            ['Phase 2 · 3–9 mo', 'Accelerated development for 9 ready-now HiPos', 'text-accent-ai'],
            ['Phase 3 · 9–18 mo', 'Country MD transition plan with named successors', 'text-[#6D4AC7]'],
          ].map(([ph, txt, tone]) => (
            <div key={ph} className="flex gap-3">
              <span className={cn('w-24 shrink-0 font-mono text-[11px]', tone)}>{ph}</span>
              <span className="text-[13px] leading-snug text-ink-700">{txt}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {[
          { icon: Presentation, label: 'PPTX' },
          { icon: FileText, label: 'PDF' },
          { icon: FileType2, label: 'DOCX' },
          { icon: Code2, label: 'HTML' },
        ].map(f => (
          <span
            key={f.label}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-paper-100 px-2.5 py-1.5 text-[12px] font-semibold text-ink-700"
          >
            <f.icon className="h-3.5 w-3.5 text-accent" />
            {f.label}
          </span>
        ))}
        <span className="ml-auto inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent-ai">
          <ShieldCheck className="h-3.5 w-3.5" /> Every claim sourced
        </span>
      </div>
    </div>
  )
}

/* ── 5. Hero visual — the advisory command centre ────────────────────── */

export function DashboardMock() {
  return (
    <div className="bg-white">
      {/* A min-height keeps the hero screen from reading as a letterboxed strip
          on wide viewports, where the content alone would not fill the frame. */}
      <div className="grid min-h-[22rem] grid-cols-[auto_1fr] sm:min-h-[27rem] sm:grid-cols-[11rem_1fr]">
        {/* Sidebar */}
        <aside className="hidden flex-col border-r border-line-strong bg-paper-50 p-3.5 sm:flex">
          <div className="px-2 pb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-400">
            Workspace
          </div>
          <div className="space-y-1">
            {[
              ['Advisor', Sparkles, true],
              ['Workspaces', Building2, false],
              ['Studios', Target, false],
              ['Inbox', FileText, false],
              ['Exports', Download, false],
            ].map(([label, Icon, active]) => {
              const I = Icon as typeof Sparkles
              return (
                <div
                  key={label as string}
                  className={cn(
                    'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12.5px]',
                    active
                      ? 'border border-accent/25 bg-accent/[0.08] font-semibold text-accent'
                      : 'border border-transparent text-ink-500',
                  )}
                >
                  <I className="h-4 w-4" />
                  {label as string}
                </div>
              )
            })}
          </div>

          <div className="mt-4 rounded-xl border border-line-strong bg-white p-3">
            <div className="text-[10px] uppercase tracking-wider text-ink-400">Credits</div>
            <div className="mt-1 text-lg font-bold text-ink-900">148</div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
              <div className="h-full w-[62%] rounded-full bg-accent" />
            </div>
            <div className="mt-1.5 text-[10px] text-ink-400">of 240 this month</div>
          </div>

          {/* Pinned to the bottom so the rail fills the taller frame. */}
          <div className="mt-auto hidden rounded-xl border border-line-strong bg-white p-3 lg:block">
            <div className="text-[10px] uppercase tracking-wider text-ink-400">Active client</div>
            <div className="mt-1 text-[12.5px] font-semibold leading-tight text-ink-900">
              Meridian Gulf Holdings
            </div>
            <div className="mt-0.5 text-[10px] text-ink-400">Financial Services · GCC</div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[15px] font-bold text-ink-900">Advisory Command Centre</div>
              <div className="mt-0.5 text-[11.5px] text-ink-400">
                Meridian Gulf Holdings · 3 active engagements
              </div>
            </div>
            <span className="hidden rounded-lg bg-accent px-3 py-2 text-[12.5px] font-semibold text-white shadow-glow sm:block">
              New brief
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {[
              ['Studios run', '18', '+4 this week'],
              ['Deliverables', '7', '3 exported'],
              ['Avg turnaround', '9 min', 'per studio'],
            ].map(([k, v, sub]) => (
              <div key={k} className="rounded-xl border border-line-strong bg-paper-50 p-3">
                <div className="text-[10px] uppercase tracking-wider text-ink-400">{k}</div>
                <div className="mt-1 text-xl font-bold text-ink-900">{v}</div>
                <div className="mt-0.5 text-[10px] text-ink-400">{sub}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2">
            {[
              ['Succession Planning', 'Leadership', 'Complete', 'text-accent-ai'],
              ['Total Rewards', 'Rewards', 'Drafting', 'text-accent'],
              ['Benchmarking', 'Analytics', 'Queued', 'text-ink-400'],
              ['Workforce Planning', 'Analytics', 'Queued', 'text-ink-400'],
            ].map(([name, cat, status, tone]) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-xl border border-line-strong bg-paper-50 px-3 py-2.5"
              >
                <div>
                  <div className="text-[12.5px] font-medium text-ink-900">{name}</div>
                  <div className="text-[10px] text-ink-400">{cat}</div>
                </div>
                <span className={cn('text-[11.5px] font-semibold', tone)}>{status}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-4">
            <div className="rounded-xl border border-accent-ai/30 bg-accent-ai/[0.06] p-3">
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-ai" />
                <p className="text-[12.5px] leading-relaxed text-ink-700">
                  Bench coverage is <span className="font-semibold text-ink-900">27 points below</span>{' '}
                  peer median. Want me to draft the board narrative?
                </p>
              </div>
              <div className="mt-2 flex justify-end">
                <IllustrativeBadge />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

