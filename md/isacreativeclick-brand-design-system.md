# IsaCreativeClick Brand Identity & Design System

**Principal:** Isabel Rodas — Creative Director, Brand & Marketing

## Brand Identity

### Brand Essence

IsaCreativeClick exists at the intersection of senior creative craft and deep operational fluency in the waste and environmental services industry. The following seven attributes govern every expression of the brand:

1. **Credibility** — Every claim is backed by shipped work: safety videos in rotation, fleets on the road, mailers in mailboxes.
2. **Fluency** — Speaks the operator's language — routes, yards, OSHA, RFPs, council calendars — without translation.
3. **Clarity** — The core deliverable is comprehension: a driver who understands the protocol, a resident who reads the notice.
4. **Cohesion** — One system across video, brand guidelines, web, UX, wall graphics, vehicle wraps, and municipal print.
5. **Partnership** — Collaborative by default, built alongside municipalities and operators rather than presented to them.
6. **Rigor** — Compliance-aware, deadline-aware, approval-chain-aware. Design that survives contact with a public-sector review process.
7. **Pride** — The emotional payload: making an operation look on the outside as good as it performs on the inside.

### Brand Voice

- **Tone**: Grounded, confident, and plainspoken. Peer-to-peer, never vendor-to-client. Warm without being casual, authoritative without posturing. The voice of someone who has stood in the yard at 6 AM, not someone describing it from a conference room.
- **Language**: Concrete and operational. Uses the audience's own vocabulary — *fleet, route, depot, compliance, RFP, renewal, resident notice* — and avoids agency jargon entirely. No "elevate," "synergy," "storytelling," or "brand journey." Sentences are short and declarative. Numbers and specifics carry more weight than adjectives.
- **Communication Style**: Proof-first and problem-oriented. Every section leads with a situation the reader recognizes, names the cost of leaving it alone, then shows the work that resolved it. Demonstrates understanding before offering a solution — because the primary objection is *"they don't get this industry,"* and the only answer to that objection is evidence.

### Brand Narrative

Waste operators run some of the most disciplined businesses in the country, and almost none of them look like it. The trucks get wrapped by whoever is available. The safety video is a decade old and the new hires laugh through it. The website was built once and never touched again. And the resident notice — the single piece of communication that shapes how eleven thousand households judge the company — gets laid out by a print shop as an afterthought, until confused residents start calling the city and the city starts making notes for the renewal. IsaCreativeClick was built for exactly that gap. Founded and led by Isabel Rodas, it is a creative direction and brand practice specialized in waste and environmental services: safety video direction and production, brand guideline systems, website direction and UX, environmental and wall graphics, vehicle wrap programs, and municipal resident communications built to survive a public approval chain and be understood at the mailbox. The work is personalized to each operation and built collaboratively with municipalities and the people who actually run the routes — because a brand system that ignores how the work gets done is just decoration. The result is an operation that finally presents the way it performs: clearer training, cleaner fleets, fewer complaint calls, and a folder that nobody sets down without picking back up.

---

## Design System

### Color Palette

#### Primary Colors

- **Gradient Base**: The brand's core visual identity is a single continuous gradient running from high-visibility safety amber through industrial rust into deep steel — the literal color story of the industry, from the vest to the yard at dusk. It is the signature element and should appear on the hero, section dividers, and primary CTAs.

```css
background: linear-gradient(135deg, #F5A524 0%, #E86A2C 18%, #C4472B 36%, #7A3B3B 52%, #3F6B7A 70%, #2F4858 86%, #1B2B36 100%);
```

- **Primary Colors (Extracted from gradient)**:

| Hex | Name | Attribute |
|---|---|---|
| `#F5A524` | Hi-Vis Amber | Visibility |
| `#E86A2C` | Ember Orange | Energy |
| `#C4472B` | Signal Rust | Urgency |
| `#7A3B3B` | Iron Oxide | Endurance |
| `#3F6B7A` | Steel Teal | Clarity |
| `#2F4858` | Deep Steel | Authority |
| `#1B2B36` | Night Yard | Depth |

#### Secondary Colors

| Hex | Name | Usage |
|---|---|---|
| `#14212B` | Dark Blue | Primary text, headings, dark-mode surfaces |
| `#5C6B75` | Medium Gray | Secondary text, captions, metadata |
| `#EEF1F3` | Light Gray | Page backgrounds, card fills, dividers |
| `#FFFFFF` | White | Surface, reversed text on dark and gradient |
| `#0B0F12` | Black | Maximum-contrast text, video letterboxing, overlays |

#### Functional Colors

| Hex | Name | Usage |
|---|---|---|
| `#2E7D4F` | Success | Confirmations, completed milestones, passed compliance states |
| `#D99000` | Warning | Deadline proximity, approval pending, review required |
| `#C0362C` | Error | Form errors, failed submission, blocking issues |
| `#2C6E8F` | Info | Helper text, process explanations, tooltips |

### Typography

#### Font Family

- **Primary Font**: **Inter**. Chosen for its exceptional legibility at small sizes and on screen, its tall x-height, and its unambiguous numerals and letterforms — a practical requirement for a brand whose deliverables include collection dates, safety protocol steps, and contract figures that must be read correctly the first time, often on a phone in a truck cab. Inter's neutrality also keeps the emphasis on the work being showcased rather than on the type itself.
- **Secondary Font**: **DM Serif Display**. Used exclusively for major headlines and pull quotes. Its high-contrast, editorial serif forms introduce a note of senior craft and authorship that separates this brand from the flat sans-serif sameness of both industrial suppliers and generic marketing agencies. It signals *creative director*, while Inter signals *operator*. The tension between the two is the brand.

#### Font Sizes

| Token | Size (rem) | Size (px) | Line Height |
|---|---|---|---|
| Display | 4.5rem | 72px | 1.05 (75.6px) |
| H1 | 3rem | 48px | 1.1 (52.8px) |
| H2 | 2.25rem | 36px | 1.15 (41.4px) |
| H3 | 1.75rem | 28px | 1.25 (35px) |
| H4 | 1.375rem | 22px | 1.35 (29.7px) |
| H5 | 1.125rem | 18px | 1.4 (25.2px) |
| H6 | 1rem | 16px | 1.5 (24px) |
| Body Regular | 1rem | 16px | 1.6 (25.6px) |
| Body Small | 0.875rem | 14px | 1.55 (21.7px) |
| Body XSmall | 0.75rem | 12px | 1.5 (18px) |
| Caption | 0.6875rem | 11px | 1.45 (15.95px) |

Display and H1–H2 are set in DM Serif Display. H3–H6, all body sizes, and Caption are set in Inter.

#### Font Weights

| Weight | Value | Usage |
|---|---|---|
| Light | 300 | Large display numerals and oversized stat figures only |
| Regular | 400 | Body copy, long-form case study text |
| Medium | 500 | Subheadings, navigation, labels |
| Semibold | 600 | Buttons, table headers, emphasis within body |
| Bold | 700 | H3–H6, stat callouts, alert headings |

### UI Components

#### 21st.dev Components

- **Navigation** — Sticky header, mega-menu for service categories, breadcrumb trails within case studies, anchored in-page section nav
- **Layout** — Container, grid, split-panel hero, bento-grid work showcase, sticky sidebar
- **Forms** — Multi-step inquiry form, select and combobox for service and municipality type, textarea, file upload for RFP documents
- **Feedback** — Toast notifications, inline validation, loading skeletons, empty states
- **Data Display** — Case study cards, stat blocks, comparison tables, logo walls, badge and tag systems
- **Disclosure** — Accordion for services and FAQ, tabs for capability categories, modal for full-screen work previews

#### MagicUI Components

1. **Animated Beam** — Connects service nodes (Video → Brand → Web → Fleet → Print) to visualize the single-system value proposition
2. **Number Ticker** — Animates outcome metrics on scroll (complaint calls reduced, fleet vehicles unified, years in industry)
3. **Marquee** — Continuous horizontal scroll of municipality and operator logos, plus rotating client quotes
4. **Blur Fade / Scroll Reveal** — Staggered entrance for case study grids and section headings on scroll
5. **Bento Grid** — Asymmetric portfolio layout letting a safety video reel, wrap photography, and a mailer spread coexist at different scales
6. **Animated Testimonial Carousel** — Auto-advancing quotes from municipal communications directors and operations managers
7. **Shine Border / Magic Card** — Hover treatment on service cards using the brand gradient as the traveling highlight

#### reactbits.dev Components

- **Navigation** — Gooey nav, dock-style service switcher, scroll-progress indicator
- **Layout** — Sticky scroll-stacked case study sections, parallax media panels, infinite scroll for the archive
- **Forms** — Animated input labels, focus-glow fields, submit-state morphing buttons
- **Feedback** — Success confetti on inquiry submission, animated loaders, ripple click feedback
- **Data Display** — Count-up stat cards, animated list reveals, tilted image cards for wrap and signage photography
- **Disclosure** — Expandable service panels, spotlight-on-hover capability cards

#### Custom Components

1. **Before / After Fleet Slider** — Draggable split-image comparison for vehicle wraps, wall graphics, and signage. The single most persuasive asset for a visually-driven, skeptical buyer; supports batch upload as new project photography is added.
2. **Safety Video Reel Player** — Custom-chromed video module with chapter markers by protocol topic, poster-frame grid, and a muted autoplay showreel in the hero. Includes captioning by default to reflect the accessibility standard the work itself must meet.
3. **Municipal Mailer Viewer** — Two-up spread viewer for resident communications with zoom, front/back flip, and annotation pins that explain *why* a layout decision reduces confusion — turning print samples into an argument rather than a gallery.
4. **Capability System Map** — Interactive diagram of the seven service areas showing how they interlock, with each node linking to relevant case studies. Directly answers the "five different vendors" pain point.
5. **Case Study Intake Template** — A structured, repeatable case-study layout (Situation → Constraint → Approach → Artifact → Outcome) so new project examples can be dropped in without redesigning the page each time.

### Micro-Interactions

1. **Button Hover** — Gradient sweeps 135° across the fill over 220ms `ease-out`; label shifts up 1px; subtle shadow bloom from `0 1px 2px` to `0 6px 16px`.
2. **Form Focus** — Border transitions from Medium Gray to Steel Teal over 150ms with a 3px outer glow at 20% opacity; floating label scales to 0.75 and translates up.
3. **Loading States** — Skeleton blocks shimmer using a low-opacity pass of the brand gradient, 1.4s linear infinite; never a spinner for content areas.
4. **Success Actions** — Submit button morphs to a checkmark with a 400ms spring, fills Success green, then a toast slides in from top-right and auto-dismisses at 4s.
5. **Navigation** — Header condenses height and gains a backdrop blur after 80px of scroll (250ms); active link underline animates horizontally between items rather than fading.
6. **Scrolling** — Sections reveal with a 12px upward translate and opacity fade, 500ms `ease-out`, staggered 60ms per child; media panels parallax at 0.85 scroll rate.
7. **Card Hover** — Portfolio cards lift 4px, image scales to 1.03 within a fixed mask, and a gradient border traces the perimeter over 600ms.

### Responsive Design

- **Mobile-First Approach**: All layouts are authored at the smallest viewport first and enhanced upward. This is a practical requirement, not a philosophy — operations managers, municipal staff, and drivers review this work on phones, frequently in the field. If the mobile view is compromised, the primary audience is compromised.

- **Breakpoints** (standard Tailwind CSS):

| Token | Min Width |
|---|---|
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |
| `2xl` | 1536px |

- **Mobile Adaptations**:
  - Navigation collapses to a hamburger drawer with full-height overlay and large tap rows
  - All multi-column grids stack to a single column below `md`; the bento portfolio becomes a vertical feed
  - Touch targets held to a 44×44px minimum with 8px minimum spacing between adjacent controls
  - Before/After slider switches from drag-handle to a tap-to-toggle control on touch devices
  - Display type scales down via `clamp()` rather than fixed breakpoint jumps
  - Video autoplay disabled on mobile data; poster frame with explicit play control instead
  - Sticky in-page section nav replaced with a bottom-anchored progress bar
  - Horizontal marquees pause on touch to prevent scroll conflict

### Accessibility

- **Color Contrast (WCAG AA)** — All text meets a minimum 4.5:1 ratio against its background; large text and UI components meet 3:1. Hi-Vis Amber and Ember Orange are never used for body text on light backgrounds; they carry Night Yard or Black text instead.
- **Keyboard Navigation** — Every interactive element is reachable and operable by keyboard in a logical DOM order. Modals trap focus and return it on close. A skip-to-content link is the first focusable element.
- **Screen Reader Support (ARIA)** — Semantic HTML first, ARIA only where semantics fall short. All portfolio imagery carries descriptive alt text; the Before/After slider exposes an accessible range input; video includes captions and transcripts as a standard, not an option.
- **Visible Focus Indicators** — A 2px Steel Teal outline with a 2px offset on all focusable elements, never removed. Focus styles are tested against both light and dark surfaces.
- **Respect for Reduced Motion** — `prefers-reduced-motion: reduce` disables parallax, marquees, autoplay, and scroll-triggered transforms, substituting instant state changes or simple opacity fades.

### Dark/Light Mode

Both modes are supported as first-class experiences, implemented through **DaisyUI themes** with custom `light` and `dark` theme definitions mapped to the design tokens below. The application detects `prefers-color-scheme` on first load and applies the system preference automatically. A persistent, user-selectable toggle in the header overrides the system setting and stores the choice in component state for the session. Dark mode uses Night Yard (`#1B2B36`) and Dark Blue (`#14212B`) as surface layers with the gradient retained at reduced saturation so that portfolio imagery — wraps, signage, video stills — remains the brightest element on the page in either mode.

---

## Implementation Guidelines

### CSS Framework

- **Tailwind CSS** — Utility-first foundation; all tokens registered in `tailwind.config.js` under `theme.extend`
- **DaisyUI** — Component primitives and the light/dark theming mechanism
- **Custom Utilities** — Project-specific utility layer for the brand gradient, gradient-text treatment, wrap-photography aspect masks, and print-spread proportions

### Animation Library

**Framer Motion** is the primary library, handling scroll-triggered reveals, layout transitions, the Capability System Map, page transitions, and gesture handling on the Before/After slider. **Tailwind Animations** handle simple, stateless cases — hover transitions, focus rings, skeleton shimmer, and marquee loops — to avoid loading motion runtime for trivial effects. All Framer Motion variants read `useReducedMotion` and degrade to opacity-only.

### Icon System

**Heroicons** (24px outline for navigation and UI, 20px solid for inline and dense contexts) serves as the standard set. It is supplemented by a small library of **custom SVGs** for industry-specific concepts Heroicons does not cover: front-loader and rear-loader trucks, roll-off containers, cart types by stream, wrap panel diagrams, and safety signage marks. Custom icons are drawn on the same 24px grid with a 1.5px stroke to sit seamlessly alongside the base set.

### Asset Management

| Asset Type | Format | Notes |
|---|---|---|
| Icons | SVG | Inline for themeable icons; sprite sheet for repeated sets |
| Photography & Screenshots | WebP | AVIF as progressive enhancement; JPEG fallback; responsive `srcset` at 640/1024/1536/2048 |
| Video | MP4 (H.264) + WebM (VP9) | Poster frame in WebP; captions as `.vtt` sidecar files |
| Print Samples | WebP from 300dpi source | Downloadable PDF offered for full-resolution review |
| Logos | SVG | Light and dark variants; fixed clear-space rules |

### Code Structure

- **Component-Based Architecture** — Feature-colocated components with a shared `ui/` primitives layer. Each custom component owns its types, styles, and tests. Case studies are content-driven from structured data, not hand-built pages.
- **Utility-First CSS** — Tailwind utilities in markup by default; `@apply` reserved for genuinely repeated patterns. No component-scoped stylesheets except for the gradient and print-spread utilities.
- **Responsive Variants** — Breakpoint prefixes applied inline and mobile-first (`text-base md:text-lg lg:text-xl`). Fluid type via `clamp()` for display sizes. Container queries used for portfolio cards that appear at multiple widths.
- **Design Token Source of Truth** — The JSON below is the canonical token file; Tailwind config and DaisyUI themes are generated from it rather than maintained in parallel.

---

## Design Tokens

```json
{
  "colors": {
    "primary": {
      "hiVisAmber": "#F5A524",
      "emberOrange": "#E86A2C",
      "signalRust": "#C4472B",
      "ironOxide": "#7A3B3B",
      "steelTeal": "#3F6B7A",
      "deepSteel": "#2F4858",
      "nightYard": "#1B2B36",
      "gradient": "linear-gradient(135deg, #F5A524 0%, #E86A2C 18%, #C4472B 36%, #7A3B3B 52%, #3F6B7A 70%, #2F4858 86%, #1B2B36 100%)"
    },
    "neutral": {
      "darkBlue": "#14212B",
      "mediumGray": "#5C6B75",
      "lightGray": "#EEF1F3",
      "white": "#FFFFFF",
      "black": "#0B0F12"
    },
    "functional": {
      "success": "#2E7D4F",
      "warning": "#D99000",
      "error": "#C0362C",
      "info": "#2C6E8F"
    }
  },
  "typography": {
    "fontFamily": {
      "primary": "Inter, sans-serif",
      "secondary": "DM Serif Display, serif"
    }
  },
  "spacing": {
    "xs": "0.25rem",
    "sm": "0.5rem",
    "md": "1rem",
    "lg": "1.5rem",
    "xl": "2rem",
    "2xl": "3rem",
    "3xl": "4rem"
  },
  "borderRadius": {
    "sm": "0.125rem",
    "md": "0.25rem",
    "lg": "0.5rem",
    "xl": "1rem",
    "full": "9999px"
  }
}
```
