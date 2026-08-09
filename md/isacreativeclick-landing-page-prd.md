# Product Requirements Document: IsaCreativeClick Landing Page

## Executive Overview

**Business:** IsaCreativeClick — Creative Direction, Brand & Communications for the Waste and Environmental Services Industry
**Principal:** Isabel Rodas
**Purpose:** Convert waste operators, municipal communications staff, and industry decision-makers directly into booked consultations by demonstrating industry fluency first, showing real work second, and making the scope of a working relationship legible before anyone picks up the phone.

**Critical distinction from a SaaS PRD:** There is no product to trial, no seats to license, and no self-serve signup. The offer is a person and a body of work. Therefore every conversion mechanic shifts from *"try the software"* to *"see the work and talk to Isabel."* Trust is not established through certification badges and uptime SLAs — it is established through recognizable industry knowledge, named municipalities, and artifacts the visitor can examine up close.

**Primary conversion action:** Book a consultation.
**Secondary conversion action:** Request the work portfolio / capability packet (lead capture, lower commitment).

---

## Audience Note (Governs All Copy)

The primary visitor is the Problem Aware avatar: a general manager or co-owner of a regional hauling operation, or a municipal communications/public works staffer who owns resident-facing messaging. They are:

- Skeptical of marketing vendors and allergic to agency language
- Not shopping for "branding" — they are reacting to a specific failure (a lost bid, a wave of resident complaint calls, an outdated safety video, a mismatched fleet)
- Evaluating whether the person on the other end actually understands routes, yards, OSHA, RFP cycles, and municipal approval chains

Every section must survive the question: *"Does this person actually know my business, or is this a template?"*

---

## Page Architecture & UI Components

### 1. Navigation Bar

**Requirements:**

- **Position:** Fixed/sticky header, remains visible on scroll
- **Components:**
  - Logo (left-aligned, clickable to top of page)
  - Primary navigation links: **Work, Services, Approach, About, Contact**
  - Secondary actions: **"Book a Consultation"** (primary CTA), **"See the Work"** (text link, anchors to portfolio)
- **Behavior:**
  - Desktop: horizontal navigation
  - Mobile: hamburger menu with full-height slide-out drawer
  - Transparent over the hero; solidifies to Night Yard (`#1B2B36`) with backdrop blur after 80px of scroll
- **Specifications:**
  - Height: 72px desktop, 60px mobile
  - Max-width: 1440px, centered
  - Z-index: 1000

**Adaptation note:** No "Sign In" and no "Pricing" link. There is no account and no published rate card. "Enterprise" is replaced by "Approach," which is where a municipal buyer goes to confirm this person can survive their procurement process.

---

### 2. Hero Section

**Requirements:**

- **Layout:** Two-column split (55/45) — copy left, visual right
- **Copy Structure:**
  - **Pre-headline:** Pill-shaped credibility badge with icon
    - Example: "15+ Years in Waste & Environmental Services"
    - Alternative: "Trusted by Municipal & Private Haulers"
  - **Headline (H1):** Outcome-focused, addresses the perception gap directly
    - Character limit: 60–80 characters
    - Power words appropriate to this audience: *Look, Match, Clear, Win, Stop* — avoid "transform," "accelerate," "revolutionize," which read as agency-speak to this reader
    - Working examples:
      - "Your Operation Runs Better Than It Looks. Let's Fix That."
      - "Safety Videos, Fleet Wraps and Resident Mailers That Actually Land."
  - **Subheadline:** 2–3 sentences, 150–200 characters
    - Must name the concrete deliverables — safety video, brand guidelines, website and UX, wall graphics, vehicle wraps, municipal resident communications — because specificity is the proof mechanism for this audience
  - **Trust Indicators:** Client logo bar — 5–7 municipality seals and hauler marks, grayscale with hover to color
    - *If logos are not yet cleared for use:* substitute a text strip — "Municipal contracts · Private haulers · Regional MRFs · Transfer stations"
  - **Dual CTA Strategy:**
    - Primary: **"Book a Consultation"** (high-contrast, Hi-Vis Amber fill on Night Yard)
    - Secondary: **"See the Work"** (ghost button, anchors to portfolio)
    - Micro-copy beneath: "Free 30-minute call • No pitch deck • I'll tell you if I'm not the right fit"

**Visual Component:**

- **Type:** Autoplaying muted showreel of actual work — not a product screenshot
- **Requirements:**
  - 15–20 second loop cutting between: a wrapped truck rolling out, a frame from a safety video, a brand guideline spread, a resident mailer, a website on a phone
  - Overlay caption chips naming each artifact as it appears ("Safety Video — Confined Space Series")
  - Minimum 1600×1200 source, WebP poster frame, retina-optimized
  - Must show breadth in under 20 seconds — the single-vendor value proposition is communicated visually before it is ever stated in copy
  - Fallback: static bento collage of four work images if video is unavailable

**Technical Specifications:**

- Section height: 90vh minimum
- Background: brand gradient at low opacity over Night Yard
- Responsive breakpoint at 1024px (stack to single column, visual below copy)
- CTA buttons: minimum 48px touch target
- Video disabled on mobile data; poster frame with explicit play control

---

### 3. Problem / Pain Point Section

**Requirements:**

- **Purpose:** Prove industry fluency by describing the visitor's week more accurately than they expected
- **Structure:** Statement + consequence framework

**Content Components:**

- **Section Headline:** Question format that surfaces the pain
  - "Still Wrapping Trucks One at a Time and Hoping the Mailer Made Sense?"
- **Problem Statements:** 4-column grid (reduces to 2 at tablet, 1 at mobile)

| Column | Title | Body |
|---|---|---|
| 1 | **The Bid Folder** | You lost a contract to an operation half your size because their capability packet looked like it belonged to somebody. Yours looked like it belonged to nobody. |
| 2 | **The Complaint Wave** | The collection notice went out unclear. Residents put carts out on the wrong day. They called the city. The city called you — and made a note for renewal. |
| 3 | **The Training Nobody Watches** | Your safety video is a decade old. New hires laugh through it. When an inspector asks what your current protocol is, you're not certain the video says the same thing your foreman does. |
| 4 | **The Patchwork Fleet** | Every truck was wrapped by whoever was available that year. From the street, you don't look like a fleet. You look like four companies sharing a yard. |

- **Supporting Consequence Line:** Each column closes with a plain-language cost line, styled in Signal Rust
  - Format: short italic sentence, not a fabricated statistic
  - Example: *"That folder cost you a three-year contract."*
  - **Do not invent statistics with fake citations.** If real, sourced industry figures (SWANA, NWRA, Waste Dive) are available at build time, use them with a visible citation. Otherwise use consequence framing, which is more credible to this audience than a stat they can't verify.
- **Visual Treatment:** Line icons at 2px stroke — truck, envelope, play button, clipboard — in Steel Teal with Hi-Vis Amber accent

**Technical Specifications:**

- Background: Light Gray (`#EEF1F3`) to contrast the dark hero
- Padding: 120px top/bottom desktop, 80px tablet, 60px mobile
- Grid: CSS Grid — 4 columns desktop, 2 tablet, 1 mobile
- Typography: H2 36–40px (DM Serif Display), body 18px (Inter), consequence line 16px italic

---

### 4. Solution Positioning Section

**Requirements:**

- **Purpose:** Position one experienced person with industry-specific fluency as more reliable than five disconnected vendors or one generic agency
- **Structure:** Narrative + transformation visual

**Content Components:**

- **Headline:** Direct positioning statement
  - "One System. Every Surface Your Company Touches."
- **Solution Narrative:** 3 paragraphs, no bullets
  - **Paragraph 1 — Bridge:** The problem isn't that any single piece is bad. It's that the truck, the video, the site, the sign and the mailer were each solved separately, by different people, in different years, with no shared reference. Nothing is wrong; nothing matches.
  - **Paragraph 2 — Approach:** Every engagement starts inside the operation — the yard, the routes, the safety walk-through, the city's approval calendar — before anything gets designed. The work is built collaboratively with the municipality and the people running the routes, because a brand system that ignores how the work actually gets done is decoration.
  - **Paragraph 3 — Outcome:** The result is an operation that presents the way it performs: drivers who understand the protocol, residents who read the notice, a fleet that reads as one company, and a capability packet nobody sets down.
- **Visual Proof:** Before/After transformation graphic
  - Left: five disconnected vendor artifacts, mismatched, scattered
  - Right: one unified system radiating from a single brand core
  - Alternative execution: an actual before/after of a real client fleet
- **Unique Value Proposition Callout:** Highlighted box, Steel Teal border, Hi-Vis Amber accent bar
  - "Unlike a general marketing agency, I already know what a confined-space protocol requires, how long your city's approval chain takes, and why a mailer has to be legible standing at a mailbox in the rain."

**Technical Specifications:**

- Layout: centered content, max-width 1200px
- Visual element: 60% width desktop, full width mobile
- Micro-interactions: elements fade + slide up 12px on scroll, 60ms stagger
- Background: White, minimal

---

### 5. Services & Outcomes Section

**Requirements:**

- **Purpose:** Detail the seven capability areas, each tied to a business outcome rather than a deliverable list
- **Structure:** Alternating left/right image-text blocks

**Service Blocks (7 total):**

| # | Service | Outcome Framing |
|---|---|---|
| 1 | **Safety Video Direction & Production** | Training your crew actually watches, current with your written protocol, defensible in an audit, captioned by default. |
| 2 | **Municipal Resident Communications** | Collection notices, cart guides, holiday schedules and program rollouts built to survive the city's approval chain and be understood at the mailbox — measured in complaint calls that don't happen. |
| 3 | **Brand Guidelines & Identity Systems** | One reference document so the next person who touches your logo, your truck or your letterhead doesn't have to guess. |
| 4 | **Vehicle Wrap Programs** | A fleet-wide wrap standard with a spec sheet any shop can execute, so truck #41 matches truck #12 three years from now. |
| 5 | **Website Direction & UX** | A site that reflects the size of the operation, gives residents self-service answers, and gives prospects a reason to keep reading. |
| 6 | **Environmental & Wall Graphics** | Facility, depot and office graphics that reinforce safety messaging and make the building look like the company. |
| 7 | **Creative Direction & Marketing Management** | Ongoing ownership of the whole system — campaigns, vendors, print buying, and the calendar — so it stays coherent after launch. |

**Per Service Block Structure:**

- Icon / visual representation
- Service name (H3, Inter Bold)
- Benefit-focused description, 3–4 sentences
- A specific artifact callout ("Deliverable: 12-page wrap spec sheet, print-ready")
- Supporting photograph or screenshot of real work

**Layout Pattern:**

- Alternating: Block 1 image right / Block 2 image left / continuing
- **Note:** With 7 blocks, alternating full-width sections runs long. Recommended alternative — feature the top 3 (Safety Video, Municipal Communications, Vehicle Wraps) as full alternating blocks, and present the remaining 4 as a bento grid below. This preserves scroll depth to the CTA.

**Technical Specifications:**

- Each feature block: full-width container, 1200px max content width
- Spacing: 100px between blocks desktop, 60px mobile
- Images: 600×450px, consistent 4:3 aspect ratio, WebP
- Responsive: stack to single column at 768px
- Scroll animation: fade + 12px slide, 500ms ease-out

---

### 6. Vendor Consolidation & Impact Estimator

**Requirements:**

- **Purpose:** Replaces the SaaS "ROI Calculator." Provides a tangible, personalized estimate of what fragmented creative work is currently costing — in vendor overhead, staff time, and resident complaint volume
- **Type:** Interactive calculator, honest and conservative by design

**Rationale for the change:** A software ROI calculator claims productivity gains from automation. A services business cannot credibly make that claim. What *can* be credibly estimated for this audience is: how many vendors they're currently coordinating, how much staff time goes into managing that coordination, and what a measurable reduction in resident complaint calls is worth in CSR hours. Every output must be labeled as an estimate.

**Functional Components:**

- **Input Fields:**
  - Number of vehicles in fleet (slider, 1–200)
  - Households served under municipal contracts (number input, 0–100,000)
  - Number of separate creative/print/sign vendors currently used (slider, 1–10)
  - Staff hours per month spent coordinating those vendors (slider, 0–60)
  - Average resident complaint calls after a mailing goes out (number input)
- **Calculation Logic:**
  - **Coordination cost:** `vendorCount × coordinationHours × loadedHourlyRate × 12`
  - **Complaint handling cost:** `complaintCalls × mailingsPerYear × avgHandleTimeHours × csrHourlyRate`
  - **Fleet consistency exposure:** flat estimate per non-conforming vehicle for re-wrap and correction
  - All rates presented as visible, editable assumptions — never hidden
- **Output Display:**
  - Large primary figure: estimated annual cost of fragmentation
  - Breakdown by category (coordination / complaint handling / fleet correction)
  - Horizontal bar comparison: "Current fragmented approach" vs. "Consolidated program"
  - Prominent disclaimer: *"Estimate only, based on the assumptions above. Actual figures vary by contract structure and market."*
  - CTA: **"Send Me This Estimate"** (lead capture — name, email, organization)

**Visual Design:**

- Layout: centered, max-width 900px
- Style: card with 12px radius, 1px Light Gray border, soft shadow
- Results in Hi-Vis Amber on Night Yard panel
- Typography: 48–60px for the headline figure

**Technical Specifications:**

- React component, local state for inputs
- Real-time recalculation, debounced 150ms
- Input validation with sensible industry defaults pre-filled
- Results count up on change (400ms spring)
- Mobile: inputs stack vertically, sliders remain full-width and thumb-sized for touch

```javascript
const estimateFragmentationCost = ({
  vendorCount,
  coordinationHoursPerMonth,
  loadedHourlyRate = 65,
  complaintCallsPerMailing,
  mailingsPerYear = 4,
  avgHandleTimeHours = 0.15,
  csrHourlyRate = 28,
  nonConformingVehicles,
  rewrapCorrectionCost = 1200,
}) => {
  const coordinationCost =
    coordinationHoursPerMonth * loadedHourlyRate * 12;

  const complaintCost =
    complaintCallsPerMailing * mailingsPerYear * avgHandleTimeHours * csrHourlyRate;

  const fleetCorrectionExposure =
    nonConformingVehicles * rewrapCorrectionCost;

  return {
    coordinationCost,
    complaintCost,
    fleetCorrectionExposure,
    total: coordinationCost + complaintCost + fleetCorrectionExposure,
  };
};
```

---

### 7. Case Studies & Social Proof Section

**Requirements:**

- **Purpose:** Convert the "does this person understand my business" objection into settled fact
- **Structure:** One featured case study + supporting testimonials + aggregate figures

**Primary Case Study Component:**

- **Layout:** Full-width feature — client mark, results, quote
- **Required Elements:**
  - Client logo or municipality seal (with written permission)
  - Context line: service area, fleet size, contract type
  - Three key results in large type
    - Example: "Complaint Calls Down 74% | 41 Vehicles Unified | 5 Vendors → 1"
  - Client quote, 2–3 sentences, with name, title, organization
  - Optional: photograph of the crew, the fleet, or the facility
  - CTA: "Read the Full Case Study"
- **Structure standard:** Situation → Constraint → Approach → Artifact → Outcome (the reusable Case Study Intake Template from the design system, so new examples drop in without redesign)

**Supporting Testimonials:**

- Layout: 3-column grid of equal-height cards
- Per card: 1–2 sentence quote, name, title, organization, small logo, one metric highlight
- **Priority sourcing:** quotes from a municipal communications director and an operations/safety manager carry more weight with this audience than an executive quote

**Figures Bar:**

- Position: below testimonials
- Content: 4–5 aggregate figures
  - Example: "15+ Years in the Industry | 40+ Safety Videos Produced | 300+ Vehicles Wrapped | 1M+ Resident Notices Delivered"
- **Only use verifiable numbers.** If a figure can't be substantiated, replace it with a qualitative claim rather than an estimate presented as fact.

**Technical Specifications:**

- Case study section: full-width Night Yard background
- Content max-width: 1200px
- Cards: equal height via CSS Grid
- Logos: SVG, max height 40px
- Responsive: 2 columns tablet, 1 column mobile
- Carousel if more than 6 testimonials

---

### 8. Engagement Models Section

**Requirements:**

- **Purpose:** Replaces the SaaS pricing table. Makes the shape and commitment level of working together legible without publishing rates
- **Structure:** 3-tier engagement card layout

**Rationale for the change:** Project scope in this business varies too widely to publish fixed prices, and municipal work is frequently bid or contracted. Publishing a rate card would either underprice complex work or scare off a qualified buyer. What the visitor actually needs to know is *what kind of relationship is available* and *what a first step costs them in time*.

**Engagement Tiers:**

- **Tier 1: Single Project**
  - For: one specific deliverable — a safety video, a wrap program, a mailer redesign
  - Includes: discovery, concept, production, final files, one round of handoff support
  - Typical timeline stated (e.g., "4–8 weeks")
  - CTA: "Scope a Project"

- **Tier 2: Brand Program** *(highlighted — most common)*
  - Visual highlight: elevated 8px, 2px Hi-Vis Amber border, "Most Common" badge
  - For: operations that need the whole system aligned — brand guidelines, fleet standard, site, video library, resident communications templates
  - Includes: everything in Single Project, plus a written brand guideline document, a fleet wrap spec, and templated resident communications the city's staff can reuse
  - Typical timeline: "3–6 months, phased"
  - CTA: "Book a Consultation" (primary button style)

- **Tier 3: Fractional Creative Director**
  - For: organizations that need ongoing creative ownership without a full-time hire
  - Includes: everything in Brand Program, plus campaign management, vendor and print buying oversight, municipal communications calendar management, and quarterly review
  - Emphasis: continuity, institutional knowledge, single point of accountability
  - CTA: "Talk About Ongoing Work"

**Comparison Table:**

- Below the cards, expandable detailed comparison
- Features as rows, engagement models as columns, checkmarks for inclusion
- Categories: Discovery & Strategy, Production, Municipal Communications, Fleet & Environmental, Ongoing Management

**Additional Elements:**

- **FAQ Micro-Section (4 questions):**
  - "How do you price work?" → *Answer honestly: scoped per project after a discovery call; hourly and retainer available; comfortable working within municipal procurement and bid requirements.*
  - "Do you work inside our procurement process?"
  - "Can you work with our existing print vendor / sign shop?"
  - "What do you need from us to start?"
- **Trust Indicators:** "Free initial consultation" · "Work within your procurement process" · "You own all final files" · "References available"

**Technical Specifications:**

- Layout: max-width 1400px
- Cards: equal height, minimum 500px
- Responsive: 3 columns desktop, 3 narrow at tablet, stacked at mobile with the highlighted tier first
- Hover: 4px lift with shadow bloom

---

### 9. How I Work With Municipalities & Operators

**Requirements:**

- **Purpose:** Replaces the SaaS "Integration & Security" section. Addresses the procedural and procurement concerns that actually block this deal
- **Structure:** Two sub-sections side by side

**Rationale for the change:** SOC 2 and SSO are irrelevant here. The equivalent anxieties for a municipal buyer are: *Can this person get through our approval chain? Are they insured? Can they hit a print deadline against a council calendar? Will they work with the vendors we already have?*

**Sub-section A — Works With Your Existing Vendors:**

- **Headline:** "I Work With the Vendors You Already Have"
- **Content:** Grid of collaborator categories rather than software logos
  - Print houses · Sign shops · Wrap installers · Video crews · Web developers · Mail houses · Photographers
- **Body:** "You don't have to replace your print vendor or your wrap installer. I create the standard and the files; they execute against a spec that removes the guesswork. If you'd rather I manage them, I'll do that too."
- **CTA:** "See How a Project Runs" → links to Approach page

**Sub-section B — Built for Public-Sector Process:**

- **Headline:** "Built to Survive Municipal Review"
- **Capability List:**
  - Familiar with council calendars, approval chains, and print deadlines
  - Public-records-aware: materials produced with the understanding they're public documents
  - Bilingual and plain-language layout standards for resident communications
  - ADA / WCAG-conscious design on digital deliverables
  - Comfortable inside RFP and bid processes; can supply required documentation
  - Fully insured; W-9, COI, and references available on request
- **Link:** "Request Capability Packet" (lead capture)

**Technical Specifications:**

- Background: slight Light Gray tint
- Layout: 50/50 split desktop, stacked mobile
- Category tiles: consistent sizing, 40px grid gap
- Padding: 100px top/bottom

---

### 10. Work Reel / Video Section

**Requirements:**

- **Purpose:** Let a skeptical visitor evaluate craft directly without talking to anyone
- **Structure:** Featured video embed with supporting context

**Components:**

- **Headline:** "See the Work"
- **Video Player:**
  - Featured piece: a full safety video excerpt or a 2–3 minute capability reel
  - Professional thumbnail with play overlay
  - Content: real deliverables in context — the truck on the route, the video on the training room screen, the mailer in a hand
- **Video Context:**
  - Brief description of what the viewer will see
  - Chapter markers by service area for reels over 2 minutes
  - Below-player link: "Skip ahead — book a consultation"
- **Secondary CTA:** "Want something like this for your operation? Book a consultation."

**Technical Specifications:**

- Container: 16:9, max-width 900px, centered
- Autoplay disabled; muted preview permitted on desktop only
- Lazy load
- **Closed captions required, not optional** — the brand sells accessible safety communication and must demonstrate it
- Responsive: maintain aspect ratio at all breakpoints

---

### 11. Final CTA Section

**Requirements:**

- **Purpose:** Convert visitors who read to the bottom — the highest-intent segment on the page
- **Structure:** Centered, high-impact

**Components:**

- **Headline:** "Ready to Look Like the Operation You Actually Run?"
- **Supporting Text:** "Book a free 30-minute call. Tell me what's broken — the mailer, the video, the fleet, the site. I'll tell you what I'd do about it, and whether I'm the right person for it."
- **Dual CTAs:**
  - Primary: **"Book a Consultation"**
  - Secondary: **"Request the Capability Packet"** (outline)
- **Trust Elements:** "Free consultation" · "No pitch deck" · "Straight answer on fit" · "References available"

**Visual Design:**

- Background: full brand gradient (`linear-gradient(135deg, #F5A524 0%, ... #1B2B36 100%)`)
- Layout: centered, 800px max-width for text
- Padding: 150px top/bottom desktop, 90px mobile
- Text: White, with headline in DM Serif Display

**Technical Specifications:**

- Full-width section
- Button height: 60px minimum
- Fade-in on scroll (disabled under `prefers-reduced-motion`)

---

### 12. Footer

**Requirements:**

- **Structure:** 4-column layout (reduced from 5 — a single-operator business does not need a Press Kit or Careers column, and empty columns signal padding)

**Content Sections:**

- **Column 1: About**
  - Logo
  - Tagline: "Creative direction for the waste and environmental services industry."
  - Isabel Rodas, Creative Director
  - Social: LinkedIn (primary — this is where the audience is), YouTube (work reel), Instagram (fleet and signage photography)
  - Copyright notice

- **Column 2: Services**
  - Safety Video Production
  - Municipal Communications
  - Brand Guidelines
  - Vehicle Wraps
  - Website & UX
  - Environmental Graphics

- **Column 3: Work & Resources**
  - Case Studies
  - Work Reel
  - Capability Packet
  - Approach / How Projects Run
  - Articles

- **Column 4: Contact**
  - Book a Consultation
  - Email
  - Phone
  - Service area
  - Availability note ("Currently booking [quarter]")

**Newsletter Signup:**

- Position: integrated into Column 1
- Copy: "Occasional notes on safety communication and municipal outreach that works. No pitches."

**Technical Specifications:**

- Background: Night Yard (`#1B2B36`)
- Desktop: 4 equal columns; Tablet: 2 columns; Mobile: single column with accordion sections
- Padding: 80px top, 40px bottom
- Typography: 14px, generous line height
- Social icons: 24×24px

---

## Visual Style Guide

*All values inherit from the IsaCreativeClick Brand Identity & Design System. This section restates the landing-page-relevant subset.*

### Color Palette

**Primary Brand Colors:**

- Gradient identity: `linear-gradient(135deg, #F5A524 0%, #E86A2C 18%, #C4472B 36%, #7A3B3B 52%, #3F6B7A 70%, #2F4858 86%, #1B2B36 100%)`
- Primary: Deep Steel `#2F4858`
- Secondary: Steel Teal `#3F6B7A`
- Accent (CTAs and highlights): Hi-Vis Amber `#F5A524`

**Neutral Colors:**

- Background: `#FFFFFF` (light) / `#1B2B36` (dark)
- Text Primary: `#14212B` (light) / `#EEF1F3` (dark)
- Text Secondary: `#5C6B75` (light) / `#9AA8B2` (dark)
- Borders: `#E1E6E9` (light) / `#2F4858` (dark)

**Semantic Colors:**

- Success `#2E7D4F` · Warning `#D99000` · Error `#C0362C` · Info `#2C6E8F`

**Contrast rule:** Hi-Vis Amber and Ember Orange never carry body text on light backgrounds. They carry Night Yard or Black text only.

### Typography

**Font Families:**

- Headings (Display, H1, H2): **DM Serif Display**
- Headings (H3–H6) and Body: **Inter**
- Mono: "SF Mono", Monaco, monospace

**Type Scale:**

| Level | Desktop | Mobile | Weight | Line Height |
|---|---|---|---|---|
| Display | 72px | 44px | 400 | 1.05 |
| H1 | 48px | 36px | 400 | 1.1 |
| H2 | 36px | 28px | 400 | 1.15 |
| H3 | 28px | 24px | 700 | 1.25 |
| H4 | 22px | 20px | 700 | 1.35 |
| Body Large | 18px | 17px | 400 | 1.6 |
| Body | 16px | 16px | 400 | 1.6 |
| Small | 14px | 14px | 400 | 1.55 |
| Caption | 12px | 12px | 400 | 1.45 |

Display type scales fluidly via `clamp()` rather than fixed breakpoint jumps.

### Spacing System

**Base Unit:** 8px
**Scale:** 8, 16, 24, 32, 40, 48, 64, 80, 100, 120px

**Section Padding:** 120px desktop / 80px tablet / 60px mobile
**Component Padding:** Large 40px · Medium 24px · Small 16px

### Component Styles

**Buttons:**

- **Primary:** Hi-Vis Amber background, Night Yard text, 8px radius, 16px/32px padding, 16px/600 type. Hover: gradient sweep 135° over 220ms, 1px label lift, shadow bloom to `0 6px 16px`. Active: scale 0.98.
- **Secondary:** transparent, 2px Steel Teal border, Steel Teal text, same dimensions. Hover: 10% Steel Teal fill.
- **Ghost:** transparent, Steel Teal text, 16px/24px padding. Hover: underline.

**Cards:**

- Background White (light) / `#22333F` (dark)
- Border 1px `#E1E6E9` / `#2F4858`
- Radius 12px, padding 32px
- Shadow `0 2px 8px rgba(20,33,43,0.08)`
- Hover: 4px lift, shadow to `0 8px 24px`

**Input Fields:**

- Height 48px, 1px `#D1D9DE` border, 6px radius, 12px/16px padding, 16px type
- Focus: Steel Teal border with 3px glow at 20% opacity; floating label scales to 0.75

**Iconography:**

- Line icons, 2px stroke, 24px standard / 32px feature / 48px display
- Custom SVGs on the same 24px grid for industry-specific marks: front-loader, rear-loader, roll-off, cart types, wrap panel diagram

### Animation & Interactions

**Timing:** Fast 150ms · Medium 300ms · Slow 500ms
**Easing:** Default `cubic-bezier(0.4, 0, 0.2, 1)` · Spring `cubic-bezier(0.68, -0.55, 0.265, 1.55)`

**Common Animations:** fade in · slide up 12–20px · hover scale 1.02 · press scale 0.98
**Scroll:** intersection observer trigger, fade + slide up, 60ms stagger between siblings
**Reduced motion:** `prefers-reduced-motion: reduce` disables parallax, marquees, autoplay, and scroll transforms; substitutes opacity-only fades

### Responsive Breakpoints

- Mobile 0–767px · Tablet 768–1023px · Desktop 1024–1439px · Large Desktop 1440px+
- Container max-widths: Default 1200px · Wide 1400px · Narrow 900px

---

## Technical Requirements

### Performance

- Page load < 3s on 3G
- First Contentful Paint < 1.5s
- Time to Interactive < 3.5s
- Lighthouse > 90 across Performance, Accessibility, Best Practices, SEO

**Heightened priority for this build:** the portfolio is media-heavy — wrap photography, video reels, mailer spreads. Aggressive image optimization and lazy loading are not optional. The hero video must not block FCP.

### Image Optimization

- WebP with JPEG fallback; AVIF as progressive enhancement
- Lazy load all below-fold media
- Responsive `srcset` at 640/1024/1536/2048
- Max 200KB photos, 50KB graphics
- Print samples: WebP from 300dpi source, with full-resolution PDF available on request
- SVG optimization (metadata stripped)

### Code Architecture

```
/components
  /Hero
  /ProblemGrid
  /SolutionNarrative
  /ServiceBlocks
  /FragmentationEstimator
  /CaseStudyFeature
  /TestimonialGrid
  /EngagementModels
  /MunicipalProcess
  /WorkReel
  /FinalCTA
  /Footer
  /shared (Button, Card, Input, Badge, BeforeAfterSlider, MailerViewer)
```

- Functional components with hooks
- React Context for theme (light/dark)
- Code splitting for the estimator, video player, and before/after slider
- **Case studies and service blocks driven from structured content files, not hand-built markup** — new work examples must be addable without touching layout code

### Styling

- Tailwind CSS utility-first; DaisyUI for theming
- Design tokens as the single source of truth; Tailwind config generated from the token JSON
- CSS variables for theme values
- Custom utility layer for the brand gradient, gradient text, wrap-photo aspect masks, and print-spread proportions

### Accessibility (WCAG 2.1 AA)

- Semantic HTML5, correct heading hierarchy, no skipped levels
- Descriptive alt text on every portfolio image
- ARIA labels on interactive elements; before/after slider exposes an accessible range input
- Full keyboard navigation, logical tab order, focus trap in modals
- Contrast 4.5:1 body / 3:1 large text
- 2px Steel Teal focus outline with 2px offset, never removed
- Captions and transcripts on all video
- Screen reader tested (NVDA/VoiceOver)

**Note:** accessibility is a sales argument here, not just compliance. The brand sells accessible safety and resident communication; the site must demonstrably meet the standard it sells.

### SEO Requirements

- **Meta:** title 50–60 chars, description 150–160 chars, Open Graph and Twitter Card tags
- **Structured Data:** JSON-LD for `LocalBusiness`, `ProfessionalService`, `Person` (Isabel Rodas), and `FAQPage`
- **Target keyword themes:** waste industry branding, safety video production waste, municipal resident communications design, refuse fleet vehicle wraps, solid waste marketing, hauler brand guidelines
- Proper H1–H6 hierarchy · internal linking · XML sitemap · configured robots.txt

### Analytics & Tracking

- GA4
- Event tracking: each unique CTA click · consultation form submission · capability packet request · estimator interaction and completion · video plays and completion rate · case study opens · scroll depth (25/50/75/100%)
- Heatmap tracking (Hotjar or similar)
- A/B testing capability

### Forms & Lead Capture

**Consultation Request Form Fields:**

- Full Name *(required)*
- Email *(required, validated)*
- Organization *(required)*
- Organization type *(dropdown: Private hauler · Municipality · Regional authority · MRF / Transfer station · Other)*
- Fleet size *(dropdown, optional)*
- Phone *(optional)*
- "What's the immediate problem?" *(textarea, optional — this field is the highest-value qualifier on the page; label it plainly)*

- **Validation:** real-time, helpful error messages
- **Submission:** loading state, success confirmation, error handling
- **Privacy:** privacy policy link, consent checkbox
- **Integration:** simple CRM or email automation (HubSpot free tier or similar) — enterprise CRM integration is unnecessary at this scale

### Browser Support

Chrome, Firefox, Safari, Edge (last 2 versions each) · Mobile Safari iOS 13+ · Chrome Mobile Android 8+

---

## Content Guidelines & Tone

### Voice & Tone

- **Plainspoken, peer-to-peer:** the voice of someone who has stood in the yard at 6 AM, not someone describing it from a conference room
- **Confident, not promotional:** state what the work does; let the artifacts carry the persuasion
- **Concrete over abstract:** operational nouns beat adjectives every time
- **Honest about fit:** willingness to say "I'm not the right person for that" is a conversion asset with a skeptical buyer

### Copywriting Principles

1. **Use the audience's vocabulary:** fleet, route, depot, yard, RFP, renewal, compliance, resident notice
2. **Ban agency language:** elevate, synergy, brand journey, storytelling, disruptive, best-in-class
3. **Lead with the recognizable situation,** then the cost, then the work — never with the service name
4. **Be specific with numbers you can defend;** use qualitative framing where you can't
5. **Address the real objections preemptively:** "another vendor who doesn't get this industry," "will this survive our approval process," "who owns the files"
6. **Show, don't tell:** every claim should sit next to an artifact
7. **No manufactured urgency** — this audience reads it instantly as a sales tactic and disengages

### Example Copy

**Hero Headline Options:**

- "Your Operation Runs Better Than It Looks. Let's Fix That."
- "Safety Videos, Fleet Wraps and Resident Mailers That Actually Land."
- "The Only Creative Director Who Already Knows Your Route Book."

**Service Description Example:**

> **Municipal Resident Communications.** A collection notice has one job: get read at the mailbox, in the rain, in ten seconds. When it doesn't, residents put carts out on the wrong day, they call the city, and the city makes a note before your renewal. I build resident communications that survive your approval chain and get understood the first time — schedule changes, cart guides, program rollouts, bilingual layouts. *Deliverable: print-ready files plus reusable templates your staff can update in-house.*

**CTA Copy:**

- "Book a Consultation" *(not "Contact Us")*
- "See the Work" *(not "Learn More")*
- "Request the Capability Packet" *(not "Download")*
- "Estimate What Fragmentation Costs You" *(for the calculator)*

---

## Development Handoff Notes

### Priority Order

1. Navigation + Hero *(critical first impression)*
2. Problem + Solution sections *(establishes fluency — the entire conversion thesis)*
3. Services & Outcomes
4. Case Studies & Social Proof *(highest trust weight; **blocked on client permissions — start clearance requests immediately**)*
5. Engagement Models
6. Municipal Process section
7. Work Reel
8. Final CTA + Footer
9. Fragmentation Estimator *(complex; acceptable as phase 2)*
10. Polish: animations, dark mode, performance

### Testing Checklist

- [ ] Responsive at all breakpoints
- [ ] All links functional
- [ ] Consultation form submits, validates, and reaches the inbox/CRM
- [ ] Video and media load; captions present
- [ ] Before/After slider works on touch and keyboard
- [ ] Estimator math verified against hand calculation
- [ ] Page speed targets met with full media load
- [ ] Accessibility audit passed (automated + manual keyboard + screen reader)
- [ ] Cross-browser testing complete
- [ ] Analytics events firing
- [ ] SEO meta and JSON-LD validated
- [ ] Dark mode consistent
- [ ] **All client logos, quotes, and project imagery cleared in writing**

### Design Assets Needed

- Logo (SVG, light and dark)
- Work photography: wrapped vehicles (multiple angles, in-context on route), wall and facility graphics, signage
- Safety video stills and full excerpt files
- Municipal mailer scans at 300dpi (front and back spreads)
- Website screenshots (desktop and mobile frames)
- Brand guideline document spreads
- Client logos and municipality seals *(with written permission)*
- Headshot of Isabel Rodas
- Custom industry icon set (SVG)
- Capability reel (MP4 H.264 1080p + WebM VP9, with `.vtt` captions)

---

## Conversion Optimization

### A/B Testing Opportunities

1. Hero headline — perception-gap framing vs. deliverable-list framing
2. Primary CTA copy — "Book a Consultation" vs. "See If I'm the Right Fit"
3. Hero visual — work reel video vs. static bento collage
4. Case study placement — above vs. below Services
5. Engagement Models — with vs. without indicative timelines
6. Consultation form length — 3 fields vs. 7 fields

### Personalization Opportunities

- Municipal vs. private-hauler hero variant driven by URL parameter (supports targeted outreach and conference follow-up)
- Geographic service-area testimonials
- Returning visitor: surface the capability packet CTA instead of the consultation CTA

### Exit-Intent Strategy

- Modal offering the capability packet or a specific case study PDF — *not* a discount or a countdown
- Message framed around the cost of leaving the problem alone, not scarcity

---

## Success Metrics

### Primary KPIs

| Metric | Target |
|---|---|
| Consultation request rate | 2–4% of visitors |
| Capability packet requests | 4–6% of visitors |
| Average time on page | 3+ minutes |
| Bounce rate | < 45% |
| Scroll depth reaching final CTA | 55%+ |

**Note on targets:** these are lower-volume, higher-value conversions than SaaS trial signups. A single consultation that converts to a Brand Program or Fractional Creative Director engagement can outweigh a quarter of trial signups. Optimize for *qualified* consultations — measured by the organization-type field and the "immediate problem" textarea — not raw form volume.

### Secondary Metrics

- Page load speed under full media load
- Consultation form completion rate (starts vs. submissions)
- Work reel play rate and completion rate
- Estimator engagement and completion rate
- Case study open rate
- Traffic source conversion rate — LinkedIn and industry publications expected to outperform paid search for this audience

---

*This PRD is written for AI-assisted development tools (Cursor, Windsurf, Claude Code) and human developers alike. All color, type, spacing, and token values inherit from the IsaCreativeClick Brand Identity & Design System document.*
