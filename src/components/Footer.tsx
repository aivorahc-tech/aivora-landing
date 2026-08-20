import { AivoraLogo } from './AivoraLogo'
import { APP_URL, CONTACT_EMAIL } from '../lib/links'

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'How it works', href: '#how' },
      { label: 'Studios', href: '#studios' },
      { label: 'Output', href: '#deliverable' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    title: 'Get started',
    links: [
      { label: 'Create account', href: `${APP_URL}/signup` },
      { label: 'Sign in', href: `${APP_URL}/login` },
      { label: 'Talk to sales', href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Contact', href: `mailto:${CONTACT_EMAIL}` },
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-shell px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div>
            <AivoraLogo size="sm" />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-ink-400">
              AI-powered human capital advisory. One client context, twenty-seven studios,
              board-ready deliverables under your brand.
            </p>
          </div>

          {COLUMNS.map(col => (
            <div key={col.title}>
              <h3 className="text-[12px] font-bold uppercase tracking-wider text-ink-500">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map(l => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-[14px] text-ink-400 transition-colors hover:text-ink-900"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-ink-400">
            © {new Date().getFullYear()} Aivora HC. All rights reserved.
          </p>
          <p className="text-[13px] text-ink-400">
            Built for advisors who have to defend the number in the room.
          </p>
        </div>
      </div>
    </footer>
  )
}
