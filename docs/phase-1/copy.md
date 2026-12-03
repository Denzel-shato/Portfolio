# Website and case-study copy

Status: final draft for Dee's approval. American English. Items that depend on a decision are listed in `decisions.md`; the text itself has no placeholders.

## Global
- Title: Denzel Shato — Software, SaaS & Automation Consultant
- Meta description: Custom software, SaaS products, automation, and integrations for founders, SaaS companies, and development agencies.
- Navigation: Work · Services · Process · About · Contact
- Wordmark: Denzel Shato
- Footer: Denzel Shato · Harare, Zimbabwe · Email · WhatsApp · GitHub

## Homepage

### 1. Opening
- Kicker: Independent software developer and automation consultant
- H1: Software, SaaS, and automation for work that *has to hold up.*
- Standfirst: I'm Denzel Shato. I help founders, SaaS companies, and development agencies turn a rough process or product idea into software people can use: scoped clearly, built carefully, and handed over properly.
- Primary action: Discuss a project
- Secondary action: See the work
- Index: Build — SaaS products and internal tools · Automate — workflows with human control · Connect — APIs and business systems

### 2. Reply trace
- H2: Watch the system decide.
- Intro: Good automation knows its boundaries. Pick a request and see what AI Support Desk would automate and what it would hand to a person.
- Label: Simulation with synthetic requests. No email is sent or delivered.
- Row labels: Request · Model proposes · Code checks · Simulated outcome
- Tabs and content: see `reply-trace.md`.
- Outcome headlines: "Would reply, using the article's own sentences." / "Would hold this for a person." / "Would block the reply: that step isn't in the article."
- Email preview label: Simulated email preview. Not sent.
- Case study link: How the checks work, and where they stop

### 3. AI Support Desk
- Label: 01 · Self-initiated project
- H2: AI Support Desk
- Standfirst: Faster handling for answerable requests, with people in charge of the rest.
- Body: A support pipeline and operator dashboard that sorts incoming requests, matches them to your team's own articles, and prepares the next action. Automation gets a narrow, checkable job. Urgent and uncertain cases go to a person.
- Point 1 — Your words, not improvised ones. Automatic replies are built from staff-written sentences.
- Point 2 — Nothing quietly dropped by a model failure. An accepted request is saved for manual handling.
- Point 3 — A clear queue for judgment calls. Reviewers see why a ticket was held.
- Status: Self-initiated build, not yet verified in live operation.
- Action: Read the case study

### 4. Taskly
- Label: 02 · Self-initiated project
- H2: Taskly
- Standfirst: One workspace for an agency and its clients.
- Body: Projects, invoices, notes, and conversations sit around the client relationship, with separate views for each side. It shows how I approach SaaS: roles, data relationships, and everyday workflows designed together.
- Status: In development. PDF export and stricter profile privacy are still to be finished.
- Action: View the source

### 5. ChatFlow
- Label: 03 · Self-initiated project
- H2: ChatFlow
- Standfirst: Conversations, read receipts, and calls in one focused product.
- Body: A two-person messaging app with typing indicators, voice and video calling, and call history. It is a study in real-time interaction and in deciding exactly who may change what.
- Status: Project build. Profile privacy needs tightening, and release checks are outstanding, before real-world use.
- Action: View the source

### 6. Services
- H2: Bring me the messy part.
- Custom software and SaaS — A first product, client portal, dashboard, or internal tool, scoped to something you can put in front of users and judge.
- AI and workflow automation — Take repetitive handling off your team while keeping approval where judgment matters.
- Product and UX consulting — A clear-eyed review of a product or flow, with a prioritized list of what to change and why.
- API and systems integration — Make your tools pass work to each other, with a plan for retries, duplicates, and failures.
- Agency line: Development agencies can bring me in for a defined piece of a larger build.

### 7. Working together
- H2: From rough problem to clean handover.
- 01 Talk it through — The problem, who it affects, and whether I'm the right person.
- 02 Agree the scope — What will be built, what won't, the main risks, and a timeline, in writing.
- 03 Review working software — You see progress you can try and redirect early.
- 04 Take it over — Code, setup notes, known limitations, and an agreed period for fixing launch issues.

### 8. About and contact
- H2: About
- Body: I'm Denzel Shato, also known as Dee, an independent developer based in Harare, Zimbabwe. I like the point where product thinking meets engineering: making the common path simple and deciding what happens when it isn't. I mostly build with Next.js, React, TypeScript, and Firebase.
- Contact H2: Have something that needs to work?
- Contact body: Send a few lines about the problem, who uses the system, and your timing. Please leave out passwords and customer data.
- Primary: Email me — hello@denzelshato.com
- Secondary: WhatsApp — wa.me/263788687437
- Tertiary: GitHub — github.com/Denzel-shato

## Project notes: detailed caveats (for the Taskly and ChatFlow case studies; not homepage copy)
- Taskly: any signed-in user can read user profiles; standalone invoice viewing, PDF download, and export are incomplete; no automated tests; invoice status is stored as draft, sent, or paid.
- ChatFlow: any signed-in user can read user profiles; no automated tests; clean build and deployed rules not verified; role-restricted call statuses are not a complete state machine.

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
- Contact: hello@denzelshato.com
