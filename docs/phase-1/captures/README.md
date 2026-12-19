# Portfolio product imagery

All images are genuine browser renders of the applications using fictional data in isolated capture environments. No production data was used. `manifest.json` records each original PNG, source repository, capture commit/run/artifact, timestamp, dimensions, SHA-256 and crop bounds. The WebP exports are lossless and retain original pixel dimensions except for the two explicitly named escalation-reason crops. Do not describe these screenshots as live email delivery, a live Agora call, or production security verification.

## Editorial selection

| Section | Desktop | Mobile |
|---|---|---|
| AI Support Desk overview | `SD-00-overview-desktop.webp` | `SD-00-overview-mobile.webp` |
| Blocked reply / editable draft | `SD-01-blocked-reply-desktop.webp` | `SD-01-blocked-reply-mobile-detail.webp` |
| Why automatic guidance was blocked (separate detail) | `SD-01-escalation-reason-desktop-crop.webp` | `SD-01-escalation-reason-mobile-crop.webp` |
| Escalations | `SD-02-escalations-desktop.webp` | `SD-02-escalations-mobile.webp` (metrics only) |
| Knowledge base | `SD-03-knowledge-desktop.webp` | `SD-03-knowledge-mobile-detail.webp` |
| Uncertain delivery / reconciliation | `SD-04-delivery-unknown-desktop.webp` | `SD-04-delivery-unknown-mobile-detail.webp` |
| Northline morning briefing | `NL-00-overview-desktop.webp` | same (not cropped) |
| Northline live voice assistant | `NL-01-live-desktop.webp` | same (not cropped) |
| Taskly agency dashboard | `TK-00-agency-overview-desktop.webp` | `TK-00-agency-overview-mobile.webp` |
| Taskly project | `TK-01-project-desktop.webp` | `TK-01-project-mobile.webp` |
| Taskly invoice | `TK-02-invoice-desktop.webp` | `TK-02-invoice-mobile.webp` |
| Taskly client dashboard | `TK-03-client-portal-desktop.webp` | `TK-03-client-portal-mobile.webp` |
| ChatFlow conversation | `CF-01-conversation-desktop.webp` | `CF-01-conversation-mobile.webp` |
| ChatFlow incoming call | `CF-02-incoming-call-mobile.webp` | same |
| ChatFlow call history | `CF-03-call-history-mobile.webp` | same |

## Integration notes

- Homepage: lead with AI Support Desk overview, support it with blocked-reply evidence; Taskly project detail or agency overview; ChatFlow conversation + incoming-call mobile pair. Follow the approved editorial art direction rather than a screenshot gallery.
- AI Support Desk case study: show the editable draft and separate reason crop alongside the corresponding decision, plus the knowledge article and escalation list. The fully covered Avery scenario is not an escalation. The mobile escalation capture shows aggregate metrics rather than the list; caption it accordingly. The simulated incoming call does not demonstrate a connected call.
- All captions must identify demo data; alt text should describe the actual view. Avoid distorting/cropping important controls, invented features or device chrome. Use native aspect ratios and separate mobile compositions; prefer readable details to a squeezed desktop image. Use relative WebP paths from `mockups/` (`../captures/…`). Set width/height, lazy-load below-fold imagery, and avoid loading all 24 on the homepage.
- The Taskly client capture is its client dashboard, not a dedicated project-detail view. Do not claim cosmetic controls or incomplete PDF functionality work.
- No email screenshot exists (no email was sent). Physical-device and live-service tests remain separate. Phase 1 approval still pending.

## Regeneration

With the three original capture directories available, run `python docs/phase-1/tools/prepare_assets.py --source <parent-directory> --output docs/phase-1/captures` with Pillow 12.3.0. The script refuses incomplete or mismatched manifests and checks lossless pixel equality. Never regenerate from production accounts.
