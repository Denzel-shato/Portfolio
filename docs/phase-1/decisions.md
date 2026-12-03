# Decisions

## Approved by Dee, 2026-12-03
| Topic | Decision | Still to set up (before launch) |
|---|---|---|
| Hosting | Cloudflare | Account and project; no deployment in Phase 1 |
| Domain email | Zoho Mail, `hello@denzelshato.com` | Create mailbox, SPF, DKIM, DMARC, test send and receive. The mockups already show the address, so it must work before publishing |
| Booking | Cal.com | Create the account and event type, then supply the real URL. No booking link or availability is shown until then |
| Pricing | Hidden | — |
| WhatsApp | Secondary to email (`wa.me/263788687437`, from the current site) | — |
| About | "Self-taught" removed; no availability or time-zone overlap claims | — |

Reference links (checked 2026-12-03; confirm terms before buying):
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations
- https://www.capterra.com/p/174694/Zoho-Mail/pricing/
- https://cal.com/blog/is-calendly-free

## Awaiting approval
1. Headline: "Software, SaaS, and automation for work that has to hold up."
2. The three case-study decisions, rejected alternatives, and costs come from repository code and docs. Confirm they reflect your reasoning and that you can defend each in a call.
3. If AI tools or an external review contributed materially to AI Support Desk, decide how to describe your role. The copy says "design and development".
4. Process promises a written scope and "an agreed period for fixing launch issues": confirm you will offer both.
5. Taskly "In development": confirm that status.
6. Are the Taskly and ChatFlow repositories public and clean enough to link? Check history for credentials.
7. Taskly and ChatFlow detailed caveats are kept in `copy.md` project notes; their case studies do not exist yet. The homepage keeps a short status line for each.

## Before launch (not Phase 2 design blockers)
- Capture the screenshots in `assets.md`.
- Verify AI Support Desk end to end; only then change its status line.
- Resolve profile-read rules in Taskly and ChatFlow before inviting anyone with real data.
- The older table in `ai-support-desk/docs/n8n-intake-workflow.md` disagrees with the code on partial coverage and routing; correct it.
