# Screenshot inventory and capture requirements

**Current state: no product screenshots are available.** The three repositories (checked 2026-12-03) contain only icons and UI artwork, and dependencies could not be installed in Phase 1 to run the apps. Mockups show clearly labeled empty plates. Nothing has been fabricated.

## Rules for every capture
- Fictional data only, using the reply-trace names (Avery, Jordan, Sam) and `@example.com` addresses.
- No real emails, phone numbers, photos, API keys, tokens, project IDs, URLs with IDs, browser profile, bookmarks, or notifications.
- Use an isolated demo Firebase project. Never publish reusable credentials.
- Record date and commit for each file. PNG at 2x; export AVIF/WebP in Phase 2.
- Check the corners and any avatar or address bar before approving.

## Required captures
| ID | Project | Screen | Desktop | Mobile | Priority |
|---|---|---|---|---|---|
| SD-01 | Support Desk | Ticket detail, scenario 3: blocked reply, reason, editable draft | 1440×900 | 390×640 crop of reason + draft | Required |
| SD-02 | Support Desk | Escalations list with all three scenarios | 1440×900 | 390×520 | Required |
| SD-03 | Support Desk | Knowledge-base article used in scenario 1 | 1440×900 | 390×520 | Required |
| SD-04 | Support Desk | Delivery-unknown state on a ticket | 960×640 | 390×420 | Useful |
| SD-05 | Support Desk | Acknowledgement email from an isolated test run | 700×900 | 390×640 | Only if actually sent in a test |
| TK-01 | Taskly | Agency project detail | 1440×900 | 390×640 | Required |
| TK-02 | Taskly | Invoice with line items and status | 1440×900 | 390×520 | Required |
| TK-03 | Taskly | Client view of same project | 1440×900 | 390×640 | Useful |
| CF-01 | ChatFlow | Conversation with read receipt, two fictional users | 390×844 | same | Required |
| CF-02 | ChatFlow | Incoming call state | 390×844 | same | Required; verify the flow works first |
| CF-03 | ChatFlow | Call history | 390×844 | same | Useful |

Do not capture the Taskly notification bell as a working feature, or imply complete PDF export.
Article text for scenarios must contain no links, domains, or `@`, or the grounding check will refuse it.

## Other assets
- Fonts: Google Fonts in mockups; self-host in Phase 2.
- `og-image.png` is interim; replace in Phase 2 with a type-only image in these tokens.
- No portrait is planned.
