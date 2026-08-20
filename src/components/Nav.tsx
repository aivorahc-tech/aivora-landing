import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X, ArrowRight } from 'lucide-react'
import { AivoraLogo } from './AivoraLogo'
import { APP_URL } from '../lib/links'
import { cn } from '../lib/cn'

const LINKS = [
  { href: '#how', label: 'How it works' },
  { href: '#studios', label: 'Studios' },
  { href: '#deliverable', label: 'Output' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  // Reading progress bar — pinned to the bottom edge of the nav.
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled ? 'border-b border-line bg-white/90 shadow-[0_1px_0_rgba(11,18,32,0.04)] backdrop-blur-xl' : 'border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-shell items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center" aria-label="Aivora HC home">
          <AivoraLogo size="xl" />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="text-[14px] font-medium text-ink-500 transition-colors hover:text-ink-900"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`${APP_URL}/login`}
            className="hidden rounded-lg px-3 py-2 text-[14px] font-medium text-ink-500 transition-colors hover:text-ink-900 sm:block"
          >
            Sign in
          </a>
          <a
            href={`${APP_URL}/signup`}
            className="group inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-[14px] font-semibold text-white shadow-glow transition-colors hover:bg-accent-hover"
          >
            Get started
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(v => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="ml-1 rounded-lg border border-line-strong p-2 text-ink-700 lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <motion.div
        style={{ scaleX: progress }}
        className="h-px origin-left bg-gradient-to-r from-accent via-accent-ai to-transparent"
      />

      {/* Mobile sheet */}
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden border-b border-line bg-white/98 backdrop-blur-xl lg:hidden"
      >
        <nav className="flex flex-col gap-1 px-5 py-4">
          {LINKS.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 transition-colors hover:bg-paper-100 hover:text-ink-900"
            >
              {l.label}
            </a>
          ))}
          <a
            href={`${APP_URL}/login`}
            className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-500 transition-colors hover:text-ink-900"
          >
            Sign in
          </a>
        </nav>
      </motion.div>
    </header>
  )
}
