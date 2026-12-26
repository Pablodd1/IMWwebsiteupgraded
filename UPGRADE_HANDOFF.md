# AI Developer Upgrade Handoff — Innovative Medical Wellness (IMW / ExoMind)

## What Was Changed (Branch: `master`, Commit `9814f1c`)
- **Updated `app/robots.js`**: Removed `Disallow: /_next/` so Googlebot and AI bots can render Next.js assets properly.
- **Updated `app/[lang]/layout.js`**: Removed 16 non-standard/invented AI meta tags (`claude:instructions`, `openai:*`, etc.); kept standard Schema.org JSON-LD, canonicals, and `/llms.txt`.
- **Updated `app/components/MarketingAndAnalyticsScripts.jsx`**: Hardened Meta Pixel with `fbq('set', 'autoConfig', false, ...)` + Limited Data Use (`LDU`) for healthcare privacy, and added optional Umami analytics hook.

## Live Test Verification
- `https://innovativemedicalwellness.com`: HTTP `200`, `robots.txt` `200` (`/_next/` unblocked), `llms.txt` `200`.

## Developer Actions Needed
- To activate privacy-first HIPAA-safe analytics, create a website in Railway Umami (`https://umami-production-92f6d421.up.railway.app`) and set `NEXT_PUBLIC_UMAMI_SCRIPT_URL=https://umami-production-92f6d421.up.railway.app/script.js` and `NEXT_PUBLIC_UMAMI_WEBSITE_ID=<id>` in Vercel.

## Front desk assistant rebuild (see AGENTS.md and docs/BOT_GUIDE.md)
The chat widget was rebuilt as a multi-channel assistant (website chat, SMS, Twilio phone via Grok voice, embeddable script). Start with `AGENTS.md`.


---

## Coordinated Portfolio Sync (`2026-12-26T20:59Z`) — Do Not Duplicate Work

- **Code State:** Clean at `94dde7c` (disposable/dotted-gmail recipient filter added to `app/server/submitform/email.js`; SEO/robots clean).
- **Portfolio Context:** Active outbound/email work is isolated to **AI Dynamics** (`\AIDP_Wave1_Mon_Dec28`, Dec 28 9:30 AM), **HotelRateIntel** (`\HotelRateIntel_Campaign_Wave`, Dec 27 8:30 AM; overnight calls `Disabled`), and **MBMB** (`24` clean MBMB-only leads ready, zero sends yet). Do **not** route IMW/ExoMind patient leads into cold B2B email lists or Brevo (closed/banned).
- **Daily Read-Only Monitor:** `\Portfolio_4Brand_Monitor` (`Daily 8:00 AM ET`, hosted in `ai-dynamics-v2-gitrepo/scripts/portfolio-monitor.py`).
- **Pending for IMW:** Umami privacy-first analytics env vars in Vercel (optional) and confirm Search Console indexing validation status.
