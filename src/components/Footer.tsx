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
    <footer className="border-t border-ink-500 bg-ink-800">
      <div className="mx-auto max-w-shell px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div>
            <AivoraLogo size="sm" />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-mist-700">
              AI-powered human capital advisory. One client context, twenty-seven studios,
              board-ready deliverables under your brand.
            </p>
          </div>

          {COLUMNS.map(col => (
            <div key={col.title}>
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-mist-500">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map(l => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-[13px] text-mist-700 transition-colors hover:text-mist-100"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink-500 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-mist-700">
            © {new Date().getFullYear()} Aivora HC. All rights reserved.
          </p>
          <p className="text-[12px] text-mist-700">
            Built for advisors who have to defend the number in the room.
          </p>
        </div>
      </div>
    </footer>
  )
}
