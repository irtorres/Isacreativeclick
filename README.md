# IsaCreativeClick

Creative direction, brand and marketing for projects of every kind: identity, campaigns, video, web, print and vehicle graphics. Bilingual EN/ES.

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

1. Sticky white navigation
2. Hero: positioning, stats, project-type card stack
3. Services: eight disciplines
4. Range: industries the work spans
5. Work: portfolio grid (placeholder images)
6. Process: Discover, Define, Design, Deliver
7. About: bio, experience, education, languages (from LinkedIn)
8. Engagement models: three tiers
9. FAQ
10. Final CTA and footer

### Not yet built

- **Portfolio images and case studies**: the work grid and testimonial area are marked placeholders. Nothing is invented.
- **Vendor consolidation / fragmentation estimator**: phase 2 in the PRD.

## Design tokens

Navy on white for readability. Tokens live in `website/src/index.css`:

| Token | Hex | Use |
|---|---|---|
| `navy` | `#0B2545` | Headings, dark bands |
| `navy-deep` | `#071A33` | Footer |
| `royal` | `#1D4E89` | Buttons, links, accents |
| `azure` | `#3A7BD5` | Highlights |
| `sky` | `#A9C6EA` | Accents on navy |
| `mist` | `#F2F6FB` | Alternate section background |
| `slate` | `#3E4C5E` | Body copy |

Typography is sans-serif throughout: **Inter**, with bold, tight-tracked headings.

## Accessibility

Motion respects `prefers-reduced-motion` — parallax and scroll transforms degrade to opacity-only fades. Focus indicators use a 2px royal blue outline and are never removed. The brand sells accessible safety and resident communication, so the site is held to the standard it sells.
