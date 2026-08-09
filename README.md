# IsaCreativeClick

Creative direction, brand and communications for the waste and environmental services industry.

**Principal:** Isabel Rodas — Creative Director, Brand & Marketing

## Repository contents

| Path | What it is |
|---|---|
| `website/` | Landing page build — React + Vite + Tailwind CSS v4 + Framer Motion |
| `md/` | Source strategy documents: brand identity and design system, landing page PRD, target customer avatar, and narrative research |

## Running the site locally

```bash
cd website
npm install
npm run dev
```

The dev server prints a local URL when it starts.

To produce a production build:

```bash
npm run build
```

## Landing page structure

Built in the priority order set by the PRD:

1. Sticky navigation — transparent over the hero, solidifies to Night Yard with backdrop blur after 80px of scroll
2. Hero — brand gradient, parallax artifact stack
3. Problem grid — four recognizable operational failures
4. Solution positioning — one-system narrative with capability diagram
5. Services — three featured blocks plus a four-card grid
6. Work reel
7. Engagement models — three tiers
8. Municipal process and FAQ
9. Final CTA on the full brand gradient
10. Footer

### Not yet built

- **Vendor consolidation / fragmentation estimator** — flagged as phase 2 in the PRD
- **Case studies and testimonials** — the section renders as a marked placeholder rather than invented results. Real client quotes, metrics, and municipality seals go in once written permission is cleared.
- **Work photography and video** — hero and service visuals are gradient placeholders pending real assets

## Design tokens

The brand gradient is the signature element:

```css
linear-gradient(135deg, #F5A524 0%, #E86A2C 18%, #C4472B 36%, #7A3B3B 52%, #3F6B7A 70%, #2F4858 86%, #1B2B36 100%);
```

Typography pairs **DM Serif Display** (Display, H1, H2) with **Inter** (H3–H6, body). Full token set lives in `md/isacreativeclick-brand-design-system.md` and is mirrored in `website/src/index.css`.

## Accessibility

Motion respects `prefers-reduced-motion` — parallax and scroll transforms degrade to opacity-only fades. Focus indicators use a 2px Steel Teal outline and are never removed. The brand sells accessible safety and resident communication, so the site is held to the standard it sells.
