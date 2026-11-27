# DEPLOY.md: Hosting, Email, Spam Check and Domain

Services you need (all have free or low-cost starting tiers, so check current pricing and limits before signing up):

| Need | Service | Why |
|---|---|---|
| Hosting | **Vercel** (recommended) or Netlify | Built for Next.js, with automatic HTTPS and preview deployments |
| Sending form emails | **Resend** | Simple API, good deliverability, official Node SDK |
| Spam check | **Cloudflare Turnstile** | Free, privacy-friendly, no puzzles for most people |
| Team inbox | Zoho Mail or Google Workspace on your own domain | A professional address like `enquiries@yourdomain.in` |
| Domain | Any registrar (GoDaddy, Hostinger, BigRock, Namecheap, Cloudflare) | `.in` or `.com` |

> **Important:** Vercel's free **Hobby** plan is for personal, non-commercial use only. A business website should run on **Vercel Pro**, or on a host whose free plan allows commercial use (Netlify's does at the time of writing, so check the terms).

---

## 1. Hosting on Vercel

1. Push the project to a GitHub repository.
2. In Vercel: **Add New → Project →** import the repository. The framework is detected as Next.js, so leave the build settings at their defaults.
3. Add the environment variables from §4 under **Settings → Environment Variables**, separately for **Preview** and **Production**.
4. Deploy. Every pull request gets its own preview URL.
5. **Settings → Functions:** make sure the region is close to your users (Mumbai `bom1` for India).

Netlify works the same way: import the repo and the Next.js runtime is detected automatically. The 4 MB presentation limit also fits Netlify's function limits.

---

## 2. Cloudflare Turnstile

1. Cloudflare dashboard → **Turnstile → Add widget**
2. Hostnames: your custom domain, your `*.vercel.app` production domain, and `localhost`
3. Widget mode: **Managed**
4. Copy the **Site key** → `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, and the **Secret key** → `TURNSTILE_SECRET_KEY`
5. For local dev and CI, use the test keys in FORMS.md §4

---

## 3. Resend (form emails)

1. Create a Resend account and an **API key** with "Sending access" → `RESEND_API_KEY`
2. **Before you have a domain:** you can send only from `onboarding@resend.dev`, and only **to your own Resend account email**. So:
   - set `EMAIL_FROM=onboarding@resend.dev`
   - set `TEAM_INBOX_EMAIL` to the email you signed up to Resend with
   - keep `SEND_CONFIRMATION_EMAIL=false`
3. **Once you have a domain:** Resend → **Domains → Add domain** (for example `yourdomain.in`). Add the DNS records Resend shows (SPF and DKIM) at your registrar, wait for "Verified", then:
   - set `EMAIL_FROM=enquiries@yourdomain.in` (or `no-reply@…`)
   - set `TEAM_INBOX_EMAIL` to the real team inbox (comma-separate several addresses)
   - set `SEND_CONFIRMATION_EMAIL=true`
4. Add a DMARC record at your registrar to protect your domain and help deliverability, for example TXT `_dmarc` = `v=DMARC1; p=none; rua=mailto:dmarc@yourdomain.in`. Tighten it to `p=quarantine` once reports look clean.
5. Send a test through every form and check that emails land in the inbox, not spam.

---

## 4. Environment variables

Validate these at startup in `src/lib/env.ts` with Zod. The build should fail with a clear message if a required one is missing in production.

| Variable | Required | Example | Notes |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | `https://yourdomain.in` | No trailing slash. Drives canonical URLs, the sitemap and OG tags. Use the Vercel URL until the domain is live. |
| `NEXT_PUBLIC_SITE_PREVIEW` | yes | `true` | `true` = preview banner + noindex. Set `false` only after LAUNCH_CHECKLIST.md is done. |
| `EMAIL_TRANSPORT` | yes | `resend` | `resend` in production, `console` for dev, `fail` for tests |
| `RESEND_API_KEY` | when transport=resend | `re_…` | Server only |
| `EMAIL_FROM` | yes | `enquiries@yourdomain.in` | Must be on a verified Resend domain (or `onboarding@resend.dev`) |
| `TEAM_INBOX_EMAIL` | yes | `team@yourdomain.in` | Comma-separated list allowed |
| `REPLY_TO_EMAIL` | no | `hello@yourdomain.in` | Reply-To on visitor confirmations. Defaults to `TEAM_INBOX_EMAIL`. |
| `SEND_CONFIRMATION_EMAIL` | yes | `false` | `true` only after domain verification |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | yes | `0x4AAA…` | |
| `TURNSTILE_SECRET_KEY` | yes | `0x4AAA…` | Server only |
| `TURNSTILE_ALLOWED_HOSTNAMES` | no | `www.yourdomain.in,yourproject.vercel.app` | Optional comma-separated extra hostnames accepted by Turnstile verify (alongside `NEXT_PUBLIC_SITE_URL`, `VERCEL_URL`, and `VERCEL_BRANCH_URL`) |
| `NEXT_PUBLIC_MAX_PRESENTATION_MB` | no | `4` | Clamped to 1–4 |
| `UPSTASH_REDIS_REST_URL` | no | | Optional rate limiting (FORMS.md §4) |
| `UPSTASH_REDIS_REST_TOKEN` | no | | Optional rate limiting |

Provide all of these in `.env.example`, with safe local defaults (console transport, Turnstile test keys, preview true).

---

## 5. Custom domain

1. Buy the domain.
2. Vercel → Project → **Settings → Domains → Add** `yourdomain.in` and `www.yourdomain.in`. Choose one as primary, and the other redirects to it.
3. At your registrar, add **exactly the DNS records Vercel shows** (usually an A record for the apex and a CNAME for `www`).
4. Wait for the SSL certificate (automatic).
5. Update `NEXT_PUBLIC_SITE_URL` to the new domain and redeploy.
6. Add the domain to the Turnstile widget hostnames and verify it in Resend (§3).

---

## 6. Going live

1. Owner completes [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md)
2. Production env: `NEXT_PUBLIC_SITE_PREVIEW=false`, `SEND_CONFIRMATION_EMAIL=true`, final `NEXT_PUBLIC_SITE_URL`
3. Redeploy production
4. Submit each form once on the live site, and confirm the team emails and visitor confirmations arrive
5. Google Search Console: verify the domain and submit `/sitemap.xml`
6. Set up an uptime monitor on the home page (for example UptimeRobot's free plan) with email alerts

---

## 7. Running it

- **Logs:** Vercel → Project → Logs. Search by reference number when a visitor follows up.
- **Rollback:** Vercel → Deployments → previous deployment → **Promote to Production** (instant)
- **Weekly check:** send one test enquiry through the Contact form to confirm email delivery still works
- **Content changes:** edit `src/content/*` or `src/config/site.ts` in a pull request, check the preview URL, then merge
- **Key rotation:** if a key leaks, regenerate it in Resend or Cloudflare, update the Vercel env var, and redeploy
