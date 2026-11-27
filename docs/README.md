# Balaji Technologies Website: Build Spec Pack

This folder is a complete specification for building the public **Balaji Technologies** website. It's written so that a developer, or an AI coding tool (Claude Code, Cursor, Copilot, v0, Lovable, Bolt and similar), can build a production-ready, publicly usable site from it without guessing.

The site is **enquiry-only**. Visitors read about four services and send an enquiry or application through a form. There's no checkout, no pricing, no accounts, no login and no database. Each form submission is emailed to the team.

## Files in this pack

| File | What it covers | Read it when |
|---|---|---|
| [AGENTS.md](AGENTS.md) | Rules every AI tool must follow (never invent prices, keep it enquiry-only, and so on). Copy it to the repo root, plus `CLAUDE.md` / `.cursorrules` if your tool uses those names. | Before writing any code |
| [BUILD.md](BUILD.md) | The master plan: scope, tech stack, folder structure, build phases, acceptance criteria, definition of done | First, then follow it phase by phase |
| [CONTENT.md](CONTENT.md) | Every word on every page, plus the site config with placeholders | While building pages |
| [DESIGN.md](DESIGN.md) | Design system, components, page-by-page layouts, and how each item in the UI/UX report is implemented | While building layouts and components |
| [FORMS.md](FORMS.md) | All five forms: fields, validation, spam protection, email delivery, reference numbers, email templates | While building forms and API routes |
| [QUALITY.md](QUALITY.md) | Accessibility, SEO, performance, security headers, testing | During the build and before launch |
| [DEPLOY.md](DEPLOY.md) | Hosting, email service, spam check, domain, environment variables | When deploying |
| [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md) | Business decisions the owner must make, plus the final QA list | Before making the site public |

## How to use this pack with an AI coding tool

1. Create an empty project folder, or open the existing repository (see "Starting from the existing repo" in BUILD.md).
2. Put all these `.md` files in a `docs/` folder, and copy `AGENTS.md` to the project root.
3. Give your AI tool this prompt:

```text
Read docs/AGENTS.md, then docs/BUILD.md. Build the website by following BUILD.md
phase by phase. Use docs/CONTENT.md for all text (copy it exactly, never invent
content), docs/DESIGN.md for layout and styling, docs/FORMS.md for forms and
email, and docs/QUALITY.md for accessibility, SEO and testing. After each phase,
run the checks listed in that phase's "Done when" section and fix anything that
fails before moving on. If something in the docs is unclear or contradictory,
stop and ask me instead of guessing.
```

4. When the build is done, work through [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md) before sharing the site publicly.

## Decisions already made

| Decision | Choice |
|---|---|
| Business model on the site | Enquiry and application forms only. No prices, packages, payments or accounts. |
| Form handling | Each submission is emailed to the team inbox (via Resend). No database, no admin dashboard. |
| Confirmation to visitor | Reference number shown on screen. Confirmation email sent once a sending domain is verified. |
| Spam protection | Cloudflare Turnstile + hidden honeypot field + minimum fill time |
| Unconfirmed details (phone, email, address, company registration) | Placeholders in one config file. The site shows "details pending" notices until they're filled. |
| Illustrations | unDraw (free for commercial use, no attribution required), recoloured to the brand teal |
| Source of the layout changes | The "Desktop Website UI/UX Improvement Report", with every item mapped in DESIGN.md §9 |
| Language | Indian English spelling (enquiry, enquire, organisation, colour). The brand's service name "Digitalization" and the verb "digitalize" stay as the brand uses them. |
| Service page layout | All four service pages share one layout: info cards side by side, then the form in its own centred section (see DESIGN.md §9, decision 1) |
