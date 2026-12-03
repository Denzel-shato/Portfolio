# Screenshot inventory and capture requirements

**Current state (2026-12-03): 33 genuine synthetic-data captures completed across the three applications; 24 selected lossless WebP assets are committed in `captures/` (22 uncropped views and two escalation-reason crops).** See `captures/README.md` for the editorial mapping and `captures/manifest.json` for exact source commits, timestamps, dimensions, crop bounds and checksums. The mockups have not yet been updated. Capture workflows used isolated synthetic API responses (Support Desk) or local Firebase emulators (Taskly and ChatFlow); no production data was accessed. These are not live delivery, connected-call or production security tests.

## Rules for every capture
- Fictional data only, using the reply-trace names (Avery, Jordan, Sam) and `@example.com` addresses.
- No real emails, phone numbers, photos, API keys, tokens, project IDs, URLs with IDs, browser profile, bookmarks, or notifications.
- Use an isolated demo Firebase project. Never publish reusable credentials.
- Record date and commit for each file. PNG originals at 2x; selected lossless WebP exports are already prepared for the mockups.
- Check the corners and any avatar or address bar before approving.

## Required captures
| ID | Project | Screen | Desktop | Mobile | Priority |
|---|---|---|---|---|---|
| SD-00 | Support Desk | Dashboard overview | 1440×900 | 390×844 | Homepage candidate |
| SD-01 | Support Desk | Ticket detail, scenario 3: blocked reply, reason, editable draft | 1440×900 | 390×640 crop of reason + draft | Required |
| SD-02 | Support Desk | Escalations list with the escalated scenarios only; the covered case is not escalated | 1440×900 | 390×844 metrics-only capture; list crop not captured | Required |
| SD-03 | Support Desk | Knowledge-base article used in scenario 1 | 1440×900 | 390×520 | Required |
| SD-04 | Support Desk | Delivery-unknown state on a ticket | 960×640 | 390×420 | Useful |
| SD-05 | Support Desk | Acknowledgement email from an isolated test run | 700×900 | 390×640 | Only if actually sent in a test |
| TK-00 | Taskly | Agency dashboard | 1440×900 | 390×844 | Homepage candidate |
| TK-01 | Taskly | Agency project detail | 1440×900 | 390×640 | Required |
| TK-02 | Taskly | Invoice with line items and status | 1440×900 | 390×520 | Required |
| TK-03 | Taskly | Client dashboard (includes the same project; not a dedicated project detail) | 1440×900 | 390×640 | Useful |
| CF-01 | ChatFlow | Conversation with read receipt, two fictional users | 390×844 | same | Required |
| CF-02 | ChatFlow | Incoming call state | 390×844 | same | Required; incoming event simulated; live call flow not verified |
| CF-03 | ChatFlow | Call history | 390×844 | same | Useful |

The listed dimensions were original capture/crop targets; actual delivered sizes are in the manifest. SD-01 has distinct draft and escalation-reason images rather than a fabricated composite. SD-05 remains unavailable because no email was sent. Taskly and ChatFlow mobile images are emulator-backed app renders, not physical-device tests.

Do not capture the Taskly notification bell as a working feature, or imply complete PDF export.
Article text for scenarios must contain no links, domains, or `@`, or the grounding check will refuse it.

## Other assets
- Fonts: Google Fonts in mockups; self-host in Phase 2.
- `og-image.png` is interim; replace in Phase 2 with a type-only image in these tokens.
- No portrait is planned.
