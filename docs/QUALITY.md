# QUALITY.md: Accessibility, SEO, Performance, Security and Testing

---

## 1. Accessibility (target: WCAG 2.2 level AA)

### Must-haves
- [ ] One `<h1>` per page, and heading levels never skip (h1 → h2 → h3)
- [ ] Landmarks: `<header>`, `<nav aria-label="Main">`, `<main id="main">`, `<footer>`, plus `nav[aria-label="Breadcrumb"]` on service pages
- [ ] Skip link is the first focusable element and becomes visible on focus
- [ ] Colour contrast: normal text ≥ 4.5:1, large text and UI parts ≥ 3:1. Use teal-700, not teal-600, for text on white.
- [ ] Meaning never shown by colour alone (info cards have icons and titles, errors have icons and text)
- [ ] Visible focus ring on every interactive element (2px navy-600, 2px offset), never removed
- [ ] Touch targets ≥ 44×44px (WCAG 2.5.8 needs at least 24×24, but we aim for 44)
- [ ] Focus is never hidden behind the sticky header (`scroll-padding-top: 96px` on `html`)
- [ ] Services dropdown and mobile menu follow the disclosure pattern (DESIGN.md §4.2–4.3)
- [ ] FAQ uses native `<details>`/`<summary>`
- [ ] Decorative illustrations and icons have `aria-hidden="true"` / `alt=""`
- [ ] Respect `prefers-reduced-motion`: no transitions longer than 150ms, no motion for those users

### Forms
- [ ] Every input has a visible `<label for>`. Placeholders never replace labels.
- [ ] Required: `required` + `aria-required="true"` + visible `*`. Optional: visible "(optional)".
- [ ] Hints and errors linked with `aria-describedby`. Invalid fields get `aria-invalid="true"`.
- [ ] Error summary at the top of the form after a failed submit, with links to each field. Focus moves to it.
- [ ] Startup form sections use `<fieldset>` + `<legend>`
- [ ] Correct `type`, `inputmode` and `autocomplete` on every field (FORMS.md §3)
- [ ] The file input works with keyboard and screen readers (native input under the styling)
- [ ] The Turnstile widget sits in the normal tab order, and the form explains what to do if it fails

### How to check
- `@axe-core/playwright` on every page in E2E tests. **Zero violations** is required.
- Manual keyboard-only pass: Tab through every page and complete every form without a mouse
- Screen reader spot check (NVDA + Firefox, or VoiceOver + Safari) on Home, one service page and the Startup form
- Zoom to 200% and 400% (reflow at 320px wide) with no loss of content

---

## 2. SEO

- [ ] `metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL)` in the root layout
- [ ] **Canonical URLs** on every page via `alternates.canonical`, resolved against `metadataBase`.
  > Fixes the current bug where canonical and Open Graph URLs point to `portfolio-jet-theta.vercel.app` instead of the real site.
- [ ] Title template `%s | Balaji Technologies`. Home uses an absolute title (CONTENT.md §17).
  > Fixes the current home title, which repeats the brand name twice.
- [ ] A unique meta description per page (CONTENT.md §17)
- [ ] **Open Graph image:** `app/opengraph-image.tsx` generates a 1200×630 PNG with a navy-900 background, the white logo mark, "Balaji Technologies", and the tagline. Don't use the wide 1670×524 logo, which gets cropped on WhatsApp and LinkedIn.
- [ ] `og:type=website`, `og:site_name`, `og:locale=en_IN`, `twitter:card=summary_large_image`
- [ ] `app/sitemap.ts` lists the 10 indexable pages (not thank-you or 404) with `lastModified`
- [ ] `app/robots.ts`:
  - While `NEXT_PUBLIC_SITE_PREVIEW=true`: `Disallow: /` for all, **plus** `<meta name="robots" content="noindex, nofollow">` on every page. A preview with placeholder terms shouldn't be indexed.
  - After launch: allow all, `Sitemap: {SITE_URL}/sitemap.xml`
- [ ] Thank-you and 404 pages are always `noindex`
- [ ] JSON-LD `Organization` on Home with `name`, `url`, `logo`. Add `email` / `telephone` / `address` **only** once they're confirmed in `site.ts`. No `aggregateRating` and no reviews.
- [ ] Descriptive link text (no "click here"), `lang="en-IN"` on `<html>`
- [ ] `theme-color` = #1e2a5a, plus favicon, `apple-touch-icon` (180×180) and `icon.png` (512×512) made from the logo mark
- [ ] After launch: add the site to Google Search Console and submit the sitemap. Optionally create a Google Business Profile once there's a confirmed address.

---

## 3. Performance

### Budgets (mobile, Lighthouse, throttled)
| Metric | Target |
|---|---|
| Lighthouse Performance / Accessibility / Best Practices / SEO | ≥ 95 each |
| Largest Contentful Paint | < 2.0 s |
| Cumulative Layout Shift | < 0.05 |
| Interaction to Next Paint | < 200 ms |
| First-load JS per page (gzip) | < 130 KB (form pages < 170 KB) |
| Each illustration SVG | < 40 KB |

### Rules
- Static rendering for every page (no `force-dynamic`). Only the two API routes run on the server.
- System font stack, so there are no web font downloads
- Load Turnstile **only on pages with a form**, after the form scrolls near the viewport (Intersection Observer) or on first focus of a field. No script on Home, About or the legal pages.
- Form components are client components. Keep the rest of each page as server components.
- Illustrations: `next/image`, `unoptimized` for SVG, `loading="lazy"`, inside `hidden lg:flex` (DESIGN.md §5)
- Set `width`/`height` (or aspect-ratio) on every image so nothing shifts
- Import lucide icons individually (`import { Rocket } from 'lucide-react'`)
- No carousels, videos or animation libraries

---

## 4. Security

### Headers (`next.config.ts` → `headers()` for `/:path*`)
```ts
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://challenges.cloudflare.com",
  "frame-src https://challenges.cloudflare.com",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join('; ');

headers: [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
]
```
- `poweredByHeader: false`, `reactStrictMode: true`
- Add `preload` to HSTS only after the custom domain is live and every subdomain serves HTTPS
- `'unsafe-inline'` in `script-src` is needed for Next.js inline bootstrap scripts on static pages. If you need a strict CSP, switch to nonce-based CSP in `middleware.ts`, but note that this makes pages dynamically rendered.

### Application
- [ ] All secrets read only in server code through `src/lib/env.ts` (validated, `import 'server-only'`)
- [ ] Server re-validates every field with the same Zod schema, plus all file checks
- [ ] Honeypot, fill-time and Turnstile checks on both routes (FORMS.md §4)
- [ ] Email HTML escaping and header sanitising (FORMS.md §8.4)
- [ ] No personal data in logs
- [ ] `npm audit --omit=dev` shows no high or critical issues. Turn on Dependabot or Renovate.
- [ ] `.env*` in `.gitignore`. Only `.env.example` is committed.

---

## 5. Testing

### Unit (Vitest)
- Every form schema: valid input passes. Each rule fails with the exact message from FORMS.md.
- Phone normalisation, URL rule, consent rule
- Reference generator: format, allowed alphabet, IST month, regex accepts and rejects correctly
- File check: size limit, extension, magic bytes (PDF/PPTX/PPT pass, a renamed `.exe` fails), file name cleaning
- Email templates: subject format, every field present, HTML escaping (`<script>` comes out escaped), CR/LF removed from subjects
- Thank-you page: shows the ref only when it matches the regex. Right copy for each `type`.

### Integration (Vitest, route handlers called directly)
With `EMAIL_TRANSPORT=console` and Turnstile test keys:
- Valid submission of each form → 200 + reference. The team email was "sent" with the correct subject and reply-to.
- Honeypot filled → 400 `rejected`. Too fast → 400 `rejected`.
- Turnstile failure key → 403
- Invalid fields → 400 with `fieldErrors`
- Oversized or wrong-type file → 400 / 413
- `EMAIL_TRANSPORT=fail` → 502, and no success

### End-to-end (Playwright: Chromium, WebKit, Firefox; viewports 360×800 and 1440×900)
- Every page loads, has one H1, and passes axe with zero violations
- Header dropdown: opens by click and by keyboard, closes with Esc, and links work. Mobile menu works.
- Each form: submit empty → errors + summary shown; fill valid → lands on Thank-you with the matching heading and a valid reference
- Startup form: file upload with a small sample PDF. A 5 MB file shows the size error without a server call.
- Layout checks at 1440px for the report items: hero has two columns with a visible illustration; How it works shows 4 columns and the connecting line; Promises shows 3 columns; service page info cards sit side by side; submit buttons are full width with text on one line (check that `scrollWidth <= clientWidth` on the button)
- No horizontal scroll at 360px on any page

### CI (GitHub Actions on every push and pull request)
`npm ci` → `lint` → `typecheck` → `test` → `build` → `test:e2e` (against `next start`) → Lighthouse CI on `/`, `/services/startup-support` and `/contact`, failing below the §3 budgets.
