# aivora-landing

The public marketing site for Aivora HC. Separate from the product app in
`frontend-dark/` — it ships independently and shares nothing at runtime.

```bash
npm install
npm run dev      # http://localhost:5175
npm run build    # -> dist/
npm run preview
```

## Where it points

Every call to action links to the product, not to a route in this app:

| Env var | Default | Effect |
| --- | --- | --- |
| `VITE_APP_URL` | `https://app.aivorahc.com` | Base for `/signup` and `/login` links |

```bash
VITE_APP_URL=https://staging.aivorahc.com npm run build   # staging build
```

## Structure

```
src/
  App.tsx                    section order, top to bottom
  lib/
    content.ts               all copy + the 27 studios and 3 plans
    parallax.ts              useParallax / useSectionProgress / reduced-motion
    useSmoothScroll.ts       Lenis setup and anchor interception
    links.ts                 product URLs
  components/
    Nav Hero Metrics Problem HowItWorks Studios
    Deliverable Pricing FAQ CTA Footer
    ui/Primitives.tsx        Reveal, Backdrop, SectionHeading, Counter, BrowserFrame
    mock/ProductMocks.tsx    the five product screen reconstructions
```

## Content is not invented

`src/lib/content.ts` transcribes the studio catalogue from the backend's
`SKILL_SEED` (`backend/app/main.py`) — names, categories, tiers and credit costs —
and the plans from `backend/app/scripts/seed_data/subscription_plans.json`. If a
studio is added or repriced in the backend, update `content.ts` in the same change
or the page will advertise something the product does not ship.

The worked example running through every mock (Meridian Gulf Holdings, 4,200
people across the GCC) is fictional and deliberately consistent across sections,
so a visitor follows one engagement end to end.

## Motion

Smooth scrolling is [Lenis](https://github.com/darkroomengineering/lenis) on a rAF
loop; framer-motion's `useScroll` reads the same scroll position, so parallax stays
in sync. In-page anchors are intercepted and routed through `lenis.scrollTo`.

Every parallax layer is driven by its **own element's** progress through the
viewport (`useParallax`), not by page scroll, so nothing arrives pre-offset.

`prefers-reduced-motion: reduce` is honoured throughout: Lenis is never
instantiated, parallax distance collapses to zero, counters jump to their final
value, and CSS animations are cut to ~0ms.
