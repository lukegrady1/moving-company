# DESIGN.md — Moving Company Website

> A multi-page marketing site for a professional moving company. Built to convert: every page funnels to a quote request or phone call, while building enough trust to justify the click.

---

## 1. Project Overview

**Goal:** Generate qualified moving leads (residential + commercial) through a high-trust, conversion-focused website that ranks for local SEO and reads as a premium operator — not a Craigslist hauler.

**Primary KPIs**
- Quote form submissions (primary conversion)
- Click-to-call events from mobile (secondary conversion)
- Pages-per-session and scroll depth on service pages (engagement signal)
- Local pack rankings for "movers near me" + city-specific terms

**Audience**
- **Residential movers** (60%): Homeowners and renters relocating locally or long-distance. Anxious, time-pressed, price-sensitive but trust-driven.
- **Commercial movers** (25%): Office managers, facilities leads, small business owners. Want predictability, insurance coverage, and minimal downtime.
- **Specialty** (15%): Senior relocation, piano/safe moves, packing-only services. Higher-margin, referral-heavy.

**Tone:** Confident, calm, and competent. The site should feel like the moving company a friend with good taste would recommend — not the cheapest, not the flashiest, but the one that actually shows up on time and doesn't break your grandmother's china.

---

## 2. Brand Aesthetic Direction

### Concept: "Steady Hands"

The visual identity centers on **craftsmanship and reliability**. Moving is intimate work — strangers carrying everything you own. The design should radiate the calm assurance of a team that has done this a thousand times.

**Mood references:**
- The quiet confidence of a high-end residential contractor's site (think Sweeten or Block Renovation)
- Editorial photography style of Kinfolk or Cereal magazine
- The functional clarity of a Patagonia product page
- The warmth of a family-run business — but with the polish of a national brand

**What we are NOT:**
- Stock-photo "happy family in front of moving truck"
- Cartoon mover mascots
- Yellow/red/blue "BIG SAVINGS!" carnival aesthetic
- Generic SaaS gradients

### Color Palette

A grounded, earthy palette with a single confident accent. Avoids the corporate-blue trap that 90% of moving sites fall into.

```css
:root {
  /* Base — warm neutrals */
  --canvas: #F7F4EE;          /* Off-white, slight warmth — primary background */
  --paper: #FFFFFF;            /* Card surfaces, contrast lift */
  --ink: #1C1B17;              /* Near-black with brown undertone — body text */
  --ink-muted: #5A574E;        /* Secondary text, captions */
  --rule: #E5DFD2;             /* Hairline borders, dividers */

  /* Accent — confident, unexpected */
  --signal: #C8462C;           /* Burnt sienna / terracotta — CTAs, key accents */
  --signal-deep: #A33820;      /* Hover state, pressed buttons */

  /* Support */
  --moss: #3D4A2F;             /* Deep olive — secondary accent, badges */
  --kraft: #C4A77D;            /* Warm tan — illustrative accents, dividers */

  /* Functional */
  --success: #4A6B3A;
  --warning: #B8861B;
  --error: #9B3024;
}
```

**Usage rules:**
- **Canvas** dominates (≥70% of any viewport). Resist the urge to fill space.
- **Signal (terracotta)** is reserved for primary CTAs, key stats, and one focal element per section. If everything is highlighted, nothing is.
- **Moss** appears on trust badges, secondary buttons, and accent strokes — never as a large fill.
- Photography is rendered in a slightly warm, filmic grade. No cool blues.

### Typography

A pairing of one editorial serif and one neutral, geometric sans. This is the entire point of the typographic system — do not introduce a third family.

```
Display / Headlines:  "Fraunces" (variable, serif)
                      Used at 600 weight, optical size 144 for hero.
                      Soft, slightly idiosyncratic, warm.

Body / UI:            "Inter Tight" or "Söhne" (sans-serif)
                      Used 400 (body), 500 (UI labels), 600 (emphasis).
                      Tight tracking on display sizes.

Numerals / Stats:     Fraunces with tabular figures enabled.
                      Large stats use 'soft' optical size for warmth.
```

**Type scale (modular, 1.25 ratio at desktop):**
- Hero display: `clamp(3.5rem, 8vw, 7.5rem)` — Fraunces 600
- H1: `clamp(2.5rem, 5vw, 4rem)` — Fraunces 600
- H2: `clamp(1.75rem, 3vw, 2.5rem)` — Fraunces 500
- H3: `1.5rem` — Inter Tight 600
- Body: `1.0625rem / 1.65` — Inter Tight 400
- Small: `0.875rem` — Inter Tight 500, slight letter-spacing

Headlines mix serif and sans within a single line for editorial flair (e.g., "Move with **steady** _hands_." — "steady" in sans, italicized "hands" in Fraunces).

### Texture & Atmosphere

- **Grain overlay**: Subtle SVG noise (0.03 opacity) on hero and major section backgrounds. Adds the warmth of print.
- **Hairline rules**: 1px borders in `--rule`, used as quiet dividers between content blocks. Replaces drop shadows.
- **Photography treatment**: Black & white or warm-graded color, never both in the same section. Documentary style — real crews, real moves, real homes. No staged stock.
- **Iconography**: Custom 1.5px stroke line icons (Lucide as base, customized weights). No filled icons. No emoji.

---

## 3. Site Architecture

### Page Inventory (8 pages)

| # | Page | URL | Purpose |
|---|------|-----|---------|
| 1 | Home | `/` | Brand introduction, primary funnel to quote |
| 2 | Services | `/services` | Service overview hub, links to detail pages |
| 3 | Residential Moving | `/services/residential` | Conversion page for home moves |
| 4 | Commercial Moving | `/services/commercial` | Conversion page for office moves |
| 5 | Long-Distance Moving | `/services/long-distance` | Conversion page for interstate |
| 6 | About | `/about` | Trust-building, team, story, licensing |
| 7 | Service Areas | `/areas` | Local SEO hub, links to city pages |
| 8 | Get a Quote | `/quote` | Multi-step quote form (primary conversion) |

**Programmatic SEO layer (Phase 2, not in initial build):**
- `/areas/[city]` — One page per served city, dynamically generated. Reuses the GBL pSEO architecture (centralized data file → `generateStaticParams` → static rendering). Defer to V2 once core site is live.

### Global Navigation

**Desktop header** (sticky, transparent over hero, solid `--canvas` after 80px scroll):

```
[Logo]    Services ▾   Service Areas   About   ●  (555) 123-4567   [Get a Quote →]
```

- Services dropdown reveals Residential, Commercial, Long-Distance, Specialty
- Phone number is a `tel:` link, click-to-call, with a small pulsing dot indicating "available now" during business hours (driven by current time check)
- "Get a Quote" CTA is the only filled button in the header — terracotta on canvas, always visible

**Mobile header:** Logo left, phone icon + hamburger right. Drawer menu slides from right with full-screen takeover. Phone CTA is sticky at the bottom of the mobile drawer.

### Global Footer

Four columns on desktop, stacked on mobile:
1. **Brand** — logo, one-line tagline, license + insurance numbers
2. **Services** — links to all four service pages
3. **Areas** — top 6 cities served, "View all areas →"
4. **Contact** — phone, email, office address, business hours

Below the columns: a thin terracotta CTA band — *"Ready to move? Get your free quote today. [Get a Quote →]"* — repeats the primary conversion in case the user scrolled past every other one.

Bottom strip: copyright, privacy policy, terms, USDOT/MC numbers.

---

## 4. The Hero Section

The hero is the single most important element on the site. It must do four things in under three seconds:

1. **Communicate** what the company does and where
2. **Differentiate** from every other moving site (mostly via type and photography)
3. **Build trust** through visible credentials (license, rating, years)
4. **Convert** with two clear actions: get a quote, or call

### Layout (Desktop, ≥1024px)

A **70/30 asymmetric split** with a full-bleed photograph on the right and content on the left, breaking the safe-and-centered convention.

```
┌──────────────────────────────────┬───────────────────────┐
│                                  │                       │
│   [Eyebrow: Family-owned ·       │                       │
│    Boston, MA · Since 2008]      │     [ Photograph,     │
│                                  │       full bleed,     │
│   Move with steady               │       3:4 portrait,   │
│   hands.                         │       documentary     │
│   ────────────────               │       style — a       │
│   (massive serif, mixed          │       crew member     │
│    italic, ~120px)               │       carrying a      │
│                                  │       wrapped chair   │
│   We pack, lift, and place       │       through a       │
│   every box like it's our own.   │       sunlit hallway] │
│   Local & long-distance moves    │                       │
│   across New England.            │                       │
│                                  │                       │
│   [ Get a Free Quote → ]         │                       │
│   [ Call (555) 123-4567 ]        │                       │
│                                  │                       │
│   ─────────────────────          │                       │
│   ★ 4.9 (340)  ·  Licensed       │                       │
│   USDOT 1234567 · Insured        │                       │
│                                  │                       │
└──────────────────────────────────┴───────────────────────┘
```

### Component breakdown

**Eyebrow** (top of content column)
- Small caps, letter-spaced, `--ink-muted`
- Three pieces of info separated by middot: ownership type · primary city · founding year
- Establishes immediate context and locality (huge for SEO + trust)

**Headline**
- Two lines maximum. Heroic scale (`clamp(3.5rem, 8vw, 7.5rem)`).
- Mixed-style treatment: most words in Fraunces serif, ONE word italicized in a contrasting weight to add personality.
- The headline should be *specific*, not generic. Replace "Move with steady hands" with whatever line emerges from the brand voice exercise — but keep the structure: short, declarative, has a verb, hints at a feeling.
- A short horizontal terracotta rule (`--signal`, 60px wide, 3px tall) sits beneath the headline as a visual signature.

**Subhead**
- 2 lines, ~18px body size, `--ink-muted`
- States the offer plainly: what they do + service area
- Avoid adjective stacking. "Trusted, reliable, professional movers" is dead on arrival.

**CTA pair**
- **Primary**: "Get a Free Quote →" — filled `--signal` button, white text, slight shadow, scales to 1.02 on hover with shadow lift. Routes to `/quote`.
- **Secondary**: "Call (555) 123-4567" — outline button, `--ink` border, phone icon. `tel:` link. Equal visual weight; we want the user to choose what feels right for them, not what we prefer.
- Buttons are larger than typical (52–56px height). Generous tap targets read as confident, not cramped.

**Trust strip** (below CTAs, separated by a hairline rule)
- Star rating with review count (pulled from Google Reviews via API in V2; hardcoded for launch)
- "Licensed" + USDOT number
- "Insured" badge
- Rendered as a single horizontal line of small caps text, separated by middots — no badge graphics. Cleaner, more confident.

**Photograph (right column)**
- Full-bleed, edge-to-edge with the viewport on right side. No padding, no border-radius.
- Documentary B&W or warm-graded color shot of a real crew member mid-action. No grinning, no thumbs-up.
- The image extends slightly above the header (header is transparent over hero).
- A subtle vertical grain overlay sits over the image at 0.04 opacity.

### Hero motion (Framer Motion)

A single, well-orchestrated entrance. Resist the temptation to animate everything.

```
On mount (staggered, 80ms between elements):
  1. Eyebrow fades in + 8px upward translate (300ms ease-out)
  2. Headline character-by-character or word-by-word reveal — opacity + y-offset
     (Use Framer's stagger with delayChildren: 0.15, staggerChildren: 0.04)
  3. Terracotta rule draws in from left to right (scaleX 0→1, 400ms)
  4. Subhead fades in
  5. CTAs fade in
  6. Trust strip fades in last
  
Photograph:
  - Subtle scale from 1.05 → 1.0 over 1.2s (the "Ken Burns hint")
  - Image has `loading="eager"` and `priority` (Next.js Image)
  
On scroll:
  - Headline gets a slight parallax (translateY based on scroll position, max -40px)
  - Photo gets opposite parallax (translateY +20px) for depth
  - Use `useScroll` + `useTransform` from Framer Motion
```

### Mobile hero (≤768px)

The split layout collapses to stacked. Photo becomes a 16:9 banner above the content. Headline scales down to `clamp(2.5rem, 10vw, 3.5rem)`. CTAs become full-width and stack vertically — primary on top. Trust strip remains horizontal but wraps if needed.

A **sticky bottom call bar** appears on mobile after the user scrolls past the hero: a thin bar at the bottom of the viewport with "Get a Quote" + "Call" — always within thumb reach.

---

## 5. Page-by-Page Designs

### 5.1 Home (`/`)

**Sections (in order):**

1. **Hero** — as detailed above
2. **Services overview** — Four-card grid, each card linking to a service page. Card design: hairline border, generous whitespace, custom line icon, service name in Fraunces, one-line description, "Learn more →" link in terracotta.
3. **The process** — 4-step horizontal timeline ("Quote → Plan → Move → Settle"). Each step has a number in serif, a short title, and a sentence of detail. A horizontal terracotta line connects the steps with animated draw-in on scroll.
4. **Social proof band** — A single, large pull-quote testimonial, set in Fraunces italic at H2 size. Below it: customer name, move type, and date. Subtle nav arrows allow cycling through 3–5 testimonials.
5. **Why us** — Three-column trust block: years in business, moves completed, insurance coverage. Numbers are massive (Fraunces, ~96px) with a one-word label below. This is the "stat brag" but done with restraint.
6. **Service area map** — A custom SVG map of New England with served cities marked as small terracotta dots. Hovering a dot reveals city name. Clicking routes to `/areas/[city]` (V2). Conveys "we actually serve your area" instantly.
7. **Recent moves gallery** — Editorial photo grid (asymmetric, Bento-style), 6 images of real recent jobs. Each has a small caption: "3BR · Cambridge → Newton · April 2026". Builds proof of frequency.
8. **FAQ** — Accordion, 6–8 questions. Schema-marked for SEO. Questions written in plain language ("How much does a local move cost?" not "Pricing inquiries").
9. **Final CTA section** — Full-bleed terracotta band, white serif headline ("Ready when you are."), single primary CTA. The visual full-stop of the page.

### 5.2 Services Hub (`/services`)

A directory page that's more useful than the typical "here are our services" lineup. Each service gets a generous block — large representative photo, headline, 2–3 sentences of plain-language description, a small bullet list of what's included, a CTA link to the detail page. Alternates left/right photo placement as you scroll for visual rhythm.

Below the four core services: a smaller **"Specialty Services"** section covering piano moves, safe moves, senior relocation, packing-only — each as a compact card with icon + title + one-line description.

### 5.3 Service Detail Pages (`/services/[service]`)

Three of these (residential, commercial, long-distance), each following the same template but with category-specific content.

**Template:**

1. **Service hero** — Smaller than the homepage hero. Eyebrow names the service, headline is benefit-focused (e.g., "A residential move that actually feels handled."). Right side: relevant photograph. Single CTA: "Get a Quote".
2. **What's included** — Two-column block. Left: heading + paragraph about the service philosophy. Right: a checklist of everything included (e.g., for residential: protective wrapping, disassembly/reassembly, floor protection, etc.). Items use a custom checkmark in moss green.
3. **How it works** — A vertical timeline with 5–6 steps detailing the actual process, from initial call to final walkthrough. Each step has a serif number, title, paragraph. Anchored by a terracotta vertical line on the left.
4. **Pricing transparency** — A real-talk section about how moves are priced (hourly vs. flat rate, what affects cost, what's never extra). Builds enormous trust by addressing the #1 anxiety. Includes a "Get an exact quote" CTA.
5. **Recent moves** — 3 case study cards, each with a photo, location, scope, and a 2-sentence customer quote.
6. **FAQ** — Service-specific questions (5–7).
7. **Final CTA** — Repeats the homepage closer pattern.

### 5.4 About (`/about`)

The trust page. This is where research-mode users go before they request a quote.

1. **Editorial hero** — Black-and-white portrait of the founder/owner, full-bleed left side. Right: "We started [Company] in 2008 because moving deserved better." (Story-driven headline). Below: 2 paragraphs of origin story written like a real human wrote them.
2. **Our crew** — Grid of 6–10 team member cards. Each card: B&W photo, name, role, years with company, one personal note ("Has moved 3,000+ pianos. Plays none of them."). The personal notes are critical — they make the team feel real.
3. **Credentials** — Visual layout of licenses, insurance, USDOT, BBB rating. Real document scans framed editorially, not as badge clipart.
4. **Community** — Photos and short paragraph about local involvement (sponsorships, charity moves, etc.). Optional but powerful for local trust.
5. **Final CTA**

### 5.5 Service Areas (`/areas`)

A directory page for SEO and orientation. Lists all served cities organized by region (e.g., "Greater Boston", "Worcester County", "North Shore", "South Shore"). Each city is a link styled as a clean two-column list (city name | "View →"). Hovering a row reveals a subtle terracotta highlight on the left edge.

Above the city list: a paragraph explaining service radius and a "Don't see your city?" callout linking to the quote form.

### 5.6 Get a Quote (`/quote`)

The primary conversion page. A multi-step form that feels less interrogative than a typical lead form.

**Design principles:**
- One question per step. Progress bar at top. Estimated time ("Takes 90 seconds") in eyebrow.
- Generous whitespace — the form feels like a conversation, not a DMV intake.
- Each step has a relevant illustrative element (small line drawing) on the right to break up the formality.
- Validation is forgiving — never red error states until submission attempt.
- Final step is contact info, then a confirmation page with what to expect next.

**Steps:**
1. Move type (residential / commercial / long-distance / specialty) — large card buttons
2. Move date (date picker, with "flexible" option)
3. Origin (address autocomplete via Google Places)
4. Destination (address autocomplete)
5. Home/office size (studio / 1BR / 2BR / 3BR / 4BR+ / office sqft)
6. Special items (piano, safe, art, gun safe — checkbox grid)
7. Contact info (name, phone, email)
8. Confirmation

**Confirmation page:** Large serif "Thanks, [first name]." Photograph of a crew member smiling subtly. A clear list of next steps ("We'll call within 2 business hours. Quote in your inbox same-day. No pressure, no spam."). A phone number for impatient users. No upsells, no popups, no Calendly embed — just a calm, human acknowledgment.

---

## 6. CTA Strategy

CTAs are not just buttons — they're a system. Every page must have them in the right places, in the right hierarchy, in the right voice.

### CTA hierarchy

- **Primary CTA**: "Get a Free Quote →" (terracotta filled button) — appears in hero, mid-page, and footer of every page. Routes to `/quote`.
- **Secondary CTA**: Phone number (outline button or text link) — present in header (always), hero, and after pricing/trust content.
- **Tertiary CTA**: "Learn more →" on service cards (text link in terracotta) — routes to detail pages.

### CTA placement rules

- Every page has a CTA above the fold (in the hero or sub-hero).
- Long pages (home, service detail) have a mid-page CTA after the third major section.
- Every page ends with a final terracotta CTA band.
- Mobile users see a sticky bottom bar with both CTAs after scrolling past the hero.
- The header CTA is always visible and never disappears on scroll.

### CTA copywriting

Avoid: "Submit", "Click here", "Request information", "Contact us today!"

Use: "Get a free quote", "See pricing", "Call (555) 123-4567", "Talk to a real person"

The voice of a CTA should match the voice of the section. After a trust section: "Get a quote you can actually trust." After a process section: "Start your move." After pricing: "See what your move costs."

### CTA button spec

```
Primary:
  bg: var(--signal)           hover: var(--signal-deep)
  color: #FFFFFF
  padding: 14px 28px
  font: Inter Tight 500, 16px, letter-spacing -0.01em
  border-radius: 4px          (subtle, not pill — pills feel SaaS-y)
  shadow on hover: 0 8px 24px rgba(200, 70, 44, 0.25)
  transform on hover: translateY(-1px)
  transition: 200ms ease-out
  
Secondary:
  bg: transparent
  color: var(--ink)
  border: 1.5px solid var(--ink)
  same padding, type, radius
  hover: bg becomes var(--ink), color becomes var(--canvas)
```

---

## 7. Component Library (shadcn/ui customization)

Use shadcn/ui as the base, but heavily customize tokens to match the aesthetic. Components likely needed:

- `Button` — primary, secondary, ghost variants per spec above
- `Card` — used for service cards, team cards, case studies. Hairline border by default, no shadow.
- `Accordion` — for FAQs. Custom chevron, generous padding, hairline divider between items.
- `Dialog` — for any modal needs (image lightbox, video preview).
- `Form` + `Input` + `Select` + `RadioGroup` + `Checkbox` — heavily restyled for the quote form. Inputs are bottom-bordered only (no full borders), large type, generous padding.
- `Sheet` — for mobile nav drawer.
- `Tooltip` — for service area map hover details.
- `Toast` — for form submission feedback.

**Custom components (not in shadcn):**
- `<HeroSection>` — homepage and service page hero variants
- `<ServiceCard>` — branded card with icon + content
- `<TestimonialQuote>` — large editorial pull-quote
- `<StatBlock>` — large number + label trust component
- `<ProcessTimeline>` — horizontal (home) and vertical (service detail) variants
- `<CTABand>` — full-bleed terracotta closer
- `<ServiceAreaMap>` — custom SVG map of New England
- `<StickyMobileCTA>` — bottom-of-viewport call bar on mobile

---

## 8. Technical Implementation

### Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 with custom CSS variables (defined in `globals.css`)
- **Components**: shadcn/ui (customized via `components.json`)
- **Animation**: Framer Motion
- **Forms**: React Hook Form + Zod validation
- **Address autocomplete**: Google Places API
- **Hosting**: Vercel
- **Images**: `next/image` with AVIF/WebP, served from `/public` initially, Cloudinary in V2 for transformations
- **Analytics**: GA4 + GTM (track quote starts, quote completes, click-to-call)
- **Forms backend**: Resend for transactional email + a webhook to GoHighLevel for CRM intake

### File structure

```
app/
  layout.tsx                  # Root layout, fonts, header/footer
  page.tsx                    # Homepage
  services/
    page.tsx                  # Services hub
    residential/page.tsx
    commercial/page.tsx
    long-distance/page.tsx
  about/page.tsx
  areas/
    page.tsx                  # Areas hub
    [city]/page.tsx           # V2 — programmatic city pages
  quote/
    page.tsx                  # Multi-step form
    success/page.tsx          # Confirmation
  api/
    quote/route.ts            # Form submission handler

components/
  ui/                         # shadcn primitives
  layout/
    Header.tsx
    Footer.tsx
    StickyMobileCTA.tsx
  sections/
    HeroHome.tsx
    HeroService.tsx
    ServicesGrid.tsx
    ProcessTimeline.tsx
    TestimonialQuote.tsx
    StatBlock.tsx
    ServiceAreaMap.tsx
    CTABand.tsx
    FAQ.tsx
  quote/
    QuoteForm.tsx
    QuoteStep[N].tsx          # One per step

lib/
  data/
    services.ts               # Service definitions
    cities.ts                 # Service area data
    testimonials.ts
    team.ts
    faq.ts
  utils.ts
  validators.ts               # Zod schemas

public/
  fonts/                      # Self-hosted Fraunces + Inter Tight
  images/                     # Optimized photography

styles/
  globals.css                 # CSS vars, base styles, font-face
```

### Performance targets

- Lighthouse Performance ≥95 (mobile)
- LCP ≤2.0s on 4G
- CLS ≤0.05
- All images served as AVIF/WebP with `next/image`
- Fonts self-hosted with `font-display: swap` and preload for the hero font
- No render-blocking third-party scripts above the fold (GTM loaded with `next/script` strategy="lazyOnload")

### SEO foundations

- One H1 per page, keyword-aligned but human-readable
- Schema markup: `LocalBusiness`, `MovingCompany`, `Service`, `FAQPage`, `Review`, `BreadcrumbList`
- `sitemap.xml` generated dynamically (include service area pages once V2 ships)
- `robots.txt` with sitemap reference
- OG images per page (1200×630, branded template)
- Meta descriptions written manually for each core page (no auto-gen)
- Internal linking: every service page links to relevant area pages (V2), every area page links to all services
- Page titles follow: `{Page Topic} | {Company} — {City}, {State} Movers`

### Accessibility

- All interactive elements keyboard-navigable
- Focus states use a 2px terracotta outline with 2px offset
- Color contrast ≥4.5:1 for body text (verified for the warm palette)
- Photography includes meaningful `alt` text (not "moving truck")
- Form fields have visible labels (not just placeholders)
- Phone numbers have `aria-label` like "Call us at (555) 123-4567"
- Skip-to-content link available for keyboard users
- Respects `prefers-reduced-motion` — disables parallax and stagger animations

---

## 9. Build Phases

**Phase 1 — Core site (target: 3 weeks)**
- Design system + shadcn customization
- Homepage with full hero
- All 4 service pages (hub + 3 detail)
- About, Areas hub, Quote form, Confirmation
- Header + footer + mobile drawer
- Sticky mobile CTA
- Form integration with GHL + Resend
- Basic SEO (titles, descriptions, schema, sitemap)
- Deploy to Vercel with preview branches

**Phase 2 — Programmatic SEO + content (target: +2 weeks)**
- Per-city dynamic pages (`/areas/[city]`) using the GBL pSEO pattern
- Centralized cities data file with services served per city
- Internal linking: cities ↔ services
- Blog/resources section (V3 candidate, not required at launch)
- Google Reviews API integration for live testimonials and rating in hero

**Phase 3 — Optimization**
- A/B testing framework (Vercel Edge Config or PostHog flags)
- Test variants on hero headline and primary CTA copy
- Heatmap analysis (Hotjar or PostHog session replay)
- Iterate on the quote form drop-off points

---

## 10. Open Questions

Items to confirm before kickoff:

1. **Brand name and final voice/tone** — the "Steady Hands" concept above is a starting point and should be refined against the actual company name and existing identity (if any).
2. **Photography** — does the company have a usable photo library, or do we need to commission a 1-day shoot? **Strong recommendation: shoot it.** Stock will undermine the entire aesthetic.
3. **Service area scope** — confirm exact cities/regions for the Areas page and V2 pSEO build.
4. **Pricing model** — flat-rate, hourly, or hybrid? Affects how the pricing transparency section is written.
5. **Existing reviews** — Google Business Profile setup status, current review count, and whether we can pull live reviews via API at launch or hardcode initially.
6. **CRM integration** — GoHighLevel webhook details, pipeline routing, automated SMS/email follow-up sequences.
7. **Phone tracking** — single number or call tracking via CallRail/etc. for attribution? Affects how the phone CTA is implemented.

---

*This document is a starting point. Every section is meant to be challenged and refined in collaboration with the client. The goal is a website that converts because it earns trust — not because it shouts.*