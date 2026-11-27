# AGENTS.md: Rules for AI tools building this site

Copy this file to the project root. If your tool reads a different file name, copy it to `CLAUDE.md`, `.cursorrules` or `.github/copilot-instructions.md` as well. These rules override any default behaviour of the tool.

## 1. What this site is

- A public marketing website for **Balaji Technologies** with four services: IT Training & Placement Support, Startup Support, Marketing Support, and Business Digitalization & E-commerce.
- **Enquiry-only.** Every call to action leads to an enquiry or application form. Nothing is sold on the site.
- Every form submission is **emailed to the team**. There is no database, no admin area, and no user accounts.

## 2. Hard rules (never break these)

1. **Never invent business facts.** That means no prices, fees, discounts, durations, course names, syllabus, batch dates, team members, client names, logos, testimonials, ratings, statistics ("500+ students placed"), awards, certifications, partner names or office addresses. If it isn't in `docs/CONTENT.md`, it doesn't go on the site.
2. **Never add guarantees.** The site must never promise a job, an interview, a salary, funding, selection, sales, reach, rankings or marketplace approval. Keep every "we don't promise" statement from CONTENT.md.
3. **Never claim a partnership** with any marketplace or platform (Amazon, Flipkart, Blinkit, Zepto and so on), and never show their logos.
4. **No payments, carts, checkouts, logins, sign-ups or pricing tables.** A price only appears if the owner confirms one in writing and it is added to CONTENT.md, which isn't the case today.
5. **Copy text from CONTENT.md exactly.** You may fix an obvious typo, but you may not rewrite, shorten, "improve" or add marketing copy. If a layout needs text that CONTENT.md doesn't have, stop and ask.
6. **Placeholders stay placeholders.** Contact details and legal identity live in `src/config/site.ts` as `null`. The UI must show the "pending" notices defined in CONTENT.md while they're `null`, and must never render a fake phone number, email or address.
7. **No tracking.** No Google Analytics, Meta Pixel, Hotjar or any other analytics or advertising script. The only third-party script allowed is Cloudflare Turnstile on pages with forms.
8. **Never show a false success.** A form shows the success screen only after the team notification email has been accepted by the email provider. Otherwise it shows the error state from FORMS.md.
9. **Secrets stay on the server.** Only variables prefixed `NEXT_PUBLIC_` may reach the browser. Never commit `.env` files.

## 3. Engineering rules

- Stack and versions are fixed in BUILD.md §3. Don't add a library that isn't listed without asking.
- TypeScript `strict: true`. No `any` without a comment explaining why.
- One shared Zod schema per form, used on both the client and the server. The server always re-validates.
- All page text lives in typed content files under `src/content/` (generated from CONTENT.md), not scattered through components.
- Use semantic HTML first (`<header>`, `<nav>`, `<main>`, `<section>`, `<fieldset>`, `<legend>`, `<label>`). Use ARIA only when HTML can't express it.
- Every interactive element must work with a keyboard and show a visible focus ring.
- Mobile-first CSS. Test at 360px, 768px, 1024px, 1280px and 1536px widths.
- Escape all user input before putting it into email HTML.
- Keep components small and reusable. The service pages share one template (DESIGN.md §6).

## 4. Writing style for any text you're allowed to generate

These cover error messages, alt text and aria-labels only:
- Indian English spelling: "enquiry", "enquire", "organisation", "colour". The brand's service name "Digitalization" and the verb "digitalize" stay as they are.
- Plain, short, polite sentences. No exclamation marks, no hype words ("revolutionary", "world-class", "best-in-class").

## 5. When to stop and ask

Stop and ask the person you're working for if:
- CONTENT.md and DESIGN.md disagree with each other
- A layout needs content that doesn't exist
- A requirement can't be met with the fixed stack
- A test in QUALITY.md fails and the fix would change behaviour described in these docs
