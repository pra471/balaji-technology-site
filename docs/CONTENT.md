# CONTENT.md: All Site Text

This is the **single source of truth** for every word on the site. Copy it exactly (AGENTS.md rule 5).

Where this text differs from the current preview site, the change is deliberate:
- "inquiry" is now **"enquiry"** everywhere (Indian English).
- Privacy and data wording now matches the **email-based** form handling. There's no database or private file storage any more.
- Each service has a **"What happens next"** line and, for startups, a **"Have these ready"** list, so visitors know what to expect before submitting.
- Service dropdown descriptions are shortened to one line (UI/UX report, Header item).

Formatting used below:
- `H1`, `H2`, `H3` = heading levels
- **Button:** = button or link text → destination
- `{config.x}` = value from `src/config/site.ts`

---

## 1. Site config (`src/config/site.ts`)

Values set to `null` are **placeholders**. The UI must handle `null` as described in each section, and must never invent a value.

```ts
export const siteConfig = {
  name: 'Balaji Technologies',
  shortName: 'BT',
  tagline: 'Training, startup, marketing and digitalization support for growing businesses',
  description:
    'We help people build IT careers and help businesses start, market and digitalize. Tell us what you need and our team will review your request.',

  // From NEXT_PUBLIC_SITE_URL. Never hard-code a domain.
  url: process.env.NEXT_PUBLIC_SITE_URL,

  // true until LAUNCH_CHECKLIST.md is complete. Shows the preview banner and sets noindex.
  isPreview: process.env.NEXT_PUBLIC_SITE_PREVIEW !== 'false',

  contact: {
    email: null,   // e.g. 'hello@yourdomain.in', to be confirmed by owner
    phone: null,   // e.g. '+91 XXXXX XXXXX', to be confirmed by owner
    whatsapp: null,// optional, to be confirmed by owner
    address: null, // optional, to be confirmed by owner
    hours: null,   // e.g. 'Mon–Sat, 10:00–18:00 IST', to be confirmed by owner
  },

  social: [],      // [{ label: 'LinkedIn', href: 'https://…' }], add only real URLs

  legal: {
    entityName: null,          // registered business name
    registrationNumber: null,  // e.g. Udyam / CIN / GSTIN, whichever applies
    jurisdiction: null,        // e.g. 'Karnataka, India'
    dataRetentionPeriod: null, // e.g. '12 months'
    privacyContactEmail: null,
    lastUpdated: null,         // date the legal pages were last reviewed
  },
} as const;
```

---

## 2. Global elements (every page)

### 2.1 Skip link
`Skip to main content` → `#main`

### 2.2 Preview banner (only while `isPreview` is true)
> Preview version. Service details, pricing and legal terms are still being confirmed and are not an offer.

### 2.3 Header
- Logo: `Balaji Technologies` (logo mark + wordmark) → `/`
- Nav: **Services** (opens dropdown) · **About** → `/about` · **Contact** → `/contact`
- Header button: **Get started** → `/contact`

### 2.4 Services dropdown (one-line descriptions, each with an icon, see DESIGN.md §4.2)

| Icon | Label | Description | Link |
|---|---|---|---|
| GraduationCap | Training & Placement | Tech training, interview prep and placement guidance | `/services/training-placement` |
| Rocket | Startup Support | Submit your idea for review by our team | `/services/startup-support` |
| Megaphone | Marketing Support | One-time or ongoing promotion for your business | `/services/marketing` |
| Store | Digitalization | Get listed online or get your own website | `/services/digitalization` |

Last item in the dropdown: **Compare all services →** `/services`

### 2.5 Footer
- Logo + tagline: `Training, startup, marketing and digitalization support for growing businesses.`
- Contact block:
  - If any `contact` value is set, show those values with labels (Email, Phone, WhatsApp, Office, Hours). Email links with `mailto:`, phone with `tel:`, WhatsApp with `https://wa.me/<digits>`.
  - If all are `null`, show: `Contact details are published once the organisation confirms them. Use the contact form to reach us in the meantime.` ("contact form" links to `/contact`)
- Column **Services**: Training & Placement · Startup Support · Marketing Support · Digitalization
- Column **Organisation**: About us · Contact
- Column **Legal**: Privacy policy · Terms of service
- Bottom line: `© {current year} {legal.entityName ?? name}. All rights reserved.`
- Bottom note: `We do not guarantee employment, funding, sales or marketplace approval.`

---

## 3. Home (`/`)

### 3.1 Hero
- Eyebrow: `Four services, one team`
- `H1` Practical support for careers, ideas and growing businesses
- Text: `We help people build IT careers and help businesses start, market and digitalize. Tell us what you need and our team will review your request.`
- **Button (primary):** Explore our services → `/services`
- **Button (secondary):** Talk to our team → `/contact`
- Small note: `No account needed. Every enquiry is read by a member of our team.`
- Illustration: four-service composition (DESIGN.md §5), decorative.

### 3.2 What we do
- `H2` What we do
- Intro: `Pick the service that matches what you need. Each page explains what is included, what we still need to confirm with you, and how to get in touch.`
- Four service cards (icon, title, summary, 4 highlights, link):

**IT Training & Placement Support**
Summary: `Structured technology training with interview preparation and practical exercises, followed by placement assistance from our team.`
Highlights: Domain and technology training · Interview preparation and mock interviews · Practical, workplace-style exercises · Placement guidance and application support
Link: **Enquire about training** → `/services/training-placement`

**Startup Support**
Summary: `Submit your idea with a presentation and pitch video. Our team reviews every application and contacts applicants about the outcome.`
Highlights: Idea submission with presentation and pitch video · Review against internal criteria · Direct follow-up on the outcome · Guidance discussed with selected applicants
Link: **Submit your idea** → `/services/startup-support`

**Marketing Support**
Summary: `One-time and duration-based marketing engagements for businesses that need consistent promotion rather than one-off campaigns.`
Highlights: One-time, fixed-scope engagements · Duration-based ongoing support · Scope agreed before work starts · Deliverables defined per engagement
Link: **Request a marketing consultation** → `/services/marketing`

**Business Digitalization & E-commerce**
Summary: `Get an existing business online — listed on e-commerce and quick-commerce platforms, or running on its own website.`
Highlights: E-commerce marketplace listing support · Quick-commerce listing support · Custom business website build · Product catalogue preparation
Link: **Discuss your business** → `/services/digitalization`

### 3.3 How it works
- `H2` How it works
- Intro: `The same four steps apply to every service, whether you are enquiring about training or submitting a startup idea.`
1. **Choose a service:** `Read what each service covers and decide which one fits what you are trying to do.`
2. **Send us the details:** `Complete the enquiry or application form. Startup applicants also attach a presentation and pitch video link.`
3. **We review it:** `A member of our team reads every submission and assesses it against our criteria for that service.`
4. **We get back to you:** `We contact you to discuss next steps, ask for anything missing, or let you know the outcome.`

### 3.4 What we will and will not promise
- `H2` What we will and will not promise
- Intro: `A lot of organisations in this space promise outcomes they cannot control. We would rather be specific about where our work ends.`
- Card 1 (icon CheckCircle): **What we do:** `Deliver the training, review, marketing or build work we agree with you, and tell you honestly where you stand.`
- Card 2 (icon ShieldAlert): **What we cannot control:** `Hiring decisions, investor decisions, and whether a marketplace approves a listing. We support the process; we do not decide the outcome.`
- Card 3 (icon FileText): **What is still being finalised:** `Pricing, programme durations and formal terms are being confirmed. Nothing on this site is an offer until we have put it in writing to you.`

### 3.5 Common questions
- `H2` Common questions
- Intro: `Answers to what people ask most often. Anything that depends on pricing or policy is confirmed with you directly before work begins.`

| Question | Answer |
|---|---|
| Do I need an account to contact you? | No. Every enquiry and application form on this site works without signing up. |
| What happens to the information I submit? | It is sent to our team's private inbox and used only to review and respond to your request. We never publish, sell or share what you send. |
| Do you guarantee a job after training? | No. We provide training, interview preparation and placement assistance. We do not guarantee employment, and you should be cautious of any organisation that does. |
| Does submitting a startup idea guarantee support? | No. Applications are reviewed against internal criteria and only some applicants are shortlisted. We contact every applicant about the outcome. |
| Will my startup idea be kept confidential? | Your application is seen only by the team reviewing it. We do not publish applications. If you need a formal confidentiality agreement, tell us before you submit. |
| Can you get my products listed on a specific marketplace? | We support the onboarding and listing process, but acceptance is decided by the platform and depends on its own eligibility rules. We cannot promise approval. |
| How will I know you received my enquiry? | After you submit, you see a reference number on screen. Keep it, and quote it whenever you contact us about your enquiry. |

### 3.6 CTA band (also used on Services and About)
- `H2` Not sure which service fits?
- Text: `Describe what you are trying to do and we will point you to the right place — or tell you plainly if we are not the right fit.`
- **Button (primary):** Send us a message → `/contact`
- **Button (secondary):** Compare all services → `/services`

---

## 4. Services overview (`/services`)

- `H1` Our services
- Text: `Each service has its own process and its own form. Read what is included, then send us the details — a member of our team reviews every submission.`
- The same four service cards as Home §3.2
- How it works (Home §3.3)
- CTA band (Home §3.6)

---

## 5. Service pages: shared elements

### 5.1 Breadcrumb
`Home / Services / {service short name}`

### 5.2 "Details we confirm with you directly" card
- `H3` Details we confirm with you directly
- Text: `These are not published yet because they are being finalised. Ask us and we will give you the current position in writing.`
- List of items with icons (given per service below). When the owner confirms an item, it is removed from this list and its confirmed text is added to the page through CONTENT.md.

### 5.3 Consent checkbox (all enquiry forms except startup)
`I agree that the details I have provided may be sent to and stored by the team to respond to this enquiry.` Link "Privacy policy" → `/privacy` after the sentence.

### 5.4 Form footer note (under every submit button)
`We reply to the email address you give us. Fields marked * are required.`

---

## 6. IT Training & Placement Support (`/services/training-placement`)

### 6.1 Hero
- Breadcrumb: Home / Services / Training & Placement
- `H1` IT Training & Placement Support
- Text: `Structured technology training with interview preparation and practical exercises, followed by placement assistance from our team.`
- **Button (primary):** Enquire about training → `#enquire`
- **Button (secondary):** Compare all services → `/services`
- Illustration: person learning to code (DESIGN.md §5)

### 6.2 Options
- `H2` Two ways to train with us
- Intro: `Both options cover the same core training. The difference is whether you also want structured support getting into a role afterwards.`

**General Training**
Text: `Structured training in a technology domain, with practical exercises and assessments so you can demonstrate what you have learned.`
What it includes: Domain or technology training sessions · Practical, workplace-style exercises · Progress assessment
Card footnote: `Fees, duration and schedule are confirmed with you before you enrol.`

**General Training + Support**
Text: `Everything in General Training, plus structured help getting interview-ready and applying for roles.`
What it includes: Everything in General Training · Interview preparation sessions · Mock interviews with feedback · Placement guidance and application support
Card footnote: `Fees, duration and schedule are confirmed with you before you enrol.`

### 6.3 Before you enquire (two cards side by side)
**Card A, neutral tone (icon Briefcase): On placement support**
`Placement support means we help you prepare and apply: interview practice, feedback on your profile, and guidance through the process. Hiring decisions belong to employers. We do not guarantee a job, an interview, or a salary, and we are not an employment agency.`

**Card B, info tone: Details we confirm with you directly** (see §5.2)
| Icon | Item |
|---|---|
| BookOpen | Course list, syllabus and delivery mode |
| CalendarClock | Programme duration and schedule |
| IndianRupee | Fees, instalments and refund terms |
| UserCheck | Eligibility requirements |
| Briefcase | Exactly what placement support includes |

### 6.4 Form (anchor `#enquire`)
- `H2` Enquire about training
- Text: `Tell us which option interests you and what you want to work towards. We will reply with the current programme details.`
- Fields: see FORMS.md §3.1
- **Submit:** Send training enquiry
- What happens next (under the button): `We will come back to you with the current programme details for the option you selected.`

---

## 7. Startup Support (`/services/startup-support`)

### 7.1 Hero
- Breadcrumb: Home / Services / Startup Support
- `H1` Startup Support
- Text: `Submit your idea with a presentation and pitch video. Our team reviews every application and contacts applicants about the outcome.`
- **Button (primary):** Submit your idea → `#apply`
- **Button (secondary):** Compare all services → `/services`
- Illustration: launching an idea / startup (DESIGN.md §5)

### 7.2 Process
- `H2` How the process works
- Intro: `Five steps, from submission to outcome. We tell every applicant where they stand.`
1. **Read the terms:** `Check what this service does and does not offer before you share your idea.`
2. **Submit your application:** `Give us your contact details, your idea, a presentation file, and a link to your pitch video.`
3. **We review it:** `Our team assesses the submission against internal criteria. Only the team reviewing applications can see yours.`
4. **We tell you the outcome:** `We contact you — whether you are shortlisted or not.`
5. **Shortlisted applicants talk to us:** `If you are selected, we discuss what support could look like. Anything formal is put in writing separately.`

### 7.3 Before you apply (2 × 2 grid)
**Card A, info tone (icon Lightbulb): Your idea stays yours**
`Submitting an application does not transfer any rights, equity or ownership, and does not create a partnership or investment arrangement.`

**Card B, neutral tone (icon ShieldAlert): What we cannot promise**
`We cannot promise selection, funding, introductions, or that your idea will succeed. Only some applications are shortlisted.`

**Card C, success tone (icon Lock): How your application is handled**
`Your application and presentation are sent only to the team that reviews applications. We do not publish or share applications. If you need a confidentiality agreement first, contact us before you apply.`

**Card D, info tone: Details we confirm with you directly** (§5.2)
| Icon | Item |
|---|---|
| UserCheck | Eligibility criteria for applicants |
| ClipboardCheck | How submissions are evaluated |
| Handshake | What support selected applicants receive |
| FileSignature | Whether any written agreement applies |
| Clock | Review turnaround time |

### 7.4 Form (anchor `#apply`)
- `H2` Submit your idea
- Text: `Share your idea with a presentation and a link to your pitch video. Every application is reviewed by our team.`
- **Have these ready** (small checklist box above the form):
  - A presentation file: PDF, PPTX or PPT, up to 4 MB
  - A link to your pitch video that anyone with the link can view
  - A short summary of your idea, the problem it solves and who it is for
- Fields, in four sections: see FORMS.md §3.2
- Notice above consent (info tone, title **Before you submit**): `Submitting an application does not guarantee selection or support, and does not create any partnership or investment arrangement. If you need a confidentiality agreement in place first, contact us before submitting.`
- Consent checkbox: `I agree that my application, presentation and pitch video link may be sent to and reviewed by the team for the purpose of assessing this application.`
- **Submit:** Submit application
- What happens next: `Our team reviews every application against internal criteria and will contact you about the outcome.`

---

## 8. Marketing Support (`/services/marketing`)

### 8.1 Hero
- Breadcrumb: Home / Services / Marketing Support
- `H1` Marketing Support
- Text: `One-time and duration-based marketing engagements for businesses that need consistent promotion rather than one-off campaigns.`
- **Button (primary):** Request a marketing consultation → `#enquire`
- **Button (secondary):** Compare all services → `/services`
- Illustration: social media growth / marketing (DESIGN.md §5)

### 8.2 Engagement options
- `H2` Engagement options
- Intro: `Marketing works better as a sustained effort than as a single campaign, which is why most options run over a fixed term. We agree the scope with you before anything starts.`
- Five option cards. Each shows: name, type badge, summary, "Best suited to", and the footnote `Price shared with your written scope.` **No prices.**

| Name | Badge | Summary | Best suited to |
|---|---|---|---|
| One-time project | One-time | A single fixed-scope piece of marketing work, agreed up front and delivered once. Ongoing management after delivery is not included. | Businesses with one specific launch or campaign in mind |
| 3-month engagement | 3 months | A short engagement to establish a baseline and test what works for your business. | Businesses starting marketing for the first time |
| 6-month engagement | 6 months | Long enough to build on what the first few months show, and to adjust the approach. | Businesses with a product or service already selling |
| 8-month engagement | 8 months | An extended engagement for businesses working to a seasonal or launch calendar. | Businesses with a defined campaign period |
| 12-month engagement | 12 months | A full year of sustained marketing, with the scope reviewed as the business changes. | Established businesses treating marketing as an ongoing function |

Note under the cards: `Not sure which one fits? Choose "Not sure yet" in the form and we will recommend an option.`

### 8.3 Before you enquire (two cards side by side)
**Card A, info tone (icon MessageSquareText): How we quote**
`We look at what you are promoting, who you are trying to reach, and what you have already tried. You get a written scope and price before we start — there is no obligation in asking.`

**Card B, info tone: Details we confirm with you directly** (§5.2)
| Icon | Item |
|---|---|
| CalendarRange | Confirmed plan durations |
| IndianRupee | Pricing for each option |
| ListChecks | Deliverables and exclusions for each option |
| Package | Whether the one-time option is a fixed project or a period of service |
| RefreshCw | Renewal and cancellation terms |

### 8.4 Form (anchor `#enquire`)
- `H2` Request a marketing consultation
- Text: `Tell us about your business and what you are trying to promote. We will come back with a scope and a price before any work starts.`
- Fields: FORMS.md §3.3
- **Submit:** Request consultation
- What happens next: `We will review what you told us and reply with the options that fit, along with a scope and a price.`

---

## 9. Business Digitalization & E-commerce (`/services/digitalization`)

### 9.1 Hero
- Breadcrumb: Home / Services / Digitalization
- `H1` Business Digitalization & E-commerce
- Text: `Get an existing business online — listed on e-commerce and quick-commerce platforms, or running on its own website.`
- **Button (primary):** Discuss your business → `#enquire`
- **Button (secondary):** Compare all services → `/services`
- Illustration: online shop / e-commerce (DESIGN.md §5)

### 9.2 Options
- `H2` Three ways to get online
- Intro: `They are not alternatives to each other so much as different answers to different problems. We will tell you which one actually fits your business.`

**E-commerce listing support** (icon ShoppingBag)
Text: `We help you prepare and submit what a marketplace needs — product information, images, categories and pricing structure — and guide you through its onboarding process.`
Suited to: `Businesses with products ready to sell that want reach beyond their area`
What we do: Account and seller-profile setup guidance · Product catalogue preparation · Listing creation and category mapping · Guidance on platform requirements

**Quick-commerce listing support** (icon Zap)
Text: `The same support aimed at fast-delivery platforms, which usually have stricter requirements around stock, packaging and fulfilment speed.`
Suited to: `Local businesses with stock on hand that can fulfil quickly`
What we do: Eligibility review for the platform · Catalogue and packaging information prep · Listing submission support · Guidance on fulfilment expectations

**Own business website** (icon Globe)
Text: `A website you own outright, rather than a presence on someone else's platform. We cover discovery, design, build and launch.`
Suited to: `Businesses that want their own storefront and direct customer relationship`
What we do: Requirements discovery · Design and build · Launch and handover · Optional ongoing maintenance

### 9.3 Before you enquire (two cards side by side)
**Card A, neutral tone (icon ShieldAlert): About marketplace approval**
`We are not affiliated with, endorsed by, or an agent of any marketplace or quick-commerce platform. Each platform decides which sellers and products it accepts, using its own eligibility rules. We support your application; we cannot approve it.`

**Card B, info tone: Details we confirm with you directly** (§5.2)
| Icon | Item |
|---|---|
| Store | Which marketplaces and quick-commerce platforms are supported |
| ClipboardList | What platform onboarding includes |
| Globe | Website build scope, timeline and pricing |
| Wrench | Whether ongoing maintenance is offered |

### 9.4 Form (anchor `#enquire`)
- `H2` Discuss your business
- Text: `Tell us what you sell and where you want it available. We will explain what the process involves for your category.`
- Fields: FORMS.md §3.4
- **Submit:** Send enquiry
- What happens next: `We will look at your category and come back to you about what the process involves.`

---

## 10. About (`/about`)

- `H1` About us
- Text: `We work with two kinds of people: individuals building a career in IT, and business owners trying to start, promote or digitalize what they do.`

### What we do
- `H2` What we do
- `We help people build IT careers and help businesses start, market and digitalize.`
- `Those needs look different on the surface but share a shape: someone has a goal, is missing a specific capability, and needs a structured process rather than general advice. We provide the process.`
- Four service rows (name + summary, linked), using the summaries from Home §3.2

### How we work (2 × 2 grid of cards)
- `H2` How we work
1. **We say what we can actually deliver:** `Training, review, marketing execution and build work are things we control. Hiring decisions, funding decisions and marketplace approvals are not. We draw that line clearly rather than blurring it in marketing copy.`
2. **Scope and price before work:** `You get the scope and the cost in writing before anything starts. Nothing on this site is an offer until we have confirmed it with you directly.`
3. **Your information stays yours:** `We collect only what we need to answer your request. Submissions go only to our team's inbox, and internal notes are never shared outside the team.`
4. **A real person reads every submission:** `Forms are not a filter that discards most of what arrives. Every enquiry and application is read, and every applicant hears the outcome.`

### Company details (two cards side by side, UI/UX report item)
- `H2` Company details
- Intro: `We publish verifiable facts about the organisation here rather than claims we cannot support.`
- **Card A: Registration**
  - If `legal.entityName` is set: show Registered name, Registration number, Jurisdiction (only the fields that are set).
  - If `null`: `Our registered business name, registration number and jurisdiction are not shown because they have not been confirmed for publication. We will add them here, and to the privacy policy and terms, once they are.`
- **Card B: Team**
  - `We do not list team members, credentials or client names on this site because none have been supplied for publication. We would rather show nothing than show something unverified.`

CTA band (Home §3.6)

---

## 11. Contact (`/contact`)

- `H1` Get in touch
- Text: `Tell us what you are trying to do. If we are not the right fit, we will say so rather than waste your time.`

### Left column
- `H2` How to reach us
  - If any `contact` value is set: list them (as in Footer §2.5).
  - If all `null`, info card **Direct contact details pending:** `Our phone number, email address and office details are not published yet. The form is the fastest way to reach us and every message is read by a member of the team.`
- Info card **What happens next:** `We review your message and reply to the email address you give us. If your request relates to a specific service, it helps to say which one.`
- Success card **Your details:** `We use what you send only to respond to this enquiry. We do not sell or share it.` + if `legal.dataRetentionPeriod` is set: `Messages are kept for {dataRetentionPeriod}.` otherwise `Our retention period is being finalised and will be published in the privacy policy.`

### Right column: form
- `H2` Send us a message
- Text: `Tell us what you need. We read every message and reply to the email address you give us.`
- Fields: FORMS.md §3.5
- **Submit:** Send message (full width)

---

## 12. Thank-you (`/thank-you?type={type}&ref={ref}`)

- Icon: check circle (success)
- `H1` and text by `type`:

| type | H1 | Text |
|---|---|---|
| contact | Your message has been sent | A member of our team will read it and reply to the email address you gave us. |
| training | Your training enquiry has been received | We will come back to you with the current programme details for the option you selected. |
| marketing | Your consultation request has been received | We will review what you told us and reply with the options that fit, along with a scope and a price. |
| digitalization | Your enquiry has been received | We will look at your category and come back to you about what the process involves. |
| startup | Your application has been received | Our team reviews every application against internal criteria and will contact you about the outcome. |
| (missing/unknown) | Your submission has been received | A member of our team will review it and get back to you. |

- Reference box (only if `ref` matches the reference format in FORMS.md §6):
  - Label: `Your reference number`
  - Value: `{ref}` in monospace, with a **Copy** button (label changes to `Copied` for 2 seconds)
  - Note: `Keep this number and quote it if you contact us about this submission.` + if confirmation emails are on: `We have also emailed it to you.`
- Info card **If you need to follow up:** `Use the contact form and include your reference number.` (If confirmation emails are on, add first: `If the confirmation email does not arrive, check your spam folder.`)
- **Buttons:** Back to homepage → `/` · Explore other services → `/services`
- This page is `noindex`.

---

## 13. Privacy policy (`/privacy`)

Pending-review notice at the top (info tone) while `legal.lastUpdated` is `null`:
> This policy describes what the website actually does, but it has not yet been reviewed by a legal adviser and does not yet state the governing law or the retention period. Do not treat it as a final legal document.

- `H1` Privacy policy
- `This policy explains how this website handles the information you send it.` + if `legal.lastUpdated`: `Last updated: {lastUpdated}.`

`H2` What we collect
`We collect only what you type into a form.`
- **Enquiry and contact forms:** your name, email address and, if you give it, your phone number; your business name, where the form asks for it; the service or option you selected; the message or details you wrote; which page you submitted from; and the date and time you gave consent.
- **Startup applications:** everything above, plus your startup or idea name, title and summary; the problem you are solving and your target users; the presentation file you upload; and the pitch video link you provide.

`H2` How it is handled
`When you submit a form, the details are sent by email to our team's private inbox. They are not stored in a database on this website. If confirmation emails are enabled, we also send you an email with your reference number.`
`We use two service providers to run the forms:`
- `Resend, to deliver form emails.`
- `Cloudflare Turnstile, to check that a submission comes from a person and not an automated program. Turnstile runs only on pages with a form.`

`H2` Why we collect it
`To read your request, assess it, and reply to you. That is the whole purpose. We do not use your details for unrelated marketing, and we do not sell or rent them to anyone.`

`H2` Who can see it
`Only members of our team who handle enquiries. Startup applications and presentations are seen only by the team reviewing applications.`

`H2` How long we keep it
- If `legal.dataRetentionPeriod` set: `We keep submissions for {dataRetentionPeriod}, then delete them.`
- Else: `Our retention period has not been finalised. Until it is published here, we keep submissions only as long as needed to handle your request, and you can ask us to delete yours at any time.`

`H2` Your choices
`You can ask what we hold about you, and ask us to correct or delete it. Quote your reference number so we can find the right record.`
- If `legal.privacyContactEmail` set: `Write to {privacyContactEmail}.`
- Else: `A dedicated privacy contact address has not been published yet. In the meantime, use the contact form and choose "Data request" as the topic.`

`H2` Cookies and tracking
`This website sets no cookies of its own and uses no analytics or advertising trackers. Cloudflare Turnstile, used on form pages to prevent spam, may process technical information about your browser for that purpose only.`

`H2` Changes to this policy
`When this policy is reviewed, this page will be updated and the date above will change.`

Link: **Read our terms of service** → `/terms`

---

## 14. Terms of service (`/terms`)

Pending-review notice (info tone) while `legal.lastUpdated` is `null`:
> These terms have not yet been reviewed by a legal adviser and do not yet state the governing law, dispute process, or the full service terms for each offering. They are published so the site is not silent on the subject, not as a final agreement.

- `H1` Terms of service
- `These terms cover using this website and sending us an enquiry or application.`

`H2` What this website is
`This site describes services and lets you ask about them. The content is informational. It is not an offer, and submitting a form does not create a contract between us.`

`H2` Pricing and scope
`No prices are published on this site because they are confirmed individually. The scope of any engagement, what it costs, and what it excludes are agreed with you in writing before work starts.`

`H2` What we do not guarantee
`We want this to be unambiguous, because this sector is full of claims that are not kept.`
- **Employment.** `Training and placement support help you prepare and apply. We do not guarantee a job, an interview, or any salary. Employers decide who they hire.`
- **Selection or funding for a startup.** `Submitting an application does not guarantee that it will be shortlisted or supported, and does not entitle you to funding or introductions.`
- **Marketing results.** `We deliver the agreed work. We do not guarantee sales, revenue, reach or rankings.`
- **Marketplace acceptance.** `We support your listing application. Each platform applies its own eligibility rules and makes its own decision. We are not affiliated with or an agent of any platform.`

`H2` Your idea and your content
`Anything you submit stays yours. Sending us an application does not transfer ownership, intellectual property, equity or any share in your business, and it does not create a partnership or investment arrangement. If you need a confidentiality agreement in place before you share something, tell us before you submit.`
`You are responsible for having the right to share what you send us — including any material in a presentation or pitch video that belongs to someone else.`

`H2` Acceptable use
`Do not use the forms to send unlawful, misleading or malicious content, to impersonate someone else, or to send automated or bulk submissions. We use spam protection and may decline to act on a submission.`

`H2` Availability
`We aim to keep the site available but do not guarantee uninterrupted service. If a submission fails, you will see an error rather than a false confirmation. If you saw a reference number, your submission was sent.`

`H2` Your data
`How we handle what you send is described in our privacy policy.` (link → `/privacy`)

`H2` Who you are dealing with
- If `legal.entityName` set: `Services are provided by {entityName}{, registered in {jurisdiction}}.`
- Else: `The registered business name and governing jurisdiction have not been published yet. They will be stated here, and any engagement agreement will name the contracting entity explicitly.`

Link: **Read our privacy policy** → `/privacy`

---

## 15. 404 page

- Eyebrow: `Error 404`
- `H1` We could not find that page
- Text: `The link may be out of date, or the page may have moved. Nothing you submitted has been lost.`
- **Buttons:** Go to the homepage → `/` · Contact us → `/contact`
- `H2` Our services + the four service links

## 16. Error page (unexpected error)

- `H1` Something went wrong
- Text: `This page could not be loaded. Please try again. If you were sending a form and did not see a reference number, your submission was not sent.`
- **Buttons:** Try again (re-renders) · Go to the homepage → `/`

---

## 17. Page titles and descriptions (SEO)

Title template: `%s | Balaji Technologies`. Home uses an absolute title.

| Page | Title | Meta description |
|---|---|---|
| Home | Balaji Technologies — IT training, startup, marketing and digitalization support | We help people build IT careers and help businesses start, market and digitalize. Tell us what you need and our team will review your request. |
| Services | Our services | Four services: IT training and placement support, startup support, marketing support, and business digitalization and e-commerce. |
| Training | IT Training & Placement Support | Technology training with interview preparation, mock interviews, practical exercises and placement assistance. We do not guarantee employment. |
| Startup | Startup Support | Submit your startup idea with a presentation and pitch video. Every application is reviewed; submission does not guarantee selection. |
| Marketing | Marketing Support | One-time and duration-based marketing engagements. Scope and price are confirmed in writing before any work begins. |
| Digitalization | Business Digitalization & E-commerce | Get your business online with e-commerce listing support, quick-commerce listing support, or your own website. |
| About | About us | Who we work with, how we work, and what we will and will not claim. |
| Contact | Contact | Send us a message about training, startup support, marketing or digitalization. We reply to the email address you provide. |
| Privacy | Privacy policy | What this website collects, why, how it is handled, and how to ask for it to be removed. |
| Terms | Terms of service | The terms that apply to using this website and sending an enquiry or application. |
| Thank-you | Submission received | (noindex) |
| 404 | Page not found | (noindex) |
