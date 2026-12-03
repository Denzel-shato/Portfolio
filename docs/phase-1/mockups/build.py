import base64,pathlib
# Regenerates the mockups. FONTS_DIR holds unpacked @fontsource tarballs (see HANDOFF.md).
import os
S=pathlib.Path(os.environ.get('FONTS_DIR','fonts')); OUT=pathlib.Path(__file__).resolve().parent
def face(fam,path,w,style='normal'):
    d=base64.b64encode((S/path).read_bytes()).decode()
    return f"@font-face{{font-family:'{fam}';src:url(data:font/woff2;base64,{d}) format('woff2');font-weight:{w};font-style:{style}}}"
fs='fontsource-variable-schibsted-grotesk-5.3.0/package/files/schibsted-grotesk-latin-wght-normal.woff2'
fn='fontsource-variable-newsreader-5.3.0/package/files/newsreader-latin-wght-normal.woff2'
fm='fontsource-ibm-plex-mono-5.3.0/package/files/ibm-plex-mono-latin-400-normal.woff2'
FONTS=face('SG',fs,'400 900')+face('NR',fn,'200 800')+face('PM',fm,'400')
CSS="""
:root{--paper:#F4F5F3;--white:#FFF;--ink:#121415;--sec:#4F5557;--blue:#1F35B8;--rule:#D5D8D5}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--paper);color:var(--ink);font:400 17px/27px SG,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:var(--blue);text-underline-offset:4px;text-decoration-thickness:1px}
:focus-visible{outline:2px solid var(--blue);outline-offset:3px}
code{font:400 13px/20px PM,ui-monospace,monospace}
.wrap{max-width:1440px;margin:0 auto;padding:0 80px}
.g{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px}
.side{grid-column:1/4}.main{grid-column:4/13}.full{grid-column:1/13}
.note{background:var(--ink);color:#fff;font-size:12px;line-height:18px;text-align:center;padding:6px 16px}
header .wrap{display:flex;justify-content:space-between;align-items:center;height:88px;border-bottom:1px solid var(--rule)}
.mark{font-weight:600;color:var(--ink);text-decoration:none;display:inline-flex;align-items:center;min-height:44px}
nav{display:flex;gap:36px}nav a,details a{color:var(--ink);text-decoration:none;font-size:15px;min-height:44px;display:flex;align-items:center}
details{display:none}
.label{font-size:13px;line-height:18px;font-weight:600;color:var(--sec)}
section{padding:128px 0}
.open{border-top:1px solid var(--ink);padding-top:24px}
h1{font-size:96px;line-height:96px;letter-spacing:-.035em;font-weight:500}
h2{font-size:52px;line-height:56px;letter-spacing:-.025em;font-weight:500;text-wrap:balance}
h3{font-size:26px;line-height:32px;letter-spacing:-.01em;font-weight:600}
.lead{font-size:22px;line-height:32px;color:var(--sec);max-width:34em}
.stack>*+*{margin-top:24px}
.actions{display:flex;gap:32px;align-items:center;flex-wrap:wrap}
.btn{background:var(--ink);color:#fff;text-decoration:none;padding:0 24px;min-height:52px;display:inline-flex;align-items:center;border-radius:2px;font-weight:500}
.more{min-height:44px;display:inline-flex;align-items:center}
.hero{padding:112px 0 96px}.hero h1{max-width:11.5em}
.plate{background:var(--white);border:1px solid var(--rule);border-radius:2px}
/* trace */
.trace{padding:0 0 0}
.tabs{display:flex;border-bottom:1px solid var(--ink)}
.tabs button{font:500 15px SG,sans-serif;background:none;border:0;border-bottom:3px solid transparent;color:var(--sec);padding:0 28px;min-height:60px;cursor:pointer}
.tabs button[aria-selected=true]{color:var(--ink);border-bottom-color:var(--blue)}
.row{display:grid;grid-template-columns:240px 1fr;gap:24px;padding:24px 32px;border-bottom:1px solid var(--rule)}
.row:last-child{border:0}
.quote{font:400 28px/38px NR,Georgia,serif}
.checks{list-style:none}.checks li{display:flex;justify-content:space-between;gap:16px;padding:6px 0;border-bottom:1px dotted var(--rule)}.checks li:last-child{border:0}
.checks b{font-weight:600;white-space:nowrap}.fail{color:var(--blue)}
.outcome h3{color:var(--blue);margin-bottom:8px}
.mail{margin-top:16px;border-left:2px solid var(--blue);padding-left:20px;font:400 19px/29px NR,Georgia,serif}
.mail ol{margin:8px 0 8px 20px}
.caveat{margin-top:16px;color:var(--sec);font-size:15px;line-height:23px}
/* capture plates */
.cap{background:var(--white);border:1px solid var(--rule);display:flex;flex-direction:column;justify-content:flex-end;padding:32px;position:relative}
.cap:before{content:"";position:absolute;inset:16px;border:1px dashed var(--sec);opacity:.45;pointer-events:none}
.cap>*{position:relative;max-width:34em;margin-left:8px}
.cap p{color:var(--sec);font-size:15px;line-height:23px}
.mob{display:none}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;border-top:1px solid var(--ink);margin-top:64px}
.three>div{padding-top:24px}.three h3{font-size:19px;line-height:26px;margin-bottom:8px}.three p{color:var(--sec)}
.meta{display:grid;gap:16px;border-top:1px solid var(--rule);padding-top:16px}
.meta p{font-size:15px;line-height:23px}.meta .label{display:block;margin-bottom:4px}
.list>div{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));column-gap:24px;padding:28px 0;border-top:1px solid var(--rule)}
.list>div:first-child{border-top-color:var(--ink)}
.list h3{grid-column:1/5}.list p{grid-column:5/10;color:var(--sec)}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:56px;border-top:1px solid var(--ink)}
.steps>div{padding-top:20px}.steps .label{color:var(--blue);display:block;margin-bottom:32px}.steps h3{font-size:19px;margin-bottom:8px}.steps p{color:var(--sec)}
.serif{font:400 27px/41px NR,Georgia,serif;max-width:30em}
.big{font-size:72px;line-height:74px;letter-spacing:-.03em;font-weight:500;max-width:11em}
.addr{display:inline-block;font-size:30px;line-height:44px;word-break:break-word}
footer a{display:inline-flex;align-items:center;min-height:44px;min-width:44px}
footer .wrap{border-top:1px solid var(--ink);padding-top:24px;padding-bottom:48px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;font-size:14px}
/* case study */
.read{grid-column:4/11;font:400 21px/33px NR,Georgia,serif;max-width:68ch}
.read p+p,.read ul,.read ol{margin-top:20px}.read ul,.read ol{padding-left:22px}.read li+li{margin-top:8px}
.read h3{font-family:SG,sans-serif;margin:64px 0 16px;padding-top:24px;border-top:1px solid var(--rule)}.read h3:first-child{margin-top:0;border:0;padding:0}
.run{font:600 14px SG,sans-serif;color:var(--blue);margin-right:8px}
.cs section{padding:64px 0}
.cs h2{font-size:38px;line-height:44px;margin-bottom:32px}
.cs .read h2{font-family:SG,sans-serif}
.facts{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;border-top:1px solid var(--ink);padding-top:20px;margin-top:64px}
.facts p{font-size:15px;line-height:23px}.facts .label{display:block;margin-bottom:6px}
table{width:100%;border-collapse:collapse;font:400 16px/25px SG,sans-serif}
th,td{text-align:left;vertical-align:top;padding:16px 24px 16px 0;border-bottom:1px solid var(--rule)}th{border-bottom-color:var(--ink);font-size:13px}
@media(max-width:899px){
.wrap{padding:0 20px}.g{display:block}
header .wrap{height:68px;position:relative}nav{display:none}
details{display:block}summary{min-height:44px;display:flex;align-items:center;font-weight:500;cursor:pointer;list-style:none;font-size:15px}
details div{position:absolute;left:0;right:0;top:67px;background:var(--paper);padding:8px 20px 16px;border-bottom:1px solid var(--ink);z-index:5}
section{padding:72px 0}.side{margin-bottom:16px}
h1{font-size:46px;line-height:48px;letter-spacing:-.03em}
h2{font-size:34px;line-height:38px}h3{font-size:22px;line-height:28px}
.lead{font-size:19px;line-height:29px}.stack>*+*{margin-top:20px}
.hero{padding:48px 0 56px}
.actions{flex-direction:column;align-items:stretch;gap:8px}.btn{justify-content:center}.more{justify-content:center}
.trace{padding:0}.tabs{display:grid;grid-template-columns:repeat(3,1fr)}
.tabs button{padding:8px 4px;font-size:13px;line-height:17px}
.row{grid-template-columns:1fr;gap:8px;padding:20px 16px}
.quote{font-size:23px;line-height:31px}.mail{font-size:17px;line-height:26px;padding-left:14px}
.checks li{font-size:15px;line-height:22px}
.desk{display:none!important}.mob{display:flex}
.cap{padding:28px 20px}.cap:before{inset:10px}.cap>*{margin-left:0}
.three,.steps,.facts{grid-template-columns:1fr;gap:0}.three,.steps{margin-top:40px}
.three>div,.steps>div{padding:20px 0;border-bottom:1px solid var(--rule)}
.steps>div{display:grid;grid-template-columns:40px 1fr}.steps .label{grid-row:span 2;margin:4px 0}
.facts{grid-template-columns:1fr 1fr;gap:20px 12px;margin-top:40px}
.list>div{display:block;padding:22px 0}.list p{margin-top:8px}
.meta{margin-top:24px}
.serif{font-size:22px;line-height:34px}.big{font-size:42px;line-height:45px}.addr{font-size:19px;line-height:44px}
.read{font-size:19px;line-height:30px}.cs section{padding:44px 0}.cs h2{font-size:30px;line-height:35px;margin-bottom:20px}
thead{display:none}table,tbody,tr,td{display:block}tr{border-bottom:1px solid var(--rule);padding:16px 0}td{border:0;padding:0}td:first-child{font-weight:600;margin-bottom:4px}
.gap-m{margin-top:32px}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
"""
NAV='<a href="{h}#work">Work</a><a href="{h}#services">Services</a><a href="{h}#process">Process</a><a href="{h}#about">About</a><a href="{h}#contact">Contact</a>'
def page(title,body,h='',cls=''):
    n=NAV.format(h=h)
    return f'<!doctype html><html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>{title}</title><style>{FONTS}{CSS}</style></head><body class="{cls}"><div class="note">Design mockup for review. Not the production site.</div><header><div class="wrap"><a class="mark" href="homepage.html">Denzel Shato</a><nav aria-label="Primary">{n}</nav><details><summary>Menu</summary><div>{n}</div></details></div></header><main>{body}</main><footer><div class="wrap"><span>Denzel Shato · Harare, Zimbabwe</span><span><a href="https://github.com/Denzel-shato">GitHub</a> &nbsp; <a href="mailto:shatongonidzashe8@gmail.com">Email</a></span></div></footer></body></html>'
def cap(i,t,d,h,cls=''):
    return f'<figure class="cap {cls}" style="min-height:{h}px"><p class="label">Capture pending · <code>{i}</code></p><h3>{t}</h3><p>{d}</p></figure>'
def row(l,c,cls=''): return f'<div class="row {cls}"><p class="label">{l}</p><div>{c}</div></div>'
def checks(a): return '<ul class="checks">'+''.join(f'<li><span>{t}</span><b class="{"" if ok else "fail"}">{"✓ Passes" if ok else "✕ Stops here"}</b></li>' for t,ok in a)+'</ul>'
sc=[
('s1','Covered',row('Request','<p class="quote">“The password reset email never arrived.”</p><p class="caveat">From Avery</p>')+row('Model proposes','<p>Low priority · Question · fully covered<br>Article: “Password reset email has not arrived,” two steps</p>')+row('Code checks',checks([('Priority is eligible',1),('Evaluation says fully covered',1),('Cited article exists',1),('Both steps are in the article',1),('No links or addresses',1)]))+row('Outcome','<h3>Sent from the article’s own sentences.</h3><p><code>escalationStatus: not_required</code></p><div class="mail"><p>Hello Avery, … We found guidance in our knowledge base that may help with your request.</p><p>Article: Password reset email has not arrived</p><ol><li>Check your spam or junk folder for the reset message.</li><li>Wait five minutes before requesting another reset email.</li></ol><p>These steps are general guidance and may not resolve your issue.</p></div><p class="caveat">The check verifies wording, not relevance. A model could still choose the wrong article, and the customer would receive real but unhelpful guidance.</p>','outcome')),
('s2','Urgent',row('Request','<p class="quote">“Nobody on our team can sign in since this morning.”</p><p class="caveat">From Jordan</p>')+row('Model proposes','<p>Urgent priority · Bug · not covered</p>')+row('Code checks',checks([('Priority is Low or Medium',0)])+'<p class="caveat">Urgent priority is sufficient on its own.</p>')+row('Outcome','<h3>Held for a person. The customer receives nothing yet.</h3><p><code>escalationStatus: required</code></p><p class="caveat">Staff are emailed. A reply goes out only after an agent approves it in the dashboard.</p>','outcome')),
('s3','Unverifiable step',row('Request','<p class="quote">“My CSV export is stuck on Preparing.”</p><p class="caveat">From Sam</p>')+row('Model proposes','<p>Medium priority · Bug · fully covered<br>Step: “Clear your browser cache and start the export again.”</p><p class="caveat">The article says: “Refresh the reports page and start the export again.”</p>')+row('Code checks',checks([('Priority is eligible',1),('Cited article exists',1),('Proposed step is in the article',0)])+'<p class="caveat"><code>step_not_in_article</code></p>')+row('Outcome','<h3>Blocked. The step isn’t in the article.</h3><p><code>escalationStatus: required</code></p><p class="caveat">Staff are emailed. The model’s text is kept as an editable draft. No customer email.</p>','outcome'))]
trace='<div class="plate" id="tr"><div class="tabs" role="tablist" aria-label="Scenario">'+''.join(f'<button role="tab" id="t-{i}" aria-controls="{i}" aria-selected="{str(n==0).lower()}" tabindex="{0 if n==0 else -1}">{t}</button>' for n,(i,t,_) in enumerate(sc))+'</div>'+''.join(f'<div role="tabpanel" id="{i}" aria-labelledby="t-{i}">{c}</div>' for i,t,c in sc)+'</div>'
JS="""<script>const T=[...document.querySelectorAll('[role=tab]')];function pick(i,f){T.forEach((t,n)=>{t.setAttribute('aria-selected',n===i);t.tabIndex=n===i?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=n!==i});if(f)T[i].focus()}T.forEach((t,i)=>{t.onclick=()=>pick(i);t.onkeydown=e=>{const k={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:2}[e.key];if(k!==undefined){e.preventDefault();pick((k+3)%3,1)}}});pick(Math.max(0,['#s1','#s2','#s3'].indexOf(location.hash)))</script>"""
def meta(a): return '<div class="meta">'+''.join(f'<p><span class="label">{k}</span>{v}</p>' for k,v in a)+'</div>'
def steps(a): return '<div class="steps">'+''.join(f'<div><span class="label">0{n+1}</span><h3>{t}</h3><p>{d}</p></div>' for n,(t,d) in enumerate(a))+'</div>'
REPO='https://github.com/Denzel-shato/'
home=f'''
<section class="hero"><div class="wrap g"><p class="label side">Independent software developer and automation consultant</p><h1 class="full" style="margin-top:32px">Software that knows when to hand off to a person.</h1><div class="main stack" style="margin-top:48px"><p class="lead">I’m Denzel Shato. I design and build custom software, automations, and integrations for founders, SaaS companies, and development agencies. The work below is shown working, with its limits written down.</p><div class="actions"><a class="btn" href="#contact">Discuss a project</a><a class="more" href="case-study.html">Read the AI Support Desk case study</a></div></div></div></section>
<section class="trace"><div class="wrap"><div class="g open"><p class="label side">Reply trace</p><div class="main stack"><h2>Follow one request through the system.</h2><p class="lead">In AI Support Desk, a language model proposes. Ordinary code decides what, if anything, reaches the customer.</p></div></div><p class="caveat" style="margin:48px 0 12px">Illustrative trace. Synthetic requests, run through the routing rules in the repository. Not live traffic.</p>{trace}</div></section>
<section id="work"><div class="wrap"><div class="g open"><div class="side"><p class="label">01 · Self-initiated project</p></div><div class="main stack"><h2>AI Support Desk</h2><p class="lead">A support intake pipeline and operator dashboard that automates only what it can check.</p><p style="max-width:40em">A request arrives through a form. Gemini classifies it and compares it with a staff-written knowledge base. Low and medium priority requests can receive an automatic reply, but only when every proposed step can be found in the cited article. Everything else goes to a person.</p></div></div>
<div style="margin-top:64px">{cap('SD-01','A blocked reply, ready for review','Ticket detail with the escalation reason and the editable draft, using synthetic data.',640,'desk')}{cap('SD-01 · mobile crop','Reason and draft','The part of the ticket an agent acts on.',420,'mob')}</div>
<div class="three"><div><h3>The model never writes the automatic email.</h3><p>It is assembled from a fixed template and the article’s sentences.</p></div><div><h3>Failures keep the request.</h3><p>If classification or evaluation fails, the original submission is stored for manual handling.</p></div><div><h3>Uncertain delivery stays uncertain.</h3><p>A timeout is recorded as unknown, not failed, so it isn’t blindly resent.</p></div></div>
<div class="g gap-m" style="margin-top:48px"><div class="main"><p><code>Next.js · TypeScript · Firestore · n8n · Gemini · Gmail</code></p><p class="caveat">Not verified as a live deployment. The workflow files are proposals checked by automated tests and a partial sandbox run.</p><p style="margin-top:24px"><a class="btn" href="case-study.html">Read the case study</a></p></div></div></div></section>
<section><div class="wrap g open"><div class="full g" style="align-items:start"><div style="grid-column:8/13;grid-row:1" class="stack"><p class="label">02 · Self-initiated project</p><h2>Taskly</h2><p class="lead">Client and project management for agencies, with separate views for the agency and the client.</p><p>Taskly brings client relationships, projects, invoices, notes, and conversations into one workspace. A relationship record links each agency to each client, and invoice numbers come from a transaction-backed counter. Overdue is worked out from the record rather than stored as a status.</p>{meta([('Engineering note','Invoice status is stored as draft, sent, or paid, and the security rules restrict how it can change.'),('Known limits','Any signed-in user can currently read user profiles. Standalone invoice viewing, PDF download, and export are incomplete. There are no automated tests.')])}<a class="more" href="{REPO}taskly">View the source</a></div><div style="grid-column:1/8;grid-row:1" class="gap-m">{cap('TK-02','Invoice with line items','Fictional agency and client. No PDF export implied.',600,'desk')}{cap('TK-02 · mobile crop','Invoice lines and status','Fictional records only.',320,'mob')}</div></div></div></section>
<section style="padding-top:0"><div class="wrap g open"><div class="full g" style="align-items:start"><div style="grid-column:1/6" class="stack"><p class="label">03 · Self-initiated project</p><h2>ChatFlow</h2><p class="lead">Private two-person messaging with read receipts, typing indicators, and voice and video calls.</p><p>Firestore rules limit each conversation to its two participants. A message can only be created under the sender’s own identity, and a reader can add only their own read receipt. Call records live in Firestore; the media session runs through Agora.</p>{meta([('Engineering note','Caller and callee are allowed to set different call statuses. That restricts roles, but it is not a complete state machine.'),('Known limits','Any signed-in user can read user profiles. There are no automated tests, and I have not verified a clean build or the deployed rules.')])}<a class="more" href="{REPO}Chatflow-">View the source</a></div><div style="grid-column:7/13;display:grid;grid-template-columns:1fr 1fr;gap:16px" class="gap-m">{cap('CF-01','Conversation','Two fictional users, one read receipt.',480)}<div style="padding-top:64px">{cap('CF-02','Incoming call','To be captured after the flow is verified.',480)}</div></div></div></div></section>
<section id="services"><div class="wrap g open"><p class="label side">Services</p><div class="main"><h2 style="margin-bottom:48px">What I can take on.</h2><div class="list"><div><h3>Custom software and SaaS</h3><p>Web applications, client portals, dashboards, and internal tools, scoped to a first version that can be used and judged.</p></div><div><h3>AI and workflow automation</h3><p>Automations with explicit rules for what runs alone, what waits for approval, and what happens when a step fails.</p></div><div><h3>Product and UX consulting</h3><p>A review of a product or flow, followed by a prioritized list of what to change and why.</p></div><div><h3>API and systems integration</h3><p>Connections between services and business tools, with attention to retries, duplicates, and partial failure.</p></div></div><p class="caveat">Development agencies can bring me in for a defined piece of a larger build.</p></div></div></section>
<section id="process" style="padding-top:0"><div class="wrap"><div class="g open"><p class="label side">Working together</p><h2 class="main">How a project runs.</h2></div>{steps([('Introductory call','We talk through the problem, who it affects, and whether I’m the right person for it.'),('Written scope','Before building, you get what will be built, what won’t, the main risks, and a timeline.'),('Build in reviewable steps','You see working software as it develops and can redirect early.'),('Handover','You receive the code, setup notes, known limitations, and an agreed period for fixing launch issues.')])}</div></section>
<section id="about" style="padding-top:0"><div class="wrap g open"><p class="label side">About</p><div class="main stack"><p class="serif">I’m Denzel Shato, also known as Dee, a self-taught developer working independently from Harare, Zimbabwe. I mostly build with Next.js, React, TypeScript, and Firebase. I care about the unglamorous parts: permissions, failure paths, and saying plainly what hasn’t been tested.</p><p class="caveat">Harare is UTC+2, one or two hours ahead of the UK and six or seven ahead of New York.</p></div></div></section>
<section id="contact" style="padding-top:0"><div class="wrap g open"><p class="label side">Contact</p><div class="main stack"><h2 class="big">Tell me what needs to work.</h2><p class="lead">Send a few lines about the problem, who uses the system, and your timing. Please leave out passwords and customer data.</p><p><a class="addr" href="mailto:shatongonidzashe8@gmail.com">shatongonidzashe8@gmail.com</a></p><a class="more" href="https://github.com/Denzel-shato">github.com/Denzel-shato</a></div></div></section>{JS}'''

def sec(n,label,html): return f'<section><div class="wrap g open"><p class="label side">{n} · {label}</p><div class="read">{html}</div></div></section>'
def dec(t,body,rej,cost): return f'<h3>{t}</h3><p>{body}</p><p><span class="run">Rejected</span>{rej}</p><p><span class="run">Cost</span>{cost}</p>'
def ul(a,t='ul'): return f'<{t}>'+''.join(f'<li>{x}</li>' for x in a)+f'</{t}>'
fails=[('The submission is invalid','It stops before any model, ticket, or customer email.'),('Classification fails or returns invalid values','The submission is stored for manual handling. No priority or reply is invented.'),('The knowledge base can’t be read or is empty','The request is escalated and the model’s reply is not sent.'),('A proposed step isn’t in the article','The automatic reply is blocked and the model’s text is kept as a draft.'),('The same message is submitted twice within the same clock hour','A deterministic ticket ID prevents a second ticket. A repeat across the hour boundary can still get through.'),('Sending times out','Delivery is marked unknown and the same attempt cannot send again.')]
cs=f'''<section class="hero" style="padding-bottom:48px"><div class="wrap g"><p class="label side">Case study · Self-initiated project</p><h1 class="full" style="margin-top:32px">AI Support Desk</h1><p class="lead main" style="margin-top:32px">Automating the replies that can be checked, and handing the rest to a person.</p><div class="full facts">{''.join(f'<p><span class="label">{k}</span>{v}</p>' for k,v in [('Role','Design and development'),('Parts','Intake workflow, operator dashboard, send workflow'),('Stack','Next.js, TypeScript, Firestore, n8n, Gemini, Gmail'),('Status','Not verified as a live deployment')])}</div></div></section>
<div class="wrap">{cap('SD-02','Escalations, with the reason for each','The three synthetic scenarios in the operator dashboard.',600,'desk')}{cap('SD-02 · mobile crop','Why each ticket was held','Synthetic data.',380,'mob')}</div>
{sec('02','Problem','<h2>When can a reply leave unread?</h2><p>Support requests arrive unsorted. Some match an answer the team has already written; others are urgent or unfamiliar. A language model can sort and draft quickly, but its output can be wrong, malformed, or steered by whatever a stranger typed into the form. The question I designed around was not how to generate a reply. It was when a reply can leave without anyone reading it.</p>')}
{sec('03','Constraints','<h2>What the design has to survive.</h2>'+ul(['The form is public, so every field is untrusted.','Model calls, database reads, and email can each fail on their own.','An email cannot be recalled, and a timeout doesn’t reveal whether it was sent.','The workflow runs in n8n, where much of the logic lives in code nodes.','The dashboard uses one shared administrator account.']))}
{sec('04','Engineering decisions','<h2>Three decisions that shape it.</h2>'+dec('Code, not the model, writes the automatic reply','Only low and medium priority requests qualify. The evaluation must say the issue is fully covered, ask for no escalation, and leave nothing unsupported. Each proposed step must then be located inside the cited article, and the email uses the article’s sentence. A second node repeats the check before sending.','Sending the model’s response whenever its own output said the issue was covered. That would let a manipulated model send text or links of a stranger’s choosing from the support mailbox.','Paraphrased or merged steps are refused, and any article containing a link goes to a person. More tickets need review.')+dec('“Unknown” is a delivery state','When an agent sends a reply, the dashboard claims the ticket in a transaction and the workflow claims the attempt before calling Gmail. Only an explicit “sent” counts as delivered. A clear rejection is a failure. A timeout or server error is recorded as unknown.','Treating every error as failed and retrying. If the first email had left, the customer would receive it twice.','An agent sometimes has to check the mailbox and decide.')+dec('Rate limits are claimed, not counted','Each allowed submission creates a numbered slot document in Firestore. Creation fails if the slot exists, so simultaneous requests cannot take the same one. Per-source and per-email limits are claimed before the global limit, and refused requests release what they held.','Reading a counter and then writing it, which concurrent requests can race past. I also rejected letting requests through by default when the limiter is unavailable; they are refused and staff are alerted, with a cap on those alerts.','More database operations, and a database problem can turn away legitimate visitors.'))}
{sec('05','Failure handling','<h2>What happens when something breaks.</h2><table><thead><tr><th>What goes wrong</th><th>What happens</th></tr></thead><tbody>'+''.join(f'<tr><td>{a}</td><td>{b}</td></tr>' for a,b in fails)+'</tbody></table><p style="margin-top:24px">One failure sits outside the workflow’s reach: if a required n8n credential is missing or unusable, the run can stop before any ticket is saved. It needs external alerting and healthy credentials.</p>')}
{sec('06','Verification and limitations','<h2>What has been checked, and what hasn’t.</h2><p>The repository includes automated tests that run the workflow’s code nodes and dashboard logic. Parts of the intake and send workflows were also exercised in a temporary local n8n 2.47.7 with external services stubbed or given invalid credentials.</p><p>Not verified: real Gemini, Firestore, and Gmail behavior end to end; the public form over real HTTP; delivery; and the current live deployment.</p><h3>Known limitations</h3>'+ul(['A model can still choose the wrong real article, and nobody reviews an automatic reply.','Submitted email addresses aren’t verified, so someone could trigger a templated message to a third party.','There is no CAPTCHA or other bot detection.','Manipulated input can still distort classification and summaries.','Anyone who can edit the knowledge base can change what is sent.','IP-based limiting depends on a correctly configured proxy.','The shared account has no multi-factor authentication or server-side session revocation.']))}
{sec('07','Next','<h2>What I would improve next.</h2>'+ul(['Run the end-to-end checklist against isolated test services and record the results.','Measure classification and article selection on a labeled synthetic set before trusting automatic replies.','Confirm email ownership before replying automatically.','Add bot protection at the edge.','Give each operator an account with multi-factor authentication.'],'ol'))}
<section><div class="wrap g open"><p class="label side">08 · Discuss</p><div class="main stack"><h2 class="big">Have a workflow that shouldn’t guess?</h2><p class="lead">I can help decide what to automate, what a person should approve, and what happens when something fails.</p><div class="actions"><a class="btn" href="mailto:shatongonidzashe8@gmail.com">Discuss your workflow</a><a class="more" href="{REPO}ai-support-desk">View the repository</a></div></div></div></section>'''
(OUT/'homepage.html').write_text(page('Denzel Shato — homepage mockup',home,''))
(OUT/'case-study.html').write_text(page('AI Support Desk — case study mockup',cs,'homepage.html','cs'))
