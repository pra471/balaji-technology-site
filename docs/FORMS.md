# FORMS.md: Enquiry Forms, Validation and Email

The site has **five forms**. None of them store data on the website. Each submission is checked, given a reference number, and **emailed to the team inbox**. The visitor sees the reference number on the Thank-you page, and optionally gets a confirmation email.

---

## 1. How a submission flows

```text
Visitor fills form
   │  client-side Zod validation (instant field errors)
   │  Turnstile widget produces a token
   ▼
POST /api/enquiry            (JSON: training, marketing, digitalization, contact)
POST /api/startup-application (multipart: startup, with presentation file)
   │
   ├─ 1. Request size check ............ fail → 413
   ├─ 2. Honeypot must be empty ........ fail → 400 "could not be sent"
   ├─ 3. Fill time ≥ 3 s and ≤ 24 h .... fail → 400 "please submit again"
   ├─ 4. Turnstile verify (server) ..... fail → 403 "complete the check"
   ├─ 5. Zod validation (same schema) .. fail → 400 + fieldErrors
   ├─ 6. File checks (startup only) .... fail → 400 + fieldErrors.presentation
   ├─ 7. Generate reference number
   ├─ 8. Send TEAM email (await) ....... fail → 502 "not sent, try again"
   ├─ 9. Send CONFIRMATION email (if enabled; failure is logged, not shown)
   ▼
200 { ok: true, reference }
   │
Client redirects to /thank-you?type=<type>&ref=<reference>
```

**Rule:** the visitor only sees success after step 8 succeeds (AGENTS.md rule 8).

---

## 2. Shared field rules (`src/lib/validation/common.ts`)

Trim all text inputs. Treat empty strings in optional fields as "not provided".

| Field type | Rule | Error message |
|---|---|---|
| Full name | required, 2–100 chars | `Enter your full name` |
| Email | required, valid email, max 254 chars | `Enter a valid email address, like name@example.com` |
| Phone | optional. Strip spaces, `-`, `(`, `)`. Allow one leading `+`, then 7–15 digits. | `Enter a valid phone number. Include your country code if you are outside India.` |
| Short text (optional) | max length per field | `{Label} must be {max} characters or fewer` |
| Long text (required) | min–max per field | `{Label} must be at least {min} characters` / `…{max} characters or fewer` |
| URL | required, starts with `https://` or `http://`, valid URL, max 500 chars | `Enter a full link starting with https://` |
| Select (required) | must be one of the listed values | `Choose an option` |
| Consent | must be checked | `Please confirm you agree so we can respond` |
| Honeypot `website` | must be empty | (no field message; form-level error) |

---

## 3. The five forms

`*` = required. "Auto" = `autocomplete` attribute.

### 3.1 Training enquiry: `formType: "training"`, page `/services/training-placement#enquire`

| Name | Label | Type | Req | Rules / options | Hint | Auto |
|---|---|---|---|---|---|---|
| fullName | Full name | text | * | name rule | | name |
| email | Email address | email | * | email rule | | email |
| phone | Phone | tel | | phone rule | Include your country code if you are outside India. | tel |
| option | Which option are you interested in? | select | * | `general` = General Training · `general_support` = General Training + Support | | |
| areaOfInterest | Area of interest | text | | max 150 | For example: backend development, data engineering, cloud, QA. | |
| message | Anything else we should know? | textarea (5 rows) | | max 3000 | Your current background, availability, or what you are aiming for. | |
| consent | (CONTENT.md §5.3) | checkbox | * | true | | |

Layout: fullName + email on one row, phone + option on one row, then the rest full width.
Submit: **Send training enquiry**

### 3.2 Startup application: `formType: "startup"`, page `/services/startup-support#apply`

Four `<fieldset>` sections (UI/UX report S2):

**Section 1: Personal Information**
| Name | Label | Type | Req | Rules | Hint | Auto |
|---|---|---|---|---|---|---|
| fullName | Your full name | text | * | name rule | | name |
| email | Email address | email | * | email rule | | email |
| phone | Phone | tel | | phone rule | Include your country code if you are outside India. | tel |

**Section 2: Startup Details**
| Name | Label | Type | Req | Rules | Hint |
|---|---|---|---|---|---|
| startupName | Startup or idea name | text | * | 2–150 | |
| ideaTitle | Idea title | text | * | 4–200 | One line that captures what you are building. |
| referralSource | How did you hear about us? | text | | max 150 | |

**Section 3: Idea Description**
| Name | Label | Type | Req | Rules | Hint |
|---|---|---|---|---|---|
| ideaSummary | Idea summary | textarea (6 rows) | * | 40–3000 | A few sentences: what it is, who it is for, and what stage you are at. Show a live character counter. |
| problem | What problem does it solve? | textarea (4 rows) | | max 2000 | |
| targetUsers | Target users or customers | text | | max 500 | |

**Section 4: Pitch & Presentation**
| Name | Label | Type | Req | Rules | Hint |
|---|---|---|---|---|---|
| pitchVideoUrl | Pitch video link | url | * | URL rule | A link to your pitch video on any video platform. Make sure anyone with the link can view it. |
| presentation | Presentation | file | * | §5 file rules | PDF, PPTX or PPT, up to 4 MB. Sent only to the team reviewing applications. |

Then: the "Before you submit" notice → consent (startup wording, CONTENT.md §7.4) → Turnstile → submit.
Submit: **Submit application**

### 3.3 Marketing enquiry: `formType: "marketing"`, page `/services/marketing#enquire`

| Name | Label | Type | Req | Rules / options | Hint | Auto |
|---|---|---|---|---|---|---|
| fullName | Full name | text | * | name rule | | name |
| businessName | Business name | text | | max 150 | | organization |
| email | Email address | email | * | email rule | | email |
| phone | Phone | tel | | phone rule | Include your country code if you are outside India. | tel |
| option | Which engagement are you asking about? | select | | `undecided` = Not sure yet — recommend something (default) · `one_time` = One-time project · `m3` = 3-month engagement · `m6` = 6-month engagement · `m8` = 8-month engagement · `m12` = 12-month engagement | Options are still being finalised, so choosing is optional. | |
| message | What do you want to promote? | textarea (5 rows) | * | 10–3000 | Your product or service, who you are trying to reach, and anything you have tried already. | |
| consent | (CONTENT.md §5.3) | checkbox | * | true | | |

Submit: **Request consultation**

> Change from the current site: "What do you want to promote?" is now **required**. Without it the team can't scope or quote, so it would just cost an extra round of emails.

### 3.4 Digitalization enquiry: `formType: "digitalization"`, page `/services/digitalization#enquire`

| Name | Label | Type | Req | Rules / options | Hint | Auto |
|---|---|---|---|---|---|---|
| fullName | Contact name | text | * | name rule | | name |
| businessName | Business name | text | * | 2–150 | | organization |
| email | Email address | email | * | email rule | | email |
| phone | Phone | tel | | phone rule | Include your country code if you are outside India. | tel |
| option | Which option do you need? | select | * | `ecommerce` = E-commerce listing support · `quick_commerce` = Quick-commerce listing support · `website` = Own business website · `not_sure` = Not sure yet | | |
| category | Product or service category | text | | max 150 | For example: groceries, apparel, handmade goods, services. | |
| productCount | Approximate number of products | select | | `1-10`, `11-50`, `51-200`, `201-1000`, `1000+`, `na` = Not applicable | | |
| currentPresence | Current online presence | text | | max 300 | A website, social page or existing marketplace listing, if you have one. | |
| message | What do you need help with? | textarea (5 rows) | | max 3000 | | |
| consent | (CONTENT.md §5.3) | checkbox | * | true | | |

Submit: **Send enquiry**

> Changes from the current site: "Approximate number of products" is now a range select, because owners rarely know an exact number. "Not sure yet" was added to the options to match the page copy ("We will tell you which one actually fits").

### 3.5 General contact: `formType: "contact"`, page `/contact`

| Name | Label | Type | Req | Rules / options | Hint | Auto |
|---|---|---|---|---|---|---|
| fullName | Full name | text | * | name rule | | name |
| email | Email address | email | * | email rule | | email |
| phone | Phone | tel | | phone rule | Include your country code if you are outside India. | tel |
| topic | What is this about? | select | * | General question · Training & Placement · Startup Support · Marketing Support · Digitalization · Data request · Something else | | |
| message | Message | textarea (6 rows) | * | 10–3000 | The more context you give, the more useful our first reply will be. | |
| consent | (CONTENT.md §5.3) | checkbox | * | true | | |

Submit: **Send message** (full width)

### 3.6 Hidden fields on every form
| Name | Value |
|---|---|
| `formType` | as above |
| `sourcePage` | the page path |
| `startedAt` | `Date.now()` when the form first renders (for the fill-time check) |
| `website` | honeypot: visually hidden text input, `tabIndex={-1}`, `autoComplete="off"`, `aria-hidden="true"`, inside a wrapper positioned off-screen (not `display:none`) |
| `turnstileToken` | set by the Turnstile widget |

---

## 4. Spam protection

1. **Cloudflare Turnstile** (managed mode) on every form. Verify on the server at `https://challenges.cloudflare.com/turnstile/v0/siteverify` with `secret`, `response` (the token), `remoteip` (from `x-forwarded-for`), and an `idempotency_key` (a UUID). Accept only if `success === true`, `hostname` matches the site's domain, and `action` matches the `formType` (set the widget's `action` prop to the form type). Tokens expire after 300 seconds, so refresh the widget on expiry, and reset it after any failed submission.
   - Test keys for local dev and CI: site key `1x00000000000000000000AA`, secret `1x0000000000000000000000000000000AA` (always pass). Use `2x00000000000000000000AB` / `2x0000000000000000000000000000000AA` to test failures.
2. **Honeypot:** reject if `website` has any value.
3. **Fill time:** reject if `now - startedAt < 3000 ms` or `> 24 h`.
4. **Optional rate limit:** only if `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set, allow 5 submissions per IP per 10 minutes using `@upstash/ratelimit` (store a SHA-256 hash of the IP, never the raw IP). This is the only optional dependency the docs allow.

---

## 5. Presentation file rules (startup)

| Check | Rule |
|---|---|
| Max size | `NEXT_PUBLIC_MAX_PRESENTATION_MB` (default **4**, clamp to 1–4). The cap is 4 because Vercel functions reject request bodies over 4.5 MB. |
| Whole request | Reject with 413 if `content-length` > 4.5 MB before parsing |
| Extension | `.pdf`, `.pptx`, `.ppt` (case-insensitive) |
| Magic bytes (server) | PDF starts with `25 50 44 46 2D` (`%PDF-`). PPTX starts with `50 4B 03 04` (ZIP). PPT starts with `D0 CF 11 E0 A1 B1 1A E1`. The type must match the extension. |
| File name | Keep only `A–Z a–z 0–9 . _ - space`, max 100 chars, keep the extension. Fall back to `presentation.<ext>`. |
| Errors | `Choose your presentation file` · `Presentation must be 4 MB or smaller` · `Upload a PDF, PPTX or PPT file` · `This file does not look like a valid PDF or PowerPoint file` |

Run the same size and extension checks on the client when the file is chosen, for instant feedback.

---

## 6. Reference numbers (`src/lib/reference.ts`)

- Format: `PREFIX-YYMM-XXXXXX`, e.g. `TRN-2611-K7M4QB`
- Prefix by form: training `TRN`, startup `STU`, marketing `MKT`, digitalization `DIG`, contact `GEN`
- `YYMM`: current year and month in **Asia/Kolkata** time
- `XXXXXX`: 6 characters from `ABCDEFGHJKLMNPQRSTUVWXYZ23456789` (no I, O, 0 or 1, which are easy to misread over the phone), chosen with `crypto.randomInt`
- Validation regex (Thank-you page only shows a ref that matches): `^(TRN|STU|MKT|DIG|GEN)-\d{4}-[A-HJ-NP-Z2-9]{6}$`

---

## 7. API routes

### 7.1 `POST /api/enquiry`
- Body: JSON with `formType` ∈ `training | marketing | digitalization | contact`, plus that form's fields and the hidden fields
- Parse with a Zod `discriminatedUnion('formType', [...])`
- Runtime: Node.js (`export const runtime = 'nodejs'`)

### 7.2 `POST /api/startup-application`
- Body: `multipart/form-data` (fields + `presentation` file), read with `request.formData()`
- Runtime: Node.js

### 7.3 Responses (both routes)
| Status | Body | Form shows (danger card at top; keep all entered values) |
|---|---|---|
| 200 | `{ ok: true, reference }` | Redirect to `/thank-you?type=…&ref=…` |
| 400 | `{ ok: false, error: "validation", fieldErrors: { field: message } }` | `Please fix the highlighted fields and try again.` + field errors + error summary |
| 400 | `{ ok: false, error: "rejected" }` (honeypot or fill time) | `Your submission could not be sent. Please check your details and submit again.` |
| 403 | `{ ok: false, error: "verification" }` | `We could not confirm this submission came from a person. Please complete the check and try again.` |
| 413 | `{ ok: false, error: "too_large" }` | `Your presentation is too large. Upload a file of 4 MB or smaller.` |
| 429 | `{ ok: false, error: "rate_limited" }` | `Too many submissions from your connection. Please wait a few minutes and try again.` |
| 502 | `{ ok: false, error: "delivery" }` | `Your submission was not sent because of a problem on our side. Please try again in a few minutes.` |
| network failure | (no response) | `We could not reach the server. Check your internet connection and try again. Your details are still in the form.` |

- Only accept `POST` (405 for anything else) and `application/json` / `multipart/form-data` (415 otherwise).
- Never echo raw server errors to the client. Log them on the server with the reference number and form type, but **don't log personal data** (no names, emails, phones or messages in logs).

---

## 8. Email delivery (`src/lib/email/`)

### 8.1 Transport
- `EMAIL_TRANSPORT=resend` (production): use the Resend SDK `resend.emails.send(...)`
- `EMAIL_TRANSPORT=console` (dev/test): print the email (subject, to, reply-to, text body, attachment names) to the server console and return success. Tests can switch it to "fail" mode with `EMAIL_TRANSPORT=fail`.
- Every email has both an `html` and a `text` version.

### 8.2 Team notification (always sent)
| Header | Value |
|---|---|
| From | `Balaji Technologies Website <{EMAIL_FROM}>` |
| To | `TEAM_INBOX_EMAIL` (comma-separated list allowed) |
| Reply-To | the visitor's email, so the team can just press Reply |
| Subject | see below |
| Tags | `form={formType}` |
| Attachment | startup only: the presentation, with its sanitised file name |

Subjects (strip CR/LF characters and cap at 150 chars):
- Training: `[TRN-2611-K7M4QB] Training enquiry: General Training + Support — {fullName}`
- Startup: `[STU-…] Startup application: {startupName} — {fullName}`
- Marketing: `[MKT-…] Marketing enquiry: {option label} — {fullName}`
- Digitalization: `[DIG-…] Digitalization enquiry: {option label} — {businessName}`
- Contact: `[GEN-…] Contact: {topic} — {fullName}`

Body (HTML: simple 600px table layout, inline styles, system fonts):
```text
New {form label} from the website

Reference:     TRN-2611-K7M4QB
Submitted:     26 Nov 2026, 11:32 IST
Page:          /services/training-placement

{Each form field in form order, using its label}
Full name:     …
Email:         … (mailto link)
Phone:         … (tel link) or "Not provided"
…
Pitch video:   (clickable link, only if http/https)
Presentation:  attached: {filename} ({size})

Consent given: Yes, 26 Nov 2026, 11:32 IST

Reply to this email to respond directly to {fullName}.
```

### 8.3 Confirmation to the visitor (only when `SEND_CONFIRMATION_EMAIL=true`)
Turn this on only after the sending domain is verified in Resend (DEPLOY.md §3). Without a verified domain, Resend can only send to your own account address.

| Header | Value |
|---|---|
| From | `Balaji Technologies <{EMAIL_FROM}>` |
| To | visitor's email |
| Reply-To | `REPLY_TO_EMAIL` (falls back to `TEAM_INBOX_EMAIL`) |
| Subject | `We received your {training enquiry / application / consultation request / enquiry / message} — {reference}` |

Body:
```text
Hello {first word of fullName},

Thank you for contacting Balaji Technologies. We have received your {type label}.

Your reference number: {reference}
Please quote it if you contact us about this.

What happens next
{the "What happens next" line for this form, from CONTENT.md}

What you sent
{label: value list of the visitor's fields; no file, no hidden fields}

If you did not send this, you can ignore this email.

Balaji Technologies
{siteConfig.url}
```
No marketing content, images or tracking pixels. If this send fails, log it and still return success, because the team already has the enquiry.

### 8.4 Email safety
- HTML-escape every user value (`& < > " '`) before inserting it into HTML
- Remove CR/LF from anything used in headers (subject, names)
- Set Reply-To only after the email passes validation
- Links in emails: only `mailto:`, `tel:`, and validated `http(s)` pitch links

---

## 9. Client behaviour checklist

- Validate on blur and on submit (react-hook-form `mode: "onTouched"`)
- On submit: disable the button, show the "Sending…" spinner, set `aria-busy`
- On a field error from the server: map `fieldErrors` onto fields, show the error summary, and move focus to it
- On any error: keep every value the visitor typed. Reset only the Turnstile widget, never the file input.
- Prevent double submission (button disabled + ignore clicks while pending)
- On success: `router.push('/thank-you?type=…&ref=…')`
- Warn before leaving the page if the form has unsent changes (`beforeunload`, only after the user has typed something)
