# Flagship evidence register — Phase 0

Status: 2026-12-03. Internal preparation for case studies; not public-facing marketing copy. All three are self-initiated projects unless the owner supplies evidence of a client engagement. Do not invent business outcomes, customer adoption, performance metrics, testimonials or rejected design alternatives.

## AI Support Desk

- Repository: https://github.com/Denzel-shato/ai-support-desk
- Architecture: n8n intake and evaluation, Gemini, Firestore, Next.js operator dashboard and Gmail response workflow. Repository documents deployment configuration, rescue paths, resolution/reopening and pagination.
- Evidence to capture: dashboard overview, ticket detail, knowledge base, approval and escalation. Use fictional demo data. Capture a covered automatic acknowledgement and an unsupported/high-priority escalation with actual routing evidence.
- Automated tests: 371/371 reported by Claude after installing dependencies; not rerun for these documentation changes.
- Operational status: owner reports self-hosted migration; current workflow revisions and end-to-end execution not independently verified. See the support desk's dated n8n verification checklist.
- Claim boundary: automatic troubleshooting sentences are selected from staff-authored articles. Classification and article selection can still be wrong. Avoid claims of zero hallucinations or guaranteed delivery.

## Taskly

- Repository: https://github.com/Denzel-shato/taskly
- Evidence: README documents agency/client roles, linked relationship records, projects, invoice line items and transaction-backed invoice counter, messages and notes.
- Suggested case-study decisions: different agency/client views; relationship-based data access; invoice numbering and status constraints.
- Limits: authenticated users can read other user profiles under the documented rules. Verify deployed rules and improve isolation before sharing accounts that contain personal data. Notification bell is cosmetic according to Claude's code inspection. PDF download coverage is incomplete according to the audit; do not promise full PDF export.
- Verification: Claude reported typecheck passing, lint errors/warnings, no automated tests, and build blocked by external font fetching in its environment. Not independently rerun.
- Capture: agency workspace, client view, invoice and project detail with fictional records. Verify flows before recording.

## ChatFlow

- Repository: https://github.com/Denzel-shato/Chatflow-
- Evidence: README documents participant-scoped chatrooms, sender-matched message creation, per-user read receipts, role-constrained call status updates, call history and Agora media sessions.
- Suggested case-study decisions: participant access; constrained read receipt updates; separation of media sessions and call metadata.
- Limits: documented profile reads are allowed to any authenticated user. Do not expose reusable shared credentials; disable/rotate existing accounts and use isolated demo data. Realtime Database presence and production rule deployment are unverified. Role-constrained call status values do not alone establish a complete transition state machine.
- Verification: Claude reported clean clone build failure, missing dependencies, deprecated TypeScript configuration, lint issues, no automated tests. Not independently rerun.
- Capture: two fictional participants, message/read receipt and call sequence; verify on mobile and desktop. Do not claim HD quality, delivery status, zero lag or measured reliability without evidence.

## Before case-study publication

Record actual screenshot captures and test results with a date and project commit. Confirm the owner's reasons for each design decision and alternatives considered. Keep identifying data, authentication secrets, production workflow exports and private customer records out of captures and documentation.
