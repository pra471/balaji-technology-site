# DESIGN.md: Design System and Page Layouts

This file defines how the site looks and behaves. It includes every change from the **"Balaji Technologies – Desktop Website UI/UX Improvement Report"**. §9 maps each report item to where it's implemented, and lists the decisions taken where the report was open or contradicted itself.

---

## 1. Design principles

1. **Trust over hype.** Calm colours, plain language, no stock photos of people, no fake numbers.
2. **Use the space well on desktop.** Wide containers, two-column heroes, cards in grids instead of narrow stacks. This is the main theme of the UI/UX report.
3. **One pattern, used everywhere.** All four service pages share one template, so a visitor learns it once.
4. **Forms are the product.** Every page leads to a clear, easy, well-organised form.
5. **Accessible by default.** WCAG 2.2 AA (QUALITY.md §1).

---

## 2. Design tokens (Tailwind v4 `@theme` in `globals.css`)

### 2.1 Colours
Keep the brand palette from the current site, and add a light-blue **info** scale. The report asks for the "details" cards to move from orange to light blue.

| Token | Hex | Use |
|---|---|---|
| navy-50 | #f2f4fb | Hero background gradient start |
| navy-100 | #e3e7f6 | |
| navy-200 | #c8d1ee | Borders on navy surfaces |
| navy-600 | #3a4792 | Links on hover |
| navy-800 | #2b3260 | Primary button hover |
| navy-900 | #1e2a5a | **Primary brand**: headings, primary buttons, step circles, theme-color |
| navy-950 | #141b3c | Footer background |
| teal-50 | #eefbfa | Icon tile background |
| teal-200 | #ace9e6 | How-it-works connecting line |
| teal-600 | #158082 | Checkmarks, illustration accent colour |
| teal-700 | #146769 | Icons and accent text on white (passes AA) |
| info-50 | #eff6ff | **Info card background** (light blue) |
| info-200 | #bfdbfe | Info card border |
| info-700 | #1d4ed8 | Info card icons |
| info-900 | #1e3a8a | Info card title text |
| ink-50 | #f8f9fa | Form section background, neutral cards |
| ink-200 | #e4e7eb | Card borders, dividers |
| ink-300 | #cdd3da | Input borders |
| ink-500 | #6b7682 | "(optional)" labels, hints |
| ink-600 | #4d5760 | Body text secondary |
| ink-700 | #3a424a | Body text |
| ink-800 | #262c33 | List item text inside info cards |
| ink-900 | #171b20 | Strongest text |
| success-50 / 200 / 700 / 900 | #ecfdf3 / #abefc6 / #067647 / #054f31 | Success cards, thank-you icon |
| danger-50 / 200 / 700 / 900 | #fef3f2 / #fecdca / #b42318 / #7a271a | **Errors only**, plus the required asterisk |
| warning-50 / 200 / 700 / 900 | #fffaeb / #fedf89 / #b54708 / #7a2e0e | **Reserved.** Not used for page content (see §3). |

### 2.2 Typography
- Font: system stack `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", Arial, sans-serif`. Use a monospace stack for reference numbers.
- Scale (rem / line-height): xs .75/1.5 · sm .875/1.6 · base 1/1.7 · lg 1.125/1.6 · xl 1.3125/1.45 · 2xl 1.5625/1.35 · 3xl 1.9375/1.25 · 4xl 2.4375/1.15 · 5xl 3/1.08
- H1: 4xl on mobile, 5xl from `lg`, weight 700, navy-900, `text-balance`
- H2: 3xl, weight 700, navy-900
- H3: xl, weight 600, ink-900
- Body: base, ink-700. Lead paragraph: lg, ink-600. Line length max 65ch.

### 2.3 Layout
- Breakpoints: sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536
- **Container:** `max-w-7xl` (1280px), side padding 16px / 24px (sm) / 32px (lg). The report asks for wider containers in "How it works" and "Promises", so those use this full width and not a narrow one.
- Prose container (legal pages): `max-w-3xl`
- Form container: `max-w-3xl` (768px), centred
- Section vertical padding: 64px mobile, 96px from `lg`
- Radius: cards 12px, buttons and inputs 8px, icon tiles 8px, badges full
- Shadows: `card` = 0 1px 2px rgb(23 27 32/.04), 0 1px 3px rgb(23 27 32/.06); `raised` for dropdown and hovered cards

---

## 3. Information card tones

The report notes that the orange "details" card "gives the impression of a warning" when it's only general information. The fix applies **site-wide**: page content never uses amber or orange.

| Tone | Look | Use for |
|---|---|---|
| `info` | info-50 bg, info-200 border, info-700 icon, info-900 title | "Details we confirm with you directly", "How we quote", "Your idea stays yours", "What happens next", preview banner, legal pending notices |
| `neutral` | ink-50 bg, ink-200 border, ink-600 icon, ink-900 title | Limits and disclaimers: "On placement support", "What we cannot promise", "About marketplace approval" |
| `success` | success-50 bg, success-200 border, success-700 icon | Privacy reassurance: "Your details", "How your application is handled", thank-you |
| `danger` | danger-50 bg, danger-200 border, danger-700 icon | Form errors and failed submissions **only** |

Every card has an icon and a visible title, so meaning never depends on colour alone.

---

## 4. Components

### 4.1 Header
- Sticky, 72px tall, `bg-white/95` with backdrop blur, 1px ink-200 bottom border once scrolled
- Left: logo mark (32px) + "Balaji Technologies" wordmark. Right: Services ▾ · About · Contact · **Get started** (primary button, md size)
- The current page's nav item gets `aria-current="page"` and a 2px navy underline
- Below `lg`: logo + menu button (44×44px, aria-label "Open menu" / "Close menu")

### 4.2 Services dropdown (report: Header item)
- Opens on **click/tap and keyboard** (Enter/Space). Hover-to-open is optional, but clicking must always work.
- Panel: 440px wide, white, radius 12, `raised` shadow, 8px padding, opens below the button aligned left
- Each item is one row, 64px min height, 12px padding, radius 8, hover/focus bg ink-50:
  - **Icon tile** 40×40, teal-50 bg, teal-700 lucide icon 20px (GraduationCap, Rocket, Megaphone, Store). All icons the same size and style (report: "small, consistent icons").
  - Label: sm, weight 600, ink-900
  - Description: sm, ink-600, **one line**, truncated with an ellipsis if needed (report: "shorten to one or two lines"). Text from CONTENT.md §2.4.
- Divider, then "Compare all services →" link (sm, weight 600, navy-900)
- Accessibility: disclosure pattern. `button[aria-expanded][aria-controls]`. Esc closes and returns focus to the button. Clicking outside or tabbing out closes it. Arrow keys move between items (nice to have).

### 4.3 Mobile navigation
Full-width panel under the header. It contains the four services (same icon tiles + label, no description), About, Contact, and a full-width **Get started** button. Lock body scroll while open, close on Esc and on route change.

### 4.4 Buttons
| Variant | Style |
|---|---|
| Primary | navy-900 bg, white text, hover navy-800 |
| Secondary | white bg, 1px ink-300 border, navy-900 text, hover ink-50 |
| Link | navy-900 text, underline on hover, trailing → icon |

Sizes: md = 44px tall, 16px x-padding; lg = 48px tall, 24px x-padding. All buttons use `whitespace-nowrap`, so their text never wraps. Focus ring: 2px navy-600 outline with 2px offset. Loading state: spinner + "Sending…" with `aria-busy`, and the button is disabled.

### 4.5 Cards
- **Service card:** white, ink-200 border, radius 12, 24–28px padding. Contains the icon tile, H3, summary, 4 highlights with teal check icons, and a link button at the bottom (`mt-auto`). Equal heights in a row.
- **Option card:** same shell. Contains an H3, an optional badge (e.g. "3 months", sm, navy-50 bg, navy-900 text, rounded-full), body text, "Suited to:" / "Best suited to:" line, a "What it includes" / "What we do" list, and an optional footnote above a top border.
- **Info card:** tone per §3. 20–24px padding, icon 20px left of the title, body sm/base.
- **"Details we confirm with you directly" card** (report: Training item 2):
  - Tone `info` (light blue), **not orange**
  - Title + intro text, then the list. **Each item gets its own icon** (named per item in CONTENT.md) in a 32×32 white tile with an info-700 icon, and item text sm ink-800, with 12px gaps.
  - **Natural height.** Never stretched to match a neighbouring form. Use `self-start` when it sits next to anything taller than another info card.

### 4.6 Form fields
- Label above the input: sm, weight 600, ink-900
- **Required vs optional** (report: Training item 3):
  - Required: label followed by a red `*` (danger-700, `aria-hidden`), and the input has `required` + `aria-required="true"`
  - Optional: label followed by `(optional)` in ink-500, normal weight
  - The form header shows a legend on the right: `* Required` (sm, ink-600)
- Input: 48px tall (textarea min 120px), white bg, 1px ink-300 border, radius 8, 12px x-padding, base text size (16px stops iOS zoom). Focus: 2px navy-600 ring. Error: danger-700 border + `aria-invalid`.
- Hint text below the label (xs/sm, ink-500), linked with `aria-describedby`
- Error text below the input (sm, danger-700, with an icon), `role="alert"`, linked with `aria-describedby`
- **Error summary:** on a failed submit, a danger card at the top of the form lists each error as a link to its field, and focus moves to it
- **File input:** a styled drop area (dashed ink-300 border, radius 12, 24px padding) with "Choose file" button + "or drag it here", accepted types and size limit shown, and the selected file name and size shown after choosing. It must still work as a native `<input type="file">` for keyboard and screen reader users.
- Checkbox: 20×20, label to the right, the whole label clickable
- Field grid: two columns from `sm` for short pairs (name + email, phone + select), full width for textareas, URLs and files

### 4.7 Form shell
- Section background ink-50. A white card centred at `max-w-3xl`, 24px padding mobile / 40px desktop, radius 12, border ink-200.
- Header: H2, description, `* Required` legend
- Body: fields (grouped into `<fieldset>`s where FORMS.md defines sections)
- Turnstile widget (managed mode, normal size) above the submit button
- **Submit button: full width** of the form card, lg size (48px), text on one line (report: Training item 3, Marketing item 2, Contact)
- Under the button: the "What happens next" line + the form footer note (CONTENT.md §5.4), sm ink-600

### 4.8 Section components
- **PageHero:** see §6.1 / §7.1
- **HowItWorks:** see §7.1
- **Promises:** see §7.1
- **FAQ:** native `<details>`/`<summary>` accordion in a `max-w-3xl` column, with a chevron that rotates on open. All answers stay in the HTML (good for SEO).
- **CTA band:** navy-900 background, white H2 and text, primary button inverted (white bg, navy text) + secondary button with a white outline

---

## 5. Illustrations (unDraw)

**Source:** undraw.co. The unDraw licence allows free commercial use with no attribution required. Read the licence before downloading, and don't redistribute the files as a standalone pack.

**Steps:**
1. On undraw.co, set the accent colour to **#158082** (teal-600) **before** downloading, so every illustration matches the brand.
2. Download the SVG, run it through SVGO (`npx svgo --multipass`), remove fixed `width`/`height`, keep the `viewBox`.
3. Each file should be under 40 KB. Save to `/public/illustrations/`.

| File | Search undraw.co for | Used on |
|---|---|---|
| `training.svg` | "online learning", "programming" or "studying" | Home composition, Training hero |
| `startup.svg` | "startup life", "launching" or "ideas" | Home composition, Startup hero |
| `marketing.svg` | "social growth", "marketing" or "social media" | Home composition, Marketing hero |
| `digitalization.svg` | "online shopping", "web shopping" or "shopping app" | Home composition, Digitalization hero |

Pick illustrations with no visible brand logos or text. Prefer ones where people are generic figures (unDraw's style already does this).

**Usage rules:**
- Decorative only: `alt=""` and `aria-hidden="true"`. The text next to them carries the meaning.
- Render with `next/image` (`unoptimized` for SVG) inside a wrapper that's `hidden lg:flex`. Use `loading="lazy"` so phones, where it's hidden, never download it.
- Max width 520px, max height 380px, `object-contain`, vertically centred in the hero.

**Home "four services" composition** (report: Home item 1, "an illustration representing the four services"): a 2×2 grid of white tiles (radius 12, ink-200 border, `card` shadow, 20px padding, 16px gap). Each tile holds one of the four illustrations (max height 120px) and the service's short name under it (sm, weight 600, ink-700). The whole composition is decorative (`aria-hidden`). The real links are in "What we do" just below.

---

## 6. Service page template (used by all four service pages)

```text
┌──────────────────────────────────────────────────────────────┐
│ 6.1 HERO (2 columns on desktop)                              │
│  Breadcrumb                         │                        │
│  H1                                 │     Illustration       │
│  Summary                            │     (hidden < lg)      │
│  [Primary CTA → #form] [Compare]    │                        │
├──────────────────────────────────────────────────────────────┤
│ 6.2 OPTIONS / PROCESS (service-specific)                     │
├──────────────────────────────────────────────────────────────┤
│ 6.3 BEFORE YOU ENQUIRE: info cards side by side, equal width │
│   [service notice card]   [Details we confirm with you…]     │
├──────────────────────────────────────────────────────────────┤
│ 6.4 FORM SECTION: centred, max-w-3xl, full-width submit      │
└──────────────────────────────────────────────────────────────┘
```

### 6.1 Hero
- Background: gradient navy-50 → white, ink-200 bottom border
- Grid: `lg:grid-cols-[1.15fr_1fr]`, 64px gap, items centred, min height 440px from `lg`, padding 56px mobile / 80px desktop
- Left: breadcrumb (sm, ink-500, `nav[aria-label="Breadcrumb"]` with `aria-current` on the last item), H1, lead text (max 60ch), button row (primary lg + secondary lg, 12px gap, wrap on small screens)
- Right: the service illustration (§5)

### 6.2 Options or process
Service-specific, per §7.3–§7.6.

### 6.3 Before you enquire
- `H2` is visually hidden ("Before you enquire" / "Before you apply") for screen readers. Cards are in a grid.
- Two cards: `md:grid-cols-2`, 24px gap, **equal width**, equal height (`items-stretch`), because both are info cards of similar length
- Four cards (Startup): `md:grid-cols-2` → 2×2

### 6.4 Form section
The form shell from §4.7, with anchor id `enquire` (or `apply` on Startup) and `scroll-margin-top: 96px` so the sticky header doesn't cover it.

---

## 7. Page layouts

### 7.1 Home
1. **Hero** (report: Home item 1): two columns as in §6.1, but with the 2×2 four-service composition on the right. Left: eyebrow (sm, weight 600, teal-700, uppercase, tracking-wide), H1, lead, buttons, small note (sm, ink-500). Balanced spacing: 64px column gap, both columns vertically centred.
2. **What we do:** H2 + intro, then service cards `md:grid-cols-2`, 24px gap
3. **How it works** (report: Home item 3):
   - Uses the **full 1280px container** (not a narrow one)
   - `lg:grid-cols-4`, steps **evenly distributed**, each centred: number circle (48px, navy-900 bg, white bold number), H3, text (max 28ch)
   - **Connecting line:** a 2px teal-200 line behind the circles, running from the centre of circle 1 to the centre of circle 4 (`absolute`, `top: 24px`, `left: 12.5%`, `right: 12.5%`, `aria-hidden`). Circles have a white ring (4px) so the line appears to join them.
   - Below `lg`: vertical list, circles on the left, with a vertical 2px teal-200 line connecting them
   - Section background ink-50
4. **What we will and will not promise** (report: Home item 4):
   - Full container width. H2 + intro left-aligned above.
   - The three cards in a **three-column grid** from `lg` (`lg:grid-cols-3`). At `md`, use 2 columns with the third card spanning both. Below `md`, stack them.
   - Cards: white, icon tile (CheckCircle / ShieldAlert / FileText), H3, text. Equal heights. Readable at every desktop width (min card width ~300px).
5. **Common questions:** FAQ accordion, max-w-3xl, centred
6. **CTA band**

### 7.2 Services overview
Header band (navy-50 gradient, H1 + lead, no illustration) → service cards (2×2) → How it works → CTA band.

### 7.3 Training & Placement
- Hero (§6.1) with `training.svg`
- **Options:** H2 + intro, two option cards `lg:grid-cols-2`, with the footnote in each card
- **Before you enquire:** [On placement support (neutral)] [Details we confirm (info, with 5 icons)], equal width
- **Form:** centred, full-width submit "Send training enquiry"

### 7.4 Startup Support
- Hero with `startup.svg`
- **Process:** H2 + intro, then a 5-step horizontal stepper on desktop (`lg:grid-cols-5`, the same circle + connecting line style as How it works) and a vertical list on mobile
- **Before you apply:** 2×2 grid: [Your idea stays yours (info)] [What we cannot promise (neutral)] / [How your application is handled (success)] [Details we confirm (info)]
- **Form** (report: Startup item 2): centred. "Have these ready" info box at the top. Then **four clearly labelled sections**, each a `<fieldset>` with a `<legend>` styled as H3 with a numbered badge (1–4): **Personal Information · Startup Details · Idea Description · Pitch & Presentation**. Add a 1px ink-200 divider and 32px space between sections. Then the "Before you submit" notice, consent, Turnstile, and a full-width submit.

### 7.5 Marketing Support
- Hero with `marketing.svg` (report: Marketing item 1: heading, description and CTA left, visual right)
- **Engagement options:** H2 + intro, then 5 option cards in `lg:grid-cols-3` (row 1: One-time, 3, 6 · row 2: 8, 12, centred using a 6-column grid with each card spanning 2 and the row-2 cards offset by 1), each with a badge and the footnote "Price shared with your written scope." Note line under the grid.
- **Before you enquire** (report: Marketing item 3): [How we quote] [Details we confirm] **side by side, equal width, consistent spacing**
- **Form:** centred section below, full-width submit "Request consultation" (report: Marketing item 2)

### 7.6 Business Digitalization
- Hero with `digitalization.svg` (report: Digitalization item 1)
- **Options:** H2 + intro, three option cards stacked full width. Inside each card is a two-column layout from `lg` (text left 1.4fr, "What we do" list right 1fr, with a left border divider).
- **Before you enquire** (report: Digitalization item 2, option B): [About marketplace approval (neutral)] [Details we confirm (info)] **side by side, equal width, consistent styling**. This replaces the old orange card that only filled the left side.
- **Form:** "Discuss your business" in **its own centred section below the cards**, with enough width and spacing (report: Digitalization item 2)

### 7.7 About
- Header band (H1 + lead)
- What we do: H2, two paragraphs (max 65ch), then the 4 service rows as a `md:grid-cols-2` list of linked mini-cards (icon tile + name + summary)
- How we work: H2, 2×2 grid of cards
- **Company details** (report: About item): H2 + intro, then [Registration] [Team] **side by side**, `md:grid-cols-2`, equal width and height, neutral tone
- CTA band

### 7.8 Contact
- Header band (H1 + lead)
- Grid `lg:grid-cols-[1fr_1.25fr]`, 48px gap: left = "How to reach us" + the info cards (stacked, natural height), right = form card
- **Submit "Send message": full width** of the form card (report: Contact item)
- Below `lg`: the form comes first, then the info cards

### 7.9 Legal pages (Privacy, Terms)
Header band, then a `max-w-3xl` prose column. The pending-review notice (info) sits at the top. Optionally add a sticky table of contents on the right from `xl`.

### 7.10 Thank-you
A centred card (max-w-xl): success icon (48px), H1, text, a reference box (ink-50 bg, monospace 2xl ref, Copy button), info card, then two buttons.

### 7.11 404 and error
A centred, max-w-xl text block with buttons, and for 404 a list of the 4 services.

---

## 8. Responsive rules

| Width | Behaviour |
|---|---|
| < 640 | Single column everywhere. Buttons full width in heroes and the CTA band. Illustrations hidden. |
| 640–1023 | Field pairs go side by side. Cards in 2 columns. Illustrations hidden. Mobile nav. |
| ≥ 1024 | Desktop header with dropdown. Two-column heroes with illustrations. How it works horizontal with connecting line. Promises in 3 columns. |
| ≥ 1280 | Container caps at 1280px, centred. |

No horizontal scrolling at any width ≥ 320px. Touch targets are at least 44×44px.

---

## 9. UI/UX report: implementation map

| # | Report item | Implementation | Where |
|---|---|---|---|
| H1 | Home hero: two-column layout | §7.1.1, §6.1 grid | Home |
| H2 | Home hero: illustration of the four services on the right | 2×2 composition, §5 | Home |
| H3 | Home hero: balanced spacing | 64px gap, both columns centred | Home |
| N1 | Dropdown: small consistent icons | 40px teal icon tiles, §4.2 | Header |
| N2 | Dropdown: descriptions 1–2 lines | One-line copy (CONTENT.md §2.4) + ellipsis | Header |
| W1 | How it works: wider container | Full 1280px container, §7.1.3 | Home, Services |
| W2 | How it works: steps evenly distributed | `lg:grid-cols-4`, centred steps | Home, Services |
| W3 | How it works: connecting line | 2px teal-200 line behind circles | Home, Services, Startup process |
| P1 | Promises: wider container | Full container, §7.1.4 | Home |
| P2 | Promises: 3- or 2-column grid | 3 columns ≥ lg, 2 at md | Home |
| P3 | Promises: readable at all desktop sizes | Min card width, equal heights | Home |
| T1 | Training hero illustration | `training.svg`, §7.3 | Training |
| T2 | Details card: orange → light blue | `info` tone, site-wide rule §3 | All service pages |
| T3 | Details card: icons per item | Per-item icons, §4.5 + CONTENT.md | All service pages |
| T4 | Details card: don't stretch to form height | Natural height, form moved below, §4.5, §6 | All service pages |
| T5 | Form: wider / full-width so text fits one line | Centred max-w-3xl form, full-width nowrap submit | All forms |
| T6 | Form: required vs optional distinction | `*` + "(optional)" + legend, §4.6 | All forms |
| S1 | Startup hero illustration | `startup.svg` | Startup |
| S2 | Startup form in 4 labelled sections | Fieldsets with numbered legends, §7.4 | Startup |
| M1 | Marketing two-column hero with visual | §7.5 | Marketing |
| M2 | Marketing submit button wider | Full-width submit | Marketing |
| M3 | Marketing info cards side by side, equal width | §7.5 | Marketing |
| M4 | Marketing "same changes as Digitalization" | Cards side by side, form centred below | Marketing |
| D1 | Digitalization two-column hero | §7.6 | Digitalization |
| D2 | Marketplace card: fix half-empty layout | Option B: side by side with Details card | Digitalization |
| D3 | Digitalization form in its own centred section | §7.6 | Digitalization |
| A1 | About: company details cards side by side | §7.7 | About |
| C1 | Contact: "Send message" full width | §7.8 | Contact |

### Decisions taken where the report was open or conflicting

1. **One layout for all four service pages.** The report suggests a card-beside-form layout for Training and Marketing, but a cards-row-then-centred-form layout for Digitalization, and then says Marketing should get "the same changes as Digitalization". We use the Digitalization pattern on **all four** service pages. It's consistent, it fixes the "small card next to a tall form" imbalance the report describes for Training, and it gives every form the width it needs to keep button text on one line. *If the owner prefers the side-by-side layout for Training, use `lg:grid-cols-[1fr_1.2fr]` with the Details card `self-start` and the form on the right. Nothing else changes.*
2. **Digitalization marketplace card:** the report gives two options. We chose **option B** (side by side with the Details card), because it uses the space best and matches Marketing.
3. **Orange removed site-wide**, not only on the Training page. Amber/warning is reserved and isn't used for content.
4. **Illustrations are hidden below 1024px.** The report covers desktop only. On phones they would push the heading and buttons below the fold and add download weight.
5. **Every form gets a full-width submit button**, not only the three the report names, for consistency.
