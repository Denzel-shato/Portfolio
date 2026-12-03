# Reply-trace storyboard

Source of truth: `Denzel-shato/ai-support-desk` @ `b38ae7c` (`n8n/code/*.js`, `n8n/ai-support-desk-automation.json`).
The intake workflow in that repo is documented as a **proposal**: partly exercised in a sandbox n8n with stubbed services, not verified live. The trace must be labelled accordingly.

On-page label (always visible): **"Simulation with synthetic requests. No email is sent or delivered."** Each outcome also carries the badge **"Simulation · no email is sent"**, headlines use "Would…", and the email block is headed **"Simulated email preview. Not sent."** Outcomes below describe what the code would route, not actual delivery.

## What the real pipeline does
1. Config check, input validation (name ≤100, email ≤254, message ≤5,000), rate limit. Refused requests stop here.
2. Visitor receives the "submitted" response.
3. Gemini classification (`gemini-3.1-flash-lite`): category, priority, sentiment, summary.
4. Active knowledge-base articles loaded; one Gemini evaluation (`gemini-3.6-flash`).
5. `Build ticket` (code) validates both outputs and decides routing; one ticket is written to Firestore.
6. `Prepare email fields` re-verifies the grounding independently.
7. `escalationStatus == "required"` → staff email only. Otherwise → templated customer email.

Auto-reply requires **all** of: priority exactly Low or Medium; classification and evaluation both valid; `kbStatus = covered` (partial is not enough); `escalationRequired = false`; no unsupported parts; cited article exists among active articles; every step locatable in that article (whole words, 12+ characters, at least half of the matched sentence); no links, domains, `@` or control characters in the emailed text.

Note: an older table in `docs/n8n-intake-workflow.md` allows `partially_covered` and says routing is priority only. The code is stricter; this storyboard follows the code.

## Interaction
- Three tabs (real buttons, `role="tablist"`, arrow keys): **Covered**, **Urgent**, **Unverifiable step**. Default: Covered.
- Each scenario shows four static rows: Request → Model proposes → Code checks → Simulated outcome. On tab change, checks and outcome step in (see `art-direction.md`; none under `prefers-reduced-motion`). No autoplay, no typing effect.
- Without JavaScript, all three render stacked.
- Mobile: tabs become a full-width segmented row; rows stack; the outcome is never below a horizontal scroll.

## Scenarios (synthetic; verify with `node docs/phase-1/trace-check.cjs <path-to-ai-support-desk>`)

### 1. Covered — automatic reply
- Request (Avery): "The password reset email never arrived."
- Model proposes: Low · Question · covered · article "Password reset email has not arrived" · 2 steps.
- Code checks: priority eligible ✓ · fully covered ✓ · article found ✓ · both sentences in article ✓ · no links or addresses ✓
- Simulated outcome: `escalationStatus: not_required`. Would send the customer email "We've received your support request":
  > Hello Avery, … We found guidance in our knowledge base that may help with your request.
  > Article: Password reset email has not arrived
  > 1. Check your spam or junk folder for the reset message.
  > 2. Wait five minutes before requesting another reset email.
  > These steps are general guidance and may not resolve your issue.
- Caveat (stated in the case study; the homepage links to it): "Wording is verified. Whether it is the right article is not."

### 2. Urgent — escalation
- Request (Jordan): "Nobody on our team can sign in since this morning."
- Model proposes: Urgent · Bug · not covered.
- Code checks: priority is Urgent → human review (this alone is sufficient).
- Simulated outcome: `escalationStatus: required`, reason "High-priority ticket requires faster attention". Would email staff. **The customer would get no email** until an agent approves a reply in the dashboard.

### 3. Unverifiable step — escalation
- Request (Sam): "My CSV export is stuck on Preparing."
- Model proposes: Medium · Bug · covered · step "Clear your browser cache and start the export again."
- Article actually says: "Refresh the reports page and start the export again."
- Code checks: priority eligible ✓ · article found ✓ · step in article ✗ (`step_not_in_article`)
- Simulated outcome: `escalationStatus: required`. Would email staff and keep the model prose as an editable draft; no customer email.
