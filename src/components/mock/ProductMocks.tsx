import { motion } from 'framer-motion'
import {
  Building2, Check, ChevronRight, FileText, Sparkles, Users, Target,
  BarChart3, ShieldCheck, Quote, Download, Presentation, FileType2,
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

function Field({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div>
      <div className="text-[10px] font-bold uppercase tracking-wider text-mist-700">{label}</div>
      <div
        className={cn(
          'mt-1 rounded-lg border px-3 py-2 text-[13px]',
          accent
            ? 'border-accent/30 bg-accent/[0.07] text-mist-100'
            : 'border-ink-400 bg-ink-800/70 text-mist-300',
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
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium',
        on
          ? 'border-accent/40 bg-accent/10 text-accent'
          : 'border-ink-400 bg-ink-800/60 text-mist-700',
      )}
    >
      {on && <Check className="h-3 w-3" />}
      {children}
    </span>
  )
}

/* ── 1. Onboarding — the 5-step client profile ───────────────────────── */

const ONBOARDING_STEPS = ['Organisation', 'Priorities', 'Workforce', 'Evidence', 'Review']

export function OnboardingMock() {
  return (
    <div className="bg-ink-800 p-5 sm:p-6">
      {/* Stepper */}
      <div className="flex items-center gap-2">
        {ONBOARDING_STEPS.map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold',
                i < 2
                  ? 'border-accent-ai/40 bg-accent-ai/15 text-accent-ai'
                  : i === 2
                    ? 'border-accent bg-accent text-white'
                    : 'border-ink-400 bg-ink-700 text-mist-700',
              )}
            >
              {i < 2 ? <Check className="h-3 w-3" /> : i + 1}
            </div>
            {i < ONBOARDING_STEPS.length - 1 && (
              <div className={cn('h-px flex-1', i < 2 ? 'bg-accent-ai/40' : 'bg-ink-500')} />
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-mist-700">
        <span>Step 3 of 5 · Workforce context</span>
        <span className="text-accent-ai">Autosaved</span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Field label="Client" value="Meridian Gulf Holdings" accent />
        <Field label="Industry" value="Financial Services" />
        <Field label="Region" value="GCC — UAE, KSA, Qatar" />
        <Field label="Headcount" value="4,200 across 6 entities" />
      </div>

      <div className="mt-5">
        <div className="text-[10px] font-bold uppercase tracking-wider text-mist-700">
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
          <p className="text-[12px] leading-relaxed text-mist-300">
            <span className="font-semibold text-accent-ai">Context saved.</span> All 27 studios and
            every Challenge Brief will now open pre-populated with this profile — you never retype it.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ── 2. Challenge Brief — framing the engagement ─────────────────────── */

export function BriefMock() {
  return (
    <div className="bg-ink-800 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-accent" />
          <span className="text-[13px] font-semibold text-mist-100">Challenge Brief</span>
        </div>
        <span className="rounded-full border border-ink-400 bg-ink-700 px-2 py-0.5 text-[10px] text-mist-500">
          Step 4 of 7
        </span>
      </div>

      <div className="mt-4 rounded-xl border border-ink-400 bg-ink-900/60 p-3">
        <div className="text-[10px] font-bold uppercase tracking-wider text-mist-700">
          The challenge
        </div>
        <p className="mt-1.5 text-[13px] leading-relaxed text-mist-300">
          “Twelve of our top 40 leadership roles have no ready successor, and three country MDs
          reach retirement within 18 months. The board wants a defensible bench plan before Q3.”
        </p>
        <div className="mt-2 flex items-center gap-1.5 text-[10px] text-mist-700">
          <Building2 className="h-3 w-3" />
          Pre-filled from Meridian Gulf Holdings
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-mist-700">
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
          <div className="text-[10px] font-bold uppercase tracking-wider text-mist-700">
            Desired outputs
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Chip on>Board deck</Chip>
            <Chip on>9-box grid</Chip>
            <Chip on>Roadmap</Chip>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-ink-400 bg-ink-700/60 px-3 py-2.5">
        <div className="flex items-center gap-2 text-[12px] text-mist-500">
          <FileText className="h-3.5 w-3.5" />
          4 evidence files attached
        </div>
        <span className="flex items-center gap-1 text-[12px] font-semibold text-accent">
          Route to studios <ChevronRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  )
}

/* ── 3. Studio run — AI drafting with an evidence trail ──────────────── */

const RUN_LINES = [
  { t: 'Reading client profile — 4,200 employees, 6 entities, GCC', done: true },
  { t: 'Parsing evidence — 2023 engagement survey, org chart, grade structure', done: true },
  { t: 'Scoring bench strength across 40 critical roles', done: true },
  { t: 'Benchmarking against Financial Services · Global · 1000+', done: true },
  { t: 'Drafting recommendations and 3-phase roadmap', done: false },
]

export function StudioRunMock() {
  return (
    <div className="bg-ink-800 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#A78BFA]/30 bg-[#A78BFA]/12">
            <Users className="h-3.5 w-3.5 text-[#A78BFA]" />
          </span>
          <div>
            <div className="text-[13px] font-semibold text-mist-100">Succession Planning</div>
            <div className="text-[10px] text-mist-700">Enterprise studio · 10 credits</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-ai/30 bg-accent-ai/10 px-2.5 py-1 text-[11px] font-semibold text-accent-ai">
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
            <span className={cn('text-[12px]', l.done ? 'text-mist-500' : 'text-mist-300')}>{l.t}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-ink-400 bg-ink-900/60 p-3">
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-mist-700">
          <Quote className="h-3 w-3" /> Evidence trail
        </div>
        <div className="mt-2 space-y-1.5">
          {[
            ['Bench coverage 31% vs 58% peer median', 'Benchmark · FS Global 1000+'],
            ['12 of 40 critical roles unbacked', 'org-chart-2026.xlsx · sheet 2'],
            ['Leadership trust index 61 (−7 YoY)', 'engagement-survey-2023.pdf · p.14'],
          ].map(([claim, src]) => (
            <div key={claim} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
              <span className="text-[12px] text-mist-300">{claim}</span>
              <span className="font-mono text-[10px] text-accent/80">{src}</span>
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

const HEAT = ['bg-signal-risk/70', 'bg-signal-risk/70', 'bg-signal-warn/70', 'bg-accent/70', 'bg-signal-ok/70']

export function DeliverableMock() {
  return (
    <div className="bg-ink-800 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-accent">
            Meridian Gulf Holdings
          </div>
          <div className="mt-0.5 text-[15px] font-bold text-mist-100">
            Succession &amp; Leadership Bench Review
          </div>
          <div className="mt-0.5 text-[10px] text-mist-700">
            Board submission · Q3 2026 · Prepared by your firm
          </div>
        </div>
        <span className="shrink-0 rounded-lg border border-ink-400 bg-ink-700 px-2 py-1 text-[10px] text-mist-500">
          Your brand kit
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          { k: 'Bench coverage', v: '31%', d: 'vs 58% peer median', tone: 'text-signal-risk' },
          { k: 'Roles at risk', v: '12', d: 'of 40 critical roles', tone: 'text-signal-warn' },
          { k: 'Ready now', v: '9', d: 'HiPos identified', tone: 'text-signal-ok' },
        ].map(m => (
          <div key={m.k} className="rounded-xl border border-ink-400 bg-ink-900/60 p-3">
            <div className="text-[10px] uppercase tracking-wider text-mist-700">{m.k}</div>
            <div className={cn('mt-1 text-xl font-bold', m.tone)}>{m.v}</div>
            <div className="text-[10px] text-mist-700">{m.d}</div>
          </div>
        ))}
      </div>

      {/* Maturity heat-map */}
      <div className="mt-4 rounded-xl border border-ink-400 bg-ink-900/60 p-3">
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-mist-700">
          <BarChart3 className="h-3 w-3" /> Maturity vs target
        </div>
        <div className="mt-2.5 space-y-1.5">
          {MATURITY.map((m, r) => (
            <div key={m.dim} className="flex items-center gap-3">
              <span className="w-20 shrink-0 text-[11px] text-mist-500">{m.dim}</span>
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
                      i < m.score ? HEAT[i] : i < m.target ? 'bg-ink-400' : 'bg-ink-700',
                    )}
                  />
                ))}
              </div>
              <span className="w-8 shrink-0 text-right font-mono text-[10px] text-mist-700">
                {m.score}/{m.target}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-ink-400 bg-ink-900/60 p-3">
        <div className="text-[10px] font-bold uppercase tracking-wider text-mist-700">
          Recommended roadmap
        </div>
        <div className="mt-2 space-y-2">
          {[
            ['Phase 1 · 0–3 mo', 'Nine-box calibration across all 40 critical roles', 'text-accent'],
            ['Phase 2 · 3–9 mo', 'Accelerated development for 9 ready-now HiPos', 'text-accent-ai'],
            ['Phase 3 · 9–18 mo', 'Country MD transition plan with named successors', 'text-[#A78BFA]'],
          ].map(([ph, txt, tone]) => (
            <div key={ph} className="flex gap-3">
              <span className={cn('w-24 shrink-0 font-mono text-[10px]', tone)}>{ph}</span>
              <span className="text-[12px] leading-snug text-mist-300">{txt}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {[
          { icon: Presentation, label: 'PPTX' },
          { icon: FileText, label: 'PDF' },
          { icon: FileType2, label: 'DOCX' },
        ].map(f => (
          <span
            key={f.label}
            className="inline-flex items-center gap-1.5 rounded-lg border border-ink-400 bg-ink-700/70 px-2.5 py-1.5 text-[11px] font-semibold text-mist-300"
          >
            <f.icon className="h-3.5 w-3.5 text-accent" />
            {f.label}
          </span>
        ))}
        <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent-ai">
          <ShieldCheck className="h-3.5 w-3.5" /> Every claim sourced
        </span>
      </div>
    </div>
  )
}

/* ── 5. Hero visual — the advisory command centre ────────────────────── */

export function DashboardMock() {
  return (
    <div className="bg-ink-800">
      <div className="grid grid-cols-[auto_1fr] sm:grid-cols-[9.5rem_1fr]">
        {/* Sidebar */}
        <aside className="hidden border-r border-ink-500 bg-ink-900/60 p-3 sm:block">
          <div className="space-y-0.5">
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
                    'flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px]',
                    active ? 'bg-accent/12 font-semibold text-accent' : 'text-mist-700',
                  )}
                >
                  <I className="h-3.5 w-3.5" />
                  {label as string}
                </div>
              )
            })}
          </div>
          <div className="mt-4 rounded-lg border border-ink-400 bg-ink-800 p-2">
            <div className="text-[9px] uppercase tracking-wider text-mist-700">Credits</div>
            <div className="mt-0.5 text-sm font-bold text-mist-100">148</div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-ink-500">
              <div className="h-full w-[62%] rounded-full bg-accent" />
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[13px] font-bold text-mist-100">Advisory Command Centre</div>
              <div className="text-[10px] text-mist-700">Meridian Gulf Holdings · 3 active engagements</div>
            </div>
            <span className="hidden rounded-lg bg-accent px-2.5 py-1.5 text-[11px] font-semibold text-white sm:block">
              New brief
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              ['Studios run', '18'],
              ['Deliverables', '7'],
              ['Avg turnaround', '9 min'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg border border-ink-500 bg-ink-900/50 p-2">
                <div className="text-[9px] uppercase tracking-wider text-mist-700">{k}</div>
                <div className="mt-0.5 text-base font-bold text-mist-100">{v}</div>
              </div>
            ))}
          </div>

          <div className="mt-3 space-y-1.5">
            {[
              ['Succession Planning', 'Complete', 'text-accent-ai'],
              ['Total Rewards', 'Drafting', 'text-accent'],
              ['Benchmarking', 'Queued', 'text-mist-700'],
            ].map(([name, status, tone]) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-lg border border-ink-500 bg-ink-900/50 px-2.5 py-2"
              >
                <span className="text-[11px] text-mist-300">{name}</span>
                <span className={cn('text-[10px] font-semibold', tone)}>{status}</span>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-lg border border-accent-ai/25 bg-accent-ai/[0.06] p-2.5">
            <div className="flex items-start gap-2">
              <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-accent-ai" />
              <p className="text-[11px] leading-relaxed text-mist-300">
                Bench coverage is <span className="font-semibold text-mist-100">27 points below</span>{' '}
                peer median. Want me to draft the board narrative?
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
