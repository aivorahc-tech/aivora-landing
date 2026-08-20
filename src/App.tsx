import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Metrics } from './components/Metrics'
import { Problem } from './components/Problem'
import { HowItWorks } from './components/HowItWorks'
import { Studios } from './components/Studios'
import { Deliverable } from './components/Deliverable'
import { Pricing } from './components/Pricing'
import { FAQ } from './components/FAQ'
import { CTA } from './components/CTA'
import { Footer } from './components/Footer'
import { useSmoothScroll } from './lib/useSmoothScroll'

export default function App() {
  useSmoothScroll()

  return (
    <>
      <a
        href="#how"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Nav />

      <main>
        <Hero />
        <Metrics />
        <Problem />
        <HowItWorks />
        <Studios />
        <Deliverable />
        <Pricing />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  )
}
