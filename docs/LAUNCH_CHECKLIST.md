# LAUNCH_CHECKLIST.md

The site stays in **preview mode** (banner shown, hidden from search engines) until every **launch blocker** below is ticked. Part A is for the business owner and Part B is for the developer.

When the owner confirms something:
1. Add the confirmed wording to CONTENT.md, or the value to `src/config/site.ts`
2. Remove that item from the matching "Details we confirm with you directly" list
3. Never publish a confirmed price or term without the owner's written approval

---

## Part A: Owner decisions

### A1. Identity and contact (launch blockers)
- [ ] Registered business name, and type (proprietorship / LLP / Pvt Ltd)
- [ ] Registration number to publish (Udyam / CIN / GSTIN, whichever applies)
- [ ] Jurisdiction (e.g. Karnataka, India)
- [ ] Domain name
- [ ] Public contact email
- [ ] Public phone number (and WhatsApp, if used)
- [ ] Office address, if you want one shown
- [ ] Business hours
- [ ] Team inbox that receives form emails
- [ ] Social profile links (only real, active profiles)

### A2. Legal (launch blockers)
- [ ] How long enquiries and applications are kept (retention period)
- [ ] Privacy contact email
- [ ] Privacy policy and Terms reviewed by a legal adviser, with the "last updated" date set. India's Digital Personal Data Protection Act, 2023 and its rules should be checked by the adviser.
- [ ] Decide whether an NDA is offered to startup applicants before they submit

### A3. Training & Placement (recommended before launch)
- [ ] Course and technology list
- [ ] Syllabus and delivery mode (online / in person / hybrid)
- [ ] Programme duration and schedule
- [ ] Fees, instalments and refund terms (can stay "confirmed with you directly")
- [ ] Eligibility requirements
- [ ] Exactly what placement support includes and excludes

### A4. Startup Support
- [ ] Who can apply (eligibility)
- [ ] How applications are evaluated
- [ ] What selected applicants actually receive
- [ ] Whether any written agreement applies, and its terms. Any equity or revenue-share arrangement needs legal drafting before it's mentioned anywhere.
- [ ] How long reviews take

### A5. Marketing Support
- [ ] Confirm the five options (one-time, 3, 6, 8, 12 months), or change them
- [ ] Is the one-time option a fixed project or a period of service?
- [ ] Deliverables and exclusions for each option
- [ ] Pricing approach (can stay "price shared with your written scope")
- [ ] Renewal and cancellation terms

### A6. Digitalization
- [ ] Which marketplaces and quick-commerce platforms you support
- [ ] What onboarding includes
- [ ] Website build scope and typical timeline
- [ ] Whether ongoing maintenance is offered, and on what terms

### A7. Optional (only with real, consented material)
- [ ] Testimonials, with written permission from each person quoted
- [ ] Client logos, with permission for each logo
- [ ] Team members and credentials

---

## Part B: Developer QA before going live

### Content
- [ ] All text matches CONTENT.md, with no invented facts, prices, guarantees or partner claims
- [ ] Contact and legal placeholders show the "pending" text, or the confirmed values. Never fake values.
- [ ] Every link works (run a link checker), and the 404 page works

### Forms (on the deployed site)
- [ ] All 5 forms send the team email with the correct subject, reply-to and fields
- [ ] Startup form attaches the presentation and opens correctly
- [ ] Visitor confirmation emails arrive (if turned on) and don't land in spam
- [ ] Error states work: invalid fields, failed Turnstile, and a simulated email failure in a preview deployment
- [ ] Reference number shown on the Thank-you page matches the email

### Design (UI/UX report)
- [ ] Every row in DESIGN.md §9 checked at 1280px and 1536px widths
- [ ] Mobile check at 360px: no horizontal scroll, illustrations hidden, menus work

### Quality
- [ ] Lighthouse mobile ≥ 95 in all categories on Home, Startup Support and Contact
- [ ] Axe: zero violations on every page
- [ ] Keyboard-only run through every page and form
- [ ] Security headers present (check with securityheaders.com)
- [ ] Canonical URLs, OG image and sitemap use the live domain. A share preview on WhatsApp/LinkedIn looks right.

### Switch-over
- [ ] `NEXT_PUBLIC_SITE_PREVIEW=false` → banner gone, robots allows indexing
- [ ] `SEND_CONFIRMATION_EMAIL=true`
- [ ] Search Console verified and sitemap submitted
- [ ] Uptime monitor running
