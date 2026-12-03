# Decisions awaiting Dee's approval

Prices and terms checked 2026-12-03; confirm on the provider's page before buying.

## 1. Hosting — recommend Cloudflare (static assets on Workers/Pages)
The site is commercial, so Vercel's free Hobby plan, intended for non-commercial use, is the wrong fit; Vercel Pro lists developer seats at $20 per user/month. Cloudflare documents static asset requests as free and unlimited. Alternative: Vercel Pro, if Phase 2 uses Next.js server features and you prefer one platform.
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations
- https://vercel.com/docs/plans/hobby
- https://vercel.com/docs/limits/fair-use-guidelines (re-read the commercial-use wording; the fetched copy did not include it)

## 2. Domain email — recommend Zoho Mail Lite, `dee@denzelshato.com`
Listed by Capterra at $1 per user/month (billing term and regional price need confirming with Zoho). Alternative: Google Workspace if you want Google Calendar and Docs on the same identity, at higher cost. Set up SPF, DKIM, and DMARC. Confirm that you own `denzelshato.com` and can pay from Zimbabwe.
- https://www.capterra.com/p/174694/Zoho-Mail/pricing/

## 3. Booking — recommend Cal.com free plan
Its own comparison lists unlimited links, bookings, and calendar connections on the free plan, against one link and one calendar for Calendly free. That source is Cal.com's, so verify. One 30-minute "Introductory call", with UK and US Eastern windows. Link out; no embed. Email remains the primary contact.
- https://cal.com/blog/is-calendly-free

## 4. Content approvals
1. Headline "Software that knows when to hand off to a person." Alternative: "Custom software and automation, with the failure paths designed."
2. The three case-study decisions, rejected alternatives, and costs come from repository code and docs. Confirm they reflect your reasoning and that you can defend each in a call.
3. The repository shows audit-driven revisions. If AI tools or an external review contributed materially, decide how to describe your role. The copy currently says "design and development".
4. "Self-taught" in About: keep or remove.
5. Do you want availability hours for US and UK calls published?
6. Process promises "an agreed period for fixing launch issues" and a written scope: confirm you will offer both.
7. Keep the Gmail address until domain email works; keep or drop WhatsApp (dropped in this draft).
8. Are the Taskly and ChatFlow repositories public and clean enough to link? Check history for credentials.
9. Add live demo links? None are included, because none were verified.

## 5. Before launch (not Phase 2 design blockers)
- Capture the screenshots in `assets.md`.
- Verify AI Support Desk end to end; only then change its status line.
- Resolve profile-read rules in Taskly and ChatFlow before inviting anyone with real data.
- The older table in `ai-support-desk/docs/n8n-intake-workflow.md` disagrees with the code on partial coverage and routing; correct it.
