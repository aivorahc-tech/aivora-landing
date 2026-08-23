/**
 * Live pricing for the landing page.
 *
 * The plan cards used to be hardcoded in `content.ts`, so nothing an admin
 * changed in the dashboard could ever reach this page. They now come from the
 * app's public (unauthenticated) pricing endpoint, with the bundled content as
 * the fallback — so the section still renders correctly if the API is
 * unreachable, on the very first paint, or in a static preview.
 */

import { useEffect, useState } from 'react'
import { PLANS, type Plan } from './content'
import { API_URL } from './links'

export interface CreditTier {
  tier: string
  cost: string
  note: string
}

export interface PricingContent {
  heading: string
  lede: string
  creditsNote: string
  plans: Plan[]
  creditTiers: CreditTier[]
}

const FALLBACK: PricingContent = {
  heading: 'Start free. Pay when it earns its keep.',
  lede:
    'Every plan includes the full onboarding, Challenge Brief and Document Workspace. What changes ' +
    'is how many studios you can reach and how many runs you get.',
  creditsNote:
    'Running a studio spends credits from your monthly allocation. Heavier studios cost more ' +
    'because they read more evidence and produce more. Top up any time. Unused allocation does ' +
    'not roll over.',
  plans: PLANS,
  creditTiers: [
    { tier: 'Foundation', cost: 'Free', note: 'HC Framework, Document & Brand Workspace' },
    { tier: 'Professional', cost: '5 credits', note: 'Strategy, Maturity, Benchmarking, Workforce Planning…' },
    { tier: 'Enterprise', cost: '10 credits', note: 'Succession, HiPo, Total Rewards, Mobility…' },
    { tier: 'Advisory', cost: '15 credits', note: 'Deck, Playbook and Infographic Studio' },
  ],
}

interface ApiPlan {
  key?: string
  name?: string
  price?: string
  period?: string
  description?: string
  seats?: string
  highlights?: string[]
  cta?: string
  featured?: boolean
  contact_sales?: boolean
}

interface ApiPricing {
  heading?: string
  lede?: string
  credits_note?: string
  plans?: ApiPlan[]
  credit_tiers?: CreditTier[]
}

function toPlan(p: ApiPlan, i: number): Plan {
  return {
    key: p.key || p.name?.toLowerCase() || `plan-${i}`,
    name: p.name || 'Plan',
    price: p.price || '',
    period: p.period || '',
    description: p.description || '',
    seats: p.seats || '',
    highlights: Array.isArray(p.highlights) ? p.highlights : [],
    cta: p.cta || 'Get started',
    featured: !!p.featured,
    contactSales: !!p.contact_sales,
  }
}

/** Admin-managed pricing, falling back to the bundled copy until it loads. */
export function usePricing(): PricingContent {
  const [content, setContent] = useState<PricingContent>(FALLBACK)

  useEffect(() => {
    const controller = new AbortController()
    fetch(`${API_URL}/billing/public-pricing`, { signal: controller.signal })
      .then(res => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: ApiPricing) => {
        const plans = Array.isArray(data.plans) && data.plans.length > 0
          ? data.plans.map(toPlan)
          : FALLBACK.plans
        setContent({
          heading: data.heading || FALLBACK.heading,
          lede: data.lede || FALLBACK.lede,
          creditsNote: data.credits_note || FALLBACK.creditsNote,
          plans,
          creditTiers:
            Array.isArray(data.credit_tiers) && data.credit_tiers.length > 0
              ? data.credit_tiers
              : FALLBACK.creditTiers,
        })
      })
      .catch(() => { /* keep the bundled fallback - never break the page on a fetch */ })
    return () => controller.abort()
  }, [])

  return content
}
