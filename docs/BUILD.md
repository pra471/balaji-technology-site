# BUILD.md: Master Build Plan

Read [AGENTS.md](AGENTS.md) first. This file tells you **what** to build and **in what order**. The other docs give the details.

---

## 1. Goal

A fast, accessible, trustworthy public website for Balaji Technologies that:
1. Explains the four services clearly
2. Turns visitors into **well-formed enquiries** the team can act on
3. Is honest: no invented facts, no guarantees, no hidden pricing claims
4. Scores 95+ on Lighthouse (Performance, Accessibility, Best Practices, SEO) on mobile

## 2. Scope

### In scope
- 11 public pages: Home, Services, 4 service pages, About, Contact, Privacy, Terms, Thank-you, plus a 404 page
- 5 forms: Training enquiry, Startup application (with file upload), Marketing enquiry, Digitalization enquiry, General contact
- Email delivery of every submission to the team inbox, with a reference number
- Optional confirmation email to the visitor (switched on once the sending domain is verified)
- Spam protection (Turnstile + honeypot + minimum fill time)
- All layout changes from the UI/UX report (DESIGN.md §9)
- SEO basics: metadata, Open Graph image, sitemap, robots, canonical URLs
- A preview mode that shows a banner and blocks search indexing until launch

### Out of scope (do not build)
- Database, admin dashboard, staff login, CRM
- Prices, packages with prices, payments, cart, checkout
- User accounts, sign-up, login
- Blog, testimonials, team page, client logos (no content exists for these)
- Analytics or tracking scripts
- Chatbots or live chat widgets

## 3. Tech stack (fixed)

| Layer | Choice | Notes |
|---|---|---|
| Runtime | Node.js 22 LTS or 24 LTS | |
| Framework | Next.js 15 (latest 15.x), App Router | Static pages, plus two API route handlers |
| UI | React 19 | |
| Language | TypeScript, `strict: true` | |
| Styling | Tailwind CSS v4 (CSS-first `@theme` tokens) | Tokens in DESIGN.md §2 |
| Icons | `lucide-react` | Tree-shaken imports only |
| Forms | `react-hook-form` + `zod` + `@hookform/resolvers` | One schema per form, shared by client and server |
| Email | `resend` (official Node SDK) | `EMAIL_TRANSPORT=console` for local dev and tests |
| Spam check | Cloudflare Turnstile via `@marsidev/react-turnstile` + server-side verify | |
| Illustrations | unDraw SVGs, recoloured, optimised with SVGO | DESIGN.md §5 |
| Unit tests | Vitest + Testing Library | |
| End-to-end tests | Playwright + `@axe-core/playwright` | |
| Lint and format | ESLint (next config) + Prettier | |
| Hosting | Vercel (Pro plan for commercial use) or Netlify / Cloudflare Pages | DEPLOY.md |

Fonts: use the system font stack (no web font download). It renders instantly and avoids a font CDN.

## 4. Folder structure

```text
/
├─ AGENTS.md
├─ docs/                         ← this spec pack
├─ public/
│  ├─ images/logo.png, logo-mark.png
│  ├─ illustrations/             ← optimised unDraw SVGs (DESIGN.md §5)
│  └─ favicon.ico
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx              ← html shell, metadataBase, skip link, header, footer
│  │  ├─ page.tsx                ← Home
│  │  ├─ services/page.tsx
│  │  ├─ services/training-placement/page.tsx
│  │  ├─ services/startup-support/page.tsx
│  │  ├─ services/marketing/page.tsx
│  │  ├─ services/digitalization/page.tsx
│  │  ├─ about/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ privacy/page.tsx
│  │  ├─ terms/page.tsx
│  │  ├─ thank-you/page.tsx
│  │  ├─ not-found.tsx
│  │  ├─ error.tsx
│  │  ├─ opengraph-image.tsx     ← generated 1200×630 share image
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  └─ api/
│  │     ├─ enquiry/route.ts             ← training, marketing, digitalization, contact (JSON)
│  │     └─ startup-application/route.ts ← multipart, with presentation file
│  ├─ components/
│  │  ├─ layout/   site-header, services-menu, mobile-nav, site-footer, preview-banner, skip-link
│  │  ├─ ui/       button, card, info-card, field (text, email, tel, url, select, textarea, file, checkbox), fieldset, icon
│  │  ├─ sections/ page-hero, how-it-works, promises, faq, cta-band, details-we-confirm
│  │  ├─ services/ service-card, option-card, process-steps
│  │  └─ forms/    form-shell, turnstile-field, honeypot-field, training-form, startup-form, marketing-form, digitalization-form, contact-form
│  ├─ content/     ← typed copy from CONTENT.md: home.ts, services.ts, about.ts, contact.ts, legal.ts, emails.ts
│  ├─ config/
│  │  ├─ site.ts   ← name, URL, contact placeholders, legal placeholders, preview flag
│  │  └─ navigation.ts
│  └─ lib/
│     ├─ env.ts            ← validated env vars (zod), server-only
│     ├─ validation/       ← one schema file per form + shared field rules
│     ├─ email/            ← send.ts (Resend or console transport), templates.ts, escape.ts
│     ├─ spam/             ← turnstile.ts, honeypot + timing checks
│     ├─ reference.ts      ← reference number generator
│     └─ file-check.ts     ← presentation size, extension and magic-byte checks
├─ tests/
│  ├─ unit/
│  └─ e2e/
├─ .env.example
├─ next.config.ts           ← security headers (QUALITY.md §4)
└─ package.json
```

## 5. Build phases

Finish each phase, run its **Done when** checks, then move on.

### Phase 0: Project setup
- Create the Next.js app with TypeScript, ESLint, Tailwind v4, App Router and a `src/` directory.
- Add Prettier, Vitest and Playwright. Add `npm` scripts: `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:e2e`.
- Create `src/lib/env.ts` that validates env vars with Zod (DEPLOY.md §4), and `.env.example`.
- Create `src/config/site.ts` exactly as in CONTENT.md §1.

**Done when:** `npm run build`, `npm run lint` and `npm run typecheck` all pass on an empty home page.

### Phase 1: Design system and layout shell
- Add the tokens from DESIGN.md §2 to `globals.css`.
- Build UI primitives: Button, Card, InfoCard (tones `info`, `neutral`, `success`, `danger`), field components, Fieldset.
- Build the layout: skip link, preview banner, sticky header with the Services dropdown (icons + short descriptions), mobile navigation, footer.

**Done when:** the header dropdown works with mouse, keyboard (Enter/Space opens, Esc closes, focus returns to the button) and touch. Axe reports zero violations on the shell.

### Phase 2: Content layer
- Turn CONTENT.md into typed files in `src/content/`, keeping the text word for word.
- Add the illustration SVGs to `public/illustrations/` (DESIGN.md §5).

**Done when:** every page's text exists in `src/content/` and the type-check passes.

### Phase 3: Pages
Build in this order, following DESIGN.md §6–§8:
1. Home
2. Service page template, then Training, Startup, Marketing, Digitalization
3. Services overview
4. About, Contact
5. Privacy, Terms, Thank-you, 404, error

**Done when:** every page matches its DESIGN.md layout at 360px, 1024px and 1440px widths, and every UI/UX report item in DESIGN.md §9 is visibly done.

### Phase 4: Forms and email
- Build the schemas, form components, API routes, spam checks, reference numbers and email templates from FORMS.md.
- Use `EMAIL_TRANSPORT=console` locally so emails are printed to the terminal.

**Done when:** each of the 5 forms:
- shows field errors on bad input, both client- and server-side
- rejects a filled honeypot, a missing or invalid Turnstile token, and a submission faster than 3 seconds
- sends the team email (visible in the console transport) and redirects to the Thank-you page with the right message and reference number
- shows the error state, not the Thank-you page, when the email send fails

### Phase 5: SEO, accessibility, performance, security
- Metadata per page, canonical URLs from `NEXT_PUBLIC_SITE_URL`, Open Graph image, sitemap, robots (QUALITY.md §2).
- Security headers and CSP (QUALITY.md §4).
- Fix everything the checks in QUALITY.md §1 and §3 find.

**Done when:** Lighthouse mobile scores ≥ 95 in all four categories on Home, one service page and Contact. Axe finds zero violations on every page.

### Phase 6: Tests and deploy
- Write the tests listed in QUALITY.md §5.
- Deploy a preview following DEPLOY.md with `NEXT_PUBLIC_SITE_PREVIEW=true`.
- Send a real test submission through every form on the deployed preview.

**Done when:** all tests pass in CI, and the 5 real test emails arrive in the team inbox with correct content and attachments.

### Phase 7: Launch
- The owner completes [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md).
- Set `NEXT_PUBLIC_SITE_PREVIEW=false`, connect the custom domain, and turn on confirmation emails.

## 6. Definition of done (whole project)

- [ ] All 11 pages + 404 built from CONTENT.md, with no invented content
- [ ] All 5 forms deliver email with reference numbers. No false success states.
- [ ] Every item in the UI/UX report is implemented (DESIGN.md §9)
- [ ] Lighthouse mobile ≥ 95 in all categories, and no axe violations
- [ ] Works at 360px–1536px wide, in Chrome, Safari, Firefox and Edge (latest two versions)
- [ ] Security headers in place and secrets only on the server
- [ ] Canonical URLs and share previews point to the live domain
- [ ] Unit and E2E tests pass in CI
- [ ] LAUNCH_CHECKLIST.md completed by the owner

## 7. Starting from the existing repo

The current site lives at `github.com/Ganesh02004/Portfolio`. You can either rebuild from scratch with this pack, or adapt the existing repo:

**Keep and adapt:** the page structure, `src/config/services.ts` content (now replaced by CONTENT.md), colour tokens in `globals.css`, field and callout components (restyle per DESIGN.md), form components (regroup per FORMS.md), reference code generator, Playwright and Vitest setup, logo images.

**Remove:** `db/`, `scripts/migrate.ts`, `scripts/seed*.ts`, `scripts/create-staff.ts`, `src/app/admin/`, `src/app/api/admin/`, `src/lib/auth/`, `src/lib/db/`, `src/lib/storage/`, `src/components/admin/`, Postgres services in `docker-compose*.yml`, `nodemailer` (replaced by `resend`), and the admin and database tests.

**Fix:** the canonical URL and Open Graph image currently point to `portfolio-jet-theta.vercel.app`, and the home page title repeats the brand name twice. QUALITY.md §2 covers both.
