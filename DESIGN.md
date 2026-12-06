# DESIGN.md — Premium Creative Engineer Portfolio

## Visual World

**Identity**: Premium Creative Engineer — a portfolio that earns attention through craft, restraint, and technical proof rather than decoration.

**Palette**:
```css
--midnight: #0B1020;      /* Primary dark background */
--slate: #192A45;         /* Secondary surfaces */
--slate-light: #2A3F5F;   /* Elevated surfaces */
--violet: #8B5CF6;        /* Primary accent */
--teal: #2DD4BF;          /* Secondary accent, success states */
--ivory: #F5F3EF;         /* Light mode background */
--ivory-dark: #E8E4DF;    /* Light mode surfaces */
--text-primary-dark: #FFFFFF;
--text-secondary-dark: rgba(255, 255, 255, 0.7);
--text-tertiary-dark: rgba(255, 255, 255, 0.5);
--text-primary-light: #0B1020;
--text-secondary-light: rgba(11, 16, 32, 0.7);
--text-tertiary-light: rgba(11, 16, 32, 0.5);
```

**Color Strategy**: Committed. Violet dominates headings and CTAs (40% of visual weight), teal handles interaction states and success, midnight/ivory establishes the ground.

**Typography**:
- **Display**: `'Inter', system-ui, sans-serif` at 700–900 weight, tracking -0.03em
- **Body**: `'Inter', system-ui, sans-serif` at 400–500 weight
- **Mono**: `'JetBrains Mono', 'Fira Code', monospace` for tech stack tags only
- Scale: 0.875rem body → 1rem → 1.25rem → 1.5rem → 2rem → 3rem → 4rem → 6rem display
- Line heights: 1.6 body, 1.2 headings, 1.4 subheadings

**Surfaces**:
- Cards: 16px radius, subtle shadow `0 4px 24px rgba(0, 0, 0, 0.08)` in light, `0 8px 32px rgba(0, 0, 0, 0.4)` in dark
- Borders: 1px solid, opacity 0.1 in dark, 0.15 in light
- No glassmorphism, no hard offset shadows, no gradient text as decoration

**Depth System**:
- Elevated cards: `translateY(-4px)` on hover + shadow intensity increase
- Layered composition: hero Z-index hierarchy for profile photo treatment
- Offset shadows with 8–16px blur, never zero-blur blocks

**Motion Grammar**:
One orchestrated entrance per section:
- Scroll-triggered fade-up on section entry: `opacity 0→1`, `translateY(32px→0)`, 600ms ease-out
- Hover states: 200ms ease-out for color/shadow changes
- Page transitions: none (single-page)
- Respect `prefers-reduced-motion`

**Assets**:
- Profile photo: `public/profile.png` — real photo, artistic halo treatment (violet/teal gradient glow, 48px blur, opacity 0.3)
- Project screenshots: actual captures, contained in subtle device mockup or clean border
- Icons: Lucide React library, 20–24px stroke-width 2

**Iconography**: Lucide React, consistent 2px stroke, icons never replace authored content

## Component Library

**NavigationBar**:
- Sticky, backdrop-blur with 90% opacity background
- Logo (name) left, theme toggle + links right
- 64px height, 1px bottom border
- Desktop: horizontal links, mobile: hamburger → slide-down drawer

**Hero (Experience mode)**:
- Two-column desktop (60/40 text/image), stacked mobile
- Left: Name as 6rem bold (-0.03em tracking), positioning as 1.5rem, availability badge (teal background, dark text, rounded-full), two CTAs (violet primary, outline secondary)
- Right: Profile photo in artistic treatment — circular crop, violet-teal gradient halo, geometric accent shape (SVG)
- Minimum height: 85vh desktop, auto mobile
- Background: subtle radial gradient from midnight center to deeper midnight edges

**FeaturedProjects**:
Three projects, three distinct layouts:
1. **MASI Forecast**: 5-column grid, image spans 3 cols, content 2 cols, image left
2. **TicketFlow**: 2-column even split in bordered card, content left, image right
3. **ARD AL KHAIR**: Full-width image (21:9 aspect), content below max-width 48rem

Each project card:
- Title: 3rem bold
- Description: 1.125rem, line-height 1.6, secondary color
- Tech stack: Mono font pills, teal background dark mode / violet-tinted light mode
- CTAs: GitHub (outline) + Demo (solid violet) when URLs exist, never fake buttons

**MoreProjects**:
- 3-column grid desktop, 1-column mobile
- Compact cards: white/slate-900 background, 1px border, 16px radius
- Title 1.125rem bold, description 0.875rem, tech pills 0.75rem
- Hover: border-color shifts to teal, translateY(-2px)

**Experience Timeline**:
- Vertical line (2px teal, opacity 0.3) with circular markers (16px, teal fill)
- Left-aligned content blocks, 32px padding-left
- Company name: 1.5rem bold violet, role 1.25rem, period + location 0.875rem tertiary
- Highlights: bulleted list, 1rem, secondary color, teal bullets

**SkillsGrid**:
- Grid of category cards (Backend, Frontend, AI/Data, Databases, DevOps, Security)
- Each card: category heading 1.125rem, skill pills in flex-wrap
- Pills: mono font, 0.875rem, slate background dark / ivory-dark background light

**Footer**:
- Contact info: email, phone, location with icons
- Social links: GitHub, LinkedIn (icon buttons, 40px, hover glow)
- Copyright line: 0.75rem tertiary

## Responsive Breakpoints

- Mobile: < 640px (1 column, stacked hero, 48px spacing)
- Tablet: 640–1024px (2 columns where applicable)
- Desktop: > 1024px (full layout, 96px section spacing)

## Dark/Light Modes

- Default: dark (matches professional dev audience night usage)
- Toggle: moon/sun icon in nav, 200ms transition on background + text colors
- Persist preference: localStorage `theme` key
- Smooth transitions: `transition: background-color 300ms, color 300ms`

## Accessibility

- Color contrast: all text meets WCAG AA (4.5:1 body, 3:1 large)
- Focus states: 2px solid violet ring, 2px offset
- Keyboard navigation: all interactive elements reachable
- Alt text: descriptive for profile + project images
- Aria labels: icon-only buttons, mobile nav toggle
- Motion: `@media (prefers-reduced-motion: reduce)` disables animations

## Technical Details

- Framework: Next.js 15 App Router, React 19, TypeScript
- Styling: Tailwind CSS + CSS variables for theme tokens
- Animations: Framer Motion for scroll-triggered reveals
- Images: next/image with priority on hero, lazy on projects
- Fonts: Inter from Google Fonts (preload display weights)
- Build: Static export, optimized for Vercel CDN

## Anti-patterns Avoided

- Generic white background + black text + one accent (the problem this solves)
- Same-size project cards in a grid (layouts vary by project)
- Kickers/eyebrows above headings (banned)
- Fake metrics or testimonials (none)
- Gradient text (never used)
- Glass blur everywhere (only nav backdrop)
- Unicode emoji as icons (Lucide SVGs only)
- Hard offset shadows (all shadows have blur)
- Light/dark picked by category (picked by usage scene: developers code at night)

## Reference Image

(To be added after build: screenshot of live hero + first featured project)

---

**Mode**: Experience — the visitor is inside the work itself, the portfolio leads from viewport 1.

**Build Path**: Code-led (working portfolio built directly, no comp approval needed)

**Last Updated**: 2024-12-04 (initial design system)
