# Website and case-study copy

Status: final draft for Dee's approval. American English. Items that depend on a decision are listed in `decisions.md`; the text itself has no placeholders.

## Global
- Title: Denzel Shato — Software Developer & Automation Consultant
- Meta description: I design and build custom software, automations, and integrations for founders, SaaS companies, and development agencies.
- Navigation: Work · Services · Process · About · Contact
- Wordmark: Denzel Shato
- Footer: Denzel Shato · Harare, Zimbabwe · GitHub · Email

## Homepage

### 1. Opening
- Kicker: Independent software developer and automation consultant
- H1: Software that knows when to hand off to a person.
- Standfirst: I'm Denzel Shato. I design and build custom software, automations, and integrations for founders, SaaS companies, and development agencies. The work below is shown working, with its limits written down.
- Primary action: Discuss a project
- Secondary action: Read the AI Support Desk case study

### 2. Reply trace
- H2: Follow one request through the system.
- Intro: In AI Support Desk, a language model proposes. Ordinary code decides what, if anything, reaches the customer.
- Label: Illustrative trace. Synthetic requests, run through the routing rules in the repository. Not live traffic.
- Row labels: Request · Model proposes · Code checks · Outcome
- Tabs and content: see `reply-trace.md`.
- Outcome headlines: "Sent from the article's own sentences." / "Held for a person. The customer receives nothing yet." / "Blocked. The step isn't in the article."
- Caveat: The check verifies wording, not relevance. A model could still choose the wrong article, and the customer would receive real but unhelpful guidance.

### 3. AI Support Desk
- Label: 01 · Self-initiated project
- H2: AI Support Desk
- Standfirst: A support intake pipeline and operator dashboard that automates only what it can check.
- Body: A request arrives through a form. Gemini classifies it and compares it with a staff-written knowledge base. Low and medium priority requests can receive an automatic reply, but only when every proposed step can be found in the cited article. Everything else goes to a person.
- Point 1 — The model never writes the automatic email. It is assembled from a fixed template and the article's sentences.
- Point 2 — Failures keep the request. If classification or evaluation fails, the original submission is stored for manual handling.
- Point 3 — Uncertain delivery stays uncertain. A timeout is recorded as unknown, not failed, so it isn't blindly resent.
- Stack line: Next.js · TypeScript · Firestore · n8n · Gemini · Gmail
- Status: Not verified as a live deployment. The workflow files are proposals checked by automated tests and a partial sandbox run.
- Action: Read the case study

### 4. Taskly
- Label: 02 · Self-initiated project
- H2: Taskly
- Standfirst: Client and project management for agencies, with separate views for the agency and the client.
- Body: Taskly brings client relationships, projects, invoices, notes, and conversations into one workspace. A relationship record links each agency to each client, and invoice numbers come from a transaction-backed counter. Overdue is worked out from the record rather than stored as a status.
- Engineering note: Invoice status is stored as draft, sent, or paid, and the security rules restrict how it can change.
- Known limits: Any signed-in user can currently read user profiles. Standalone invoice viewing, PDF download, and export are incomplete. There are no automated tests.
- Action: View the source

### 5. ChatFlow
- Label: 03 · Self-initiated project
- H2: ChatFlow
- Standfirst: Private two-person messaging with read receipts, typing indicators, and voice and video calls.
- Body: Firestore rules limit each conversation to its two participants. A message can only be created under the sender's own identity, and a reader can add only their own read receipt. Call records live in Firestore; the media session runs through Agora.
- Engineering note: Caller and callee are allowed to set different call statuses. That restricts roles, but it is not a complete state machine.
- Known limits: Any signed-in user can read user profiles. There are no automated tests, and I have not verified a clean build or the deployed rules.
- Action: View the source

### 6. Services
- H2: What I can take on.
- Custom software and SaaS — Web applications, client portals, dashboards, and internal tools, scoped to a first version that can be used and judged.
- AI and workflow automation — Automations with explicit rules for what runs alone, what waits for approval, and what happens when a step fails.
- Product and UX consulting — A review of a product or flow, followed by a prioritized list of what to change and why.
- API and systems integration — Connections between services and business tools, with attention to retries, duplicates, and partial failure.
- Agency line: Development agencies can bring me in for a defined piece of a larger build.

### 7. Working together
- H2: How a project runs.
- 01 Introductory call — We talk through the problem, who it affects, and whether I'm the right person for it.
- 02 Written scope — Before building, you get what will be built, what won't, the main risks, and a timeline.
- 03 Build in reviewable steps — You see working software as it develops and can redirect early.
- 04 Handover — You receive the code, setup notes, known limitations, and an agreed period for fixing launch issues.

### 8. About and contact
- H2: About
- Body: I'm Denzel Shato, also known as Dee, a self-taught developer working independently from Harare, Zimbabwe. I mostly build with Next.js, React, TypeScript, and Firebase. I care about the unglamorous parts: permissions, failure paths, and saying plainly what hasn't been tested.
- Time zones: Harare is UTC+2, one or two hours ahead of the UK and six or seven ahead of New York.
- Contact H2: Tell me what needs to work.
- Contact body: Send a few lines about the problem, who uses the system, and your timing. Please leave out passwords and customer data.
- Action: Email me — shatongonidzashe8@gmail.com
- Secondary: GitHub — github.com/Denzel-shato

## Case study: AI Support Desk

### 1. Project summary
- Kicker: Case study · Self-initiated project
- H1: AI Support Desk
- Standfirst: Automating the replies that can be checked, and handing the rest to a person.
- Facts: Role — design and development. Parts — intake workflow, operator dashboard, send workflow. Stack — Next.js, TypeScript, Firestore, n8n, Gemini, Gmail. Status — not verified as a live deployment.

### 2. Problem
Support requests arrive unsorted. Some match an answer the team has already written; others are urgent or unfamiliar. A language model can sort and draft quickly, but its output can be wrong, malformed, or steered by whatever a stranger typed into the form. The question I designed around was not how to generate a reply. It was when a reply can leave without anyone reading it.

### 3. Constraints
- The form is public, so every field is untrusted.
- Model calls, database reads, and email can each fail on their own.
- An email cannot be recalled, and a timeout doesn't reveal whether it was sent.
- The workflow runs in n8n, where much of the logic lives in code nodes.
- The dashboard uses one shared administrator account.

### 4. Three engineering decisions

#### Code, not the model, writes the automatic reply
Only low and medium priority requests qualify. The evaluation must say the issue is fully covered, ask for no escalation, and leave nothing unsupported. Each proposed step must then be located inside the cited article, and the email uses the article's sentence. A second node repeats the check before sending.

Rejected: sending the model's response whenever its own output said the issue was covered. That would let a manipulated model send text or links of a stranger's choosing from the support mailbox.

Cost: paraphrased or merged steps are refused, and any article containing a link goes to a person. More tickets need review.

#### "Unknown" is a delivery state
When an agent sends a reply, the dashboard claims the ticket in a transaction and the workflow claims the attempt before calling Gmail. Only an explicit "sent" counts as delivered. A clear rejection is a failure. A timeout or server error is recorded as unknown.

Rejected: treating every error as failed and retrying. If the first email had left, the customer would receive it twice.

Cost: an agent sometimes has to check the mailbox and decide.

#### Rate limits are claimed, not counted
Each allowed submission creates a numbered slot document in Firestore. Creation fails if the slot exists, so simultaneous requests cannot take the same one. Per-source and per-email limits are claimed before the global limit, and refused requests release what they held.

Rejected: reading a counter and then writing it, which concurrent requests can race past. I also rejected letting requests through by default when the limiter is unavailable; they are refused and staff are alerted, with a cap on those alerts.

Cost: more database operations, and a database problem can turn away legitimate visitors.

### 5. Failure handling
| What goes wrong | What happens |
|---|---|
| The submission is invalid | It stops before any model, ticket, or customer email. |
| Classification fails or returns invalid values | The submission is stored for manual handling. No priority or reply is invented. |
| The knowledge base can't be read or is empty | The request is escalated and the model's reply is not sent. |
| A proposed step isn't in the article | The automatic reply is blocked and the model's text is kept as a draft. |
| The same message is submitted twice within the same clock hour | A deterministic ticket ID prevents a second ticket. A repeat across the hour boundary can still get through. |
| Sending times out | Delivery is marked unknown and the same attempt cannot send again. |

One failure sits outside the workflow's reach: if a required n8n credential is missing or unusable, the run can stop before any ticket is saved. It needs external alerting and healthy credentials.

### 6. Verification and limitations
The repository includes automated tests that run the workflow's code nodes and dashboard logic. Parts of the intake and send workflows were also exercised in a temporary local n8n 2.47.7 with external services stubbed or given invalid credentials.

Not verified: real Gemini, Firestore, and Gmail behavior end to end; the public form over real HTTP; delivery; and the current live deployment.

Known limitations:
- A model can still choose the wrong real article, and nobody reviews an automatic reply.
- Submitted email addresses aren't verified, so someone could trigger a templated message to a third party.
- There is no CAPTCHA or other bot detection.
- Manipulated input can still distort classification and summaries.
- Anyone who can edit the knowledge base can change what is sent.
- IP-based limiting depends on a correctly configured proxy.
- The shared account has no multi-factor authentication or server-side session revocation.

### 7. What I would improve next
1. Run the end-to-end checklist against isolated test services and record the results.
2. Measure classification and article selection on a labeled synthetic set before trusting automatic replies.
3. Confirm email ownership before replying automatically.
4. Add bot protection at the edge.
5. Give each operator an account with multi-factor authentication.

### 8. Call to action
- H2: Have a workflow that shouldn't guess?
- Body: I can help decide what to automate, what a person should approve, and what happens when something fails.
- Action: Discuss your workflow
- Secondary: View the repository
