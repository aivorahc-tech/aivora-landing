/**
 * Marketing copy and product facts in one place.
 *
 * The studio list, tiers and credit costs are transcribed from the backend's
 * SKILL_SEED (backend/app/main.py) so the page can never advertise a studio the
 * product does not ship. Plans mirror seed_data/subscription_plans.json.
 */

export type Tier = 'Starter' | 'Professional' | 'Enterprise' | 'Advisory'

export interface Studio {
  name: string
  category: string
  tier: Tier
  credits: number
  description: string
}

export const STUDIOS: Studio[] = [
  { name: 'HC Framework', category: 'Foundation', tier: 'Starter', credits: 0, description: 'Build a comprehensive Human Capital framework for your organisation.' },
  { name: 'Document Workspace', category: 'Foundation', tier: 'Starter', credits: 0, description: 'Collaborative document workspace for HC deliverables.' },
  { name: 'Brand Workspace', category: 'Foundation', tier: 'Starter', credits: 0, description: 'Manage brand kits and design assets for HC outputs.' },
  { name: 'Strategy Studio', category: 'Strategy', tier: 'Professional', credits: 5, description: 'Create a multi-year HC strategy aligned to business goals.' },
  { name: 'Maturity Assessment', category: 'Assessment', tier: 'Professional', credits: 5, description: 'Assess HC maturity across key dimensions with a heat-map view.' },
  { name: 'Benchmarking', category: 'Analytics', tier: 'Professional', credits: 5, description: 'Benchmark HC metrics against industry peers.' },
  { name: 'HC Business Plan', category: 'Strategy', tier: 'Professional', credits: 5, description: 'Build a board-ready HC business plan with ROI modelling.' },
  { name: 'Talent Acquisition', category: 'Talent', tier: 'Professional', credits: 5, description: 'Design end-to-end talent acquisition strategy and employer brand.' },
  { name: 'Performance Management', category: 'Performance', tier: 'Professional', credits: 5, description: 'Build performance frameworks, OKRs, and review cadences.' },
  { name: 'Workforce Planning', category: 'Analytics', tier: 'Professional', credits: 5, description: 'Model headcount requirements and workforce demand.' },
  { name: 'Organisation Development', category: 'OD', tier: 'Enterprise', credits: 10, description: 'Design org structures, change initiatives, and culture programmes.' },
  { name: 'Process Excellence', category: 'Operations', tier: 'Enterprise', credits: 10, description: 'Map and optimise HC processes using lean and six sigma principles.' },
  { name: 'Employee Experience', category: 'Culture', tier: 'Enterprise', credits: 10, description: 'Design employee journeys and engagement strategies.' },
  { name: 'Total Rewards', category: 'Rewards', tier: 'Enterprise', credits: 10, description: 'Build total rewards frameworks covering pay, benefits, and recognition.' },
  { name: 'Skills Development', category: 'Learning', tier: 'Enterprise', credits: 10, description: 'Identify skill gaps and build development roadmaps.' },
  { name: 'Capability Assessment', category: 'Assessment', tier: 'Enterprise', credits: 10, description: 'Assess organisational capability and build improvement plans.' },
  { name: 'Learning & Training', category: 'Learning', tier: 'Enterprise', credits: 10, description: 'Design learning programmes, curricula, and training calendars.' },
  { name: 'Early Career', category: 'Talent', tier: 'Enterprise', credits: 10, description: 'Build graduate and early-career talent pipelines.' },
  { name: 'HiPo Development', category: 'Leadership', tier: 'Enterprise', credits: 10, description: 'Identify and accelerate high-potential talent.' },
  { name: 'Succession Planning', category: 'Leadership', tier: 'Enterprise', credits: 10, description: 'Build succession maps and bench strength for critical roles.' },
  { name: 'Leadership Development', category: 'Leadership', tier: 'Enterprise', credits: 10, description: 'Design leadership development programmes and competency frameworks.' },
  { name: 'Coaching & Mentoring', category: 'Leadership', tier: 'Enterprise', credits: 10, description: 'Build coaching and mentoring programmes with matching frameworks.' },
  { name: 'Mobility', category: 'Talent', tier: 'Enterprise', credits: 10, description: 'Design internal mobility frameworks and career lattice models.' },
  { name: 'Growth Automation', category: 'Operations', tier: 'Enterprise', credits: 10, description: 'Automate HC workflows and reporting with AI-powered tools.' },
  { name: 'Deck Generator', category: 'Advisory', tier: 'Advisory', credits: 15, description: 'Generate board-ready presentation decks from HC data.' },
  { name: 'Playbook Studio', category: 'Advisory', tier: 'Advisory', credits: 15, description: 'Build operational HC playbooks for managers and HR teams.' },
  { name: 'Infographic Studio', category: 'Advisory', tier: 'Advisory', credits: 15, description: 'Create visual HC infographics and data storytelling assets.' },
]

export const STUDIO_CATEGORIES = [
  'All',
  ...Array.from(new Set(STUDIOS.map(s => s.category))),
]

export const TIER_STYLES: Record<Tier, string> = {
  Starter: 'text-ink-500 bg-paper-100 border-line-strong',
  Professional: 'text-accent bg-accent/10 border-accent/25',
  Enterprise: 'text-[#6D4AC7] bg-[#6D4AC7]/[0.08] border-[#6D4AC7]/25',
  Advisory: 'text-accent-ai bg-accent-ai/10 border-accent-ai/25',
}

export interface Plan {
  key: string
  name: string
  price: string
  period: string
  description: string
  seats: string
  highlights: string[]
  cta: string
  featured?: boolean
  /** The CTA opens an email to sales instead of the sign-up flow. */
  contactSales?: boolean
}

export const PLANS: Plan[] = [
  {
    key: 'starter',
    name: 'Starter',
    price: 'Free',
    period: '',
    description: 'Solo consultants and small teams running their first HC diagnostics.',
    seats: 'Up to 3 seats',
    highlights: ['HC Framework', 'Document Workspace', 'Brand Workspace', 'Strategy Studio', 'Maturity Assessment'],
    cta: 'Start free',
  },
  {
    key: 'professional',
    name: 'Professional',
    price: '$299',
    period: '/month',
    description: 'Boutique advisory firms running full HC framework reviews with branded deliverables.',
    seats: 'Up to 15 seats',
    highlights: ['Everything in Starter', 'Framework Review', 'Benchmarking', 'Executive Deck Generator', 'PPTX / PDF / DOCX export'],
    cta: 'Start 14-day trial',
    featured: true,
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    price: '$999',
    period: '/month',
    description: 'In-house HR leaders and consultancies running the full talent, mobility and scenario suite.',
    seats: 'Unlimited seats',
    highlights: ['Everything in Professional', 'All 27 studios', 'Mobility & Scenarios', 'Succession & HiPo', 'AI Advisory chat', 'White-label exports'],
    cta: 'Talk to sales',
    contactSales: true,
  },
]

export const FAQS = [
  {
    q: 'Does the AI invent the numbers?',
    a: 'No. Every studio runs against the client context you captured in onboarding plus whatever evidence you uploaded: policies, survey exports, org charts, benchmark profiles. Claims in the output carry an evidence trail back to the source, and anything the model could not ground is flagged rather than filled in.',
  },
  {
    q: 'What exactly comes out the other end?',
    a: 'A structured deliverable: executive summary, findings, a maturity or benchmark view, recommendations and a phased roadmap, rendered to PPTX, PDF or DOCX under your brand kit. Not a wall of chat text you then have to reformat.',
  },
  {
    q: 'Do I have to re-enter the client context for every studio?',
    a: 'Once, in the 5-step onboarding. Industry, region, workforce profile, priorities and evidence preferences are stored on the client profile, and every studio and Challenge Brief reads from it. Change the profile and the next run picks it up.',
  },
  {
    q: 'Can I use my own branding?',
    a: 'Yes. The Brand Workspace holds your logo, colours and fonts, and every export renders through it. Enterprise adds fully white-labelled output with no Aivora marks.',
  },
  {
    q: 'How does pricing work with credits?',
    a: 'Foundation studios are free to run. Professional studios cost 5 credits per run, Enterprise 10, and Advisory 15. Your plan includes a monthly credit allocation, and you can top up if a heavy engagement month runs over.',
  },
  {
    q: 'Where does our data live?',
    a: 'Each tenant is isolated at the database level, evidence uploads are encrypted at rest, and nothing you upload is used to train third-party models. Full detail is in the security overview available on request.',
  },
]
