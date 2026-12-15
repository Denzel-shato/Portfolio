import {DemoAccess} from "@/components/live-project";
import {pageMetadata} from "@/content/metadata";
import {CONTACT} from "@/content/site";
import {CONSTRAINTS,DECISIONS,FAILURE_CASES,LIMITATIONS,NEXT_STEPS} from "@/content/support-case";
import {ReplyTrace} from "@/components/reply-trace";
import {CaseSection,Evidence,SectionHeading} from "@/components/section";
import {ProductFigure} from "@/components/product-figure";

export const metadata=pageMetadata("/work/ai-support-desk/");
function Items({items,ordered=false}:{items:readonly string[];ordered?:boolean}){
 const List=ordered?"ol":"ul";return <List>{items.map(s=><li key={s}>{s}</li>)}</List>
}
function Decision({index}:{index:0|1|2}){
 const d=DECISIONS[index];return <><h3>{d.title}</h3><p>{d.body}</p><p><span className="run">Rejected</span>{d.rejected}</p><p><span className="run">Cost</span>{d.cost}</p></>
}
export default function SupportCase(){
 return <article className="cs">
  <section className="hero" style={{paddingBottom:48}}><div className="wrap g">
    <p className="label side">Case study · Self-initiated project</p><h1 className="full" style={{marginTop:32}}>AI Support Desk</h1><p className="lead main" style={{marginTop:32}}>Automating the replies that can be checked, and handing the rest to a person.</p>
    <div className="full facts">{[["Role","Design and development"],["Parts","Intake workflow, operator dashboard, send workflow"],["Stack","Next.js, TypeScript, Firestore, n8n, Gemini, Gmail"],["Status","Not verified as a live deployment"]].map(([k,v])=><p key={k}><span className="label">{k}</span>{v}</p>)}</div>
  </div></section>
  <DemoAccess slug="ai-support-desk"/>
  <div className="wrap"><ProductFigure id="SD / 03" desktop="SD-02-escalations-desktop" mobile="SD-02-escalations-mobile" title="A queue for human review" description="The escalated requests, their priorities and recorded reasons. The covered request is not escalated." mobileDescription="Escalation totals, urgent and high-priority counts, and tickets awaiting attention." alt="AI Support Desk escalation queue with fictional tickets and escalation statistics." eager/></div>
  <CaseSection number="02" label="Problem"><h2>When can a reply leave unread?</h2><p>Support requests arrive unsorted. Some match an answer the team has already written; others are urgent or unfamiliar. A language model can sort and draft quickly, but its output can be wrong, malformed, or steered by whatever a stranger typed into the form. The question I designed around was not how to generate a reply. It was when a reply can leave without anyone reading it.</p></CaseSection>
    <section className="trace" id="reply-trace"><div className="wrap"><SectionHeading label="Reply trace"><h2>Watch the system <em>decide.</em></h2><p className="lead">Good automation knows its boundaries. Pick a request and see what AI Support Desk would automate and what it would hand to a person.</p></SectionHeading><p className="caveat" style={{margin:"48px 0 12px"}}>Simulation with synthetic requests. No email is sent or delivered.</p><ReplyTrace/></div></section>
  <CaseSection number="03" label="Constraints"><h2>What the design has to survive.</h2><Items items={CONSTRAINTS}/></CaseSection>
  <CaseSection number="04" label="Engineering decisions"><h2>Three decisions that shape it.</h2><Decision index={0}/></CaseSection>
  <Evidence label="04.1 · Grounding and review"><div className="evidence-grid">
    <ProductFigure id="SD / 04" desktop="SD-01-blocked-reply-desktop" mobile="SD-01-blocked-reply-mobile-detail" title="The blocked reply, ready for review" description="A proposed answer stays editable; it has not been approved or sent." alt="Ticket detail showing an unapproved AI draft and review controls."/>
    <ProductFigure id="SD / 02" desktop="SD-01-escalation-reason-desktop-crop" mobile="SD-01-escalation-reason-mobile-crop" className="reason" title="The reason" description="The ticket explicitly records the missing source step." alt="Escalation and review status showing the automatic guidance was blocked."/>
  </div></Evidence>
  <Evidence label="04.2 · Staff-written knowledge"><ProductFigure id="SD / 05" desktop="SD-03-knowledge-desktop" mobile="SD-03-knowledge-mobile-detail" title="The source article" description="The password-reset article from the covered trace scenario." alt="Knowledge-base editor showing the password reset email troubleshooting article."/></Evidence>
  <div className="wrap g case-continue"><div className="read"><Decision index={1}/></div></div>
  <Evidence label="04.3 · Delivery reconciliation"><ProductFigure id="SD / 06" desktop="SD-04-delivery-unknown-desktop" mobile="SD-04-delivery-unknown-mobile-detail" title="Uncertain delivery" description="The operator is warned that a previous attempt may have reached the customer." mobileDescription="The delivery warning and the reconciliation controls, before a further send." alt="Ticket with an approved response and delivery-unknown warning."/></Evidence>
  <div className="wrap g case-continue"><div className="read"><Decision index={2}/></div></div>
  <CaseSection number="05" label="Failure handling"><h2>What happens when something breaks.</h2><table aria-label="Failure handling"><thead><tr><th scope="col">What goes wrong</th><th scope="col">What happens</th></tr></thead><tbody>{FAILURE_CASES.map(([a,b])=><tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table><p style={{marginTop:24}}>One failure sits outside the workflow’s reach: if a required n8n credential is missing or unusable, the run can stop before any ticket is saved. It needs external alerting and healthy credentials.</p></CaseSection>
  <CaseSection number="06" label="Verification and limitations"><h2 id="limits">What has been checked, and what hasn’t.</h2><p>The repository includes automated tests that run the workflow’s code nodes and dashboard logic. Parts of the intake and send workflows were also exercised in a temporary local n8n 2.47.7 with external services stubbed or given invalid credentials.</p><p>Not verified: real Gemini, Firestore, and Gmail behavior end to end; the public form over real HTTP; delivery; and the current live deployment.</p><h3>Known limitations</h3><Items items={LIMITATIONS}/></CaseSection>
  <CaseSection number="07" label="Next"><h2>What I would improve next.</h2><Items items={NEXT_STEPS} ordered/></CaseSection>
  <section><div className="wrap g open"><p className="label side">08 · Discuss</p><div className="main stack"><h2 className="big">Have a workflow that shouldn’t guess?</h2><p className="lead">I can help decide what to automate, what a person should approve, and what happens when something fails.</p><div className="actions"><a className="btn" href="/contact/">Discuss your workflow</a><a className="more" href={CONTACT.github+"/ai-support-desk"}>View the repository</a><a className="more" href="/work/">All projects</a><a className="more" href={CONTACT.whatsapp}>WhatsApp</a></div></div></div></section>
 </article>
}
