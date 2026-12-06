import {pageMetadata} from "@/content/metadata";
export const metadata=pageMetadata("/");
import {LiveProjectLink,DemoLoginLink} from "@/components/live-project";
import {CONTACT,PROCESS,SERVICES,SUPPORT_CASE} from "@/content/site";
import {ProductFigure} from "@/components/product-figure";
import {ProjectNumber,SectionHeading} from "@/components/section";
import {ReplyTrace} from "@/components/reply-trace";

function Opening(){
  return <section className="hero"><div className="wrap g">
    <p className="label side">Independent software developer and automation consultant</p>
    <h1 className="full" style={{marginTop:32}}><span className="ln">Software, SaaS, and automation </span><span className="ln">for work that <em>has to hold up.</em></span></h1>
    <div className="main stack" style={{marginTop:48}}><p className="lead">I’m Denzel Shato. I work with businesses, ambitious founders, and individuals to turn ideas and complex challenges into thoughtfully engineered software, SaaS products, and intelligent automations — scoped clearly, built carefully, and handed over properly.</p><div className="actions"><a className="btn" href="/contact/">Discuss a project</a><a className="more" href="/work/">See the work</a></div></div>
    <div className="full index"><a href="#services"><b>Build</b><span>SaaS products and internal tools</span></a><a href="#services"><b>Automate</b><span>Workflows with human control</span></a><a href="#services"><b>Connect</b><span>APIs and business systems</span></a></div>
  </div></section>
}
function SupportDesk(){
  return <section id="work"><div className="wrap">
    <div className="g open rule"><div className="side"><ProjectNumber number={1}/></div><div className="main stack"><h2>AI Support Desk</h2><p className="lead">Automation for answerable requests, with people in charge of the rest.</p><p style={{maxWidth:"40em"}}>A support pipeline and operator dashboard that sorts incoming requests, matches them to your team’s own articles, and prepares the next action. Automation gets a narrow, checkable job. Urgent and uncertain cases go to a person.</p></div></div>
    <div className="hero-plate"><ProductFigure id="SD / 01" desktop="SD-00-overview-desktop" mobile="SD-00-overview-mobile" title="A view of the support operation" description="Ticket activity, priority breakdown and the recent queue." mobileDescription="Ticket totals, escalations and requests awaiting review." alt="AI Support Desk dashboard showing fictional ticket counts, activity and requests."/></div>
    <div className="evidence-strip"><div className="stack"><p className="label">One decision, made visible</p><h3>When the guidance cannot be grounded, the operator sees why.</h3><p>A proposed CSV troubleshooting step was missing from the cited article. The automatic reply is blocked, and the reason is recorded for review.</p></div><ProductFigure id="SD / 02" desktop="SD-01-escalation-reason-desktop-crop" mobile="SD-01-escalation-reason-mobile-crop" className="reason" title="The escalation reason" description="Detail cropped from the ticket, not a recreated interface." alt="Ticket escalation reason: proposed step is not in the cited article; awaiting review."/></div>
    <div className="three"><div><h3>Your words, not improvised ones.</h3><p>Automatic replies are built from staff-written sentences.</p></div><div><h3>A model failure keeps the request.</h3><p>It is saved for manual handling.</p></div><div><h3>A clear queue for judgment calls.</h3><p>Reviewers see why a ticket was held.</p></div></div>
    <div className="g gap-m" style={{marginTop:48}}><div className="main stack"><p className="status">Self-initiated build, not yet verified in live operation.</p><div className="actions project-actions"><LiveProjectLink slug="ai-support-desk"/><DemoLoginLink slug="ai-support-desk"/><a className="more" href={SUPPORT_CASE}>Read the case study</a></div></div></div>
  </div></section>
}
function Taskly(){
  return <section><div className="wrap g open rule"><div className="full g" style={{alignItems:"start"}}>
    <div className="stack" style={{gridColumn:"8/13",gridRow:1}}><ProjectNumber number={2}/><h2>Taskly</h2><p className="lead">One workspace for an agency and its clients.</p><p>Projects, invoices, notes, and conversations sit around the client relationship, with separate views for each side. It shows how I approach SaaS: roles, data relationships, and everyday workflows designed together.</p><p className="status">In development. PDF export and stricter profile privacy are still to be finished.</p><div className="actions project-actions"><LiveProjectLink slug="taskly"/><a className="more" href="/work/taskly/">Read the Taskly case study</a></div></div>
    <div className="project-media gap-m" style={{gridColumn:"1/8",gridRow:1}}><ProductFigure id="TK / 01" desktop="TK-01-project-desktop" mobile="TK-01-project-mobile" title="The agency project workspace" description="Progress, team, comments and project finances in one view." mobileDescription="Project status, priority and progress on a narrow screen." alt="Taskly project detail for a fictional commerce portal redesign."/></div>
  </div></div></section>
}
function ChatFlow(){
  return <section style={{paddingTop:0}}><div className="wrap g open rule"><div className="full g" style={{alignItems:"start"}}>
    <div className="stack" style={{gridColumn:"1/6"}}><ProjectNumber number={3}/><h2>ChatFlow</h2><p className="lead">Conversations, read receipts, and calls in one focused product.</p><p>A two-person messaging app with typing indicators, voice and video calling, and call history. It is a study in real-time interaction and in deciding exactly who may change what.</p><p className="status">Project build. Profile privacy needs tightening, and release checks are outstanding, before real-world use.</p><div className="actions project-actions"><LiveProjectLink slug="chatflow"/><DemoLoginLink slug="chatflow"/><a className="more" href="/work/chatflow/">Read the ChatFlow case study</a></div></div>
    <div className="gap-m phone-stage" style={{gridColumn:"7/13"}}><ProductFigure id="CF / 01" desktop="CF-01-conversation-mobile" title="A conversation" description="Messages and read receipts." alt="ChatFlow mobile conversation between two fictional participants."/><ProductFigure id="CF / 02" desktop="CF-02-incoming-call-mobile" title="Incoming video call" description="Simulated incoming event; no connected call." alt="ChatFlow incoming video call screen with accept and decline controls."/></div>
  </div></div></section>
}
function Services(){
  return <section id="services"><div className="wrap g open rule"><p className="label side">Services</p><div className="main"><h2 style={{marginBottom:48}}>Bring me the <em>messy part.</em></h2><div className="list">{SERVICES.map(s=><div key={s.title}><h3>{s.title}</h3><p>{s.description}</p></div>)}</div><p className="caveat">Development agencies can bring me in for a defined piece of a larger build.</p><a className="more" href="/services/">Explore services</a></div></div></section>
}
function Process(){
  return <section id="process" style={{paddingTop:0}}><div className="wrap"><div className="g open rule"><p className="label side">Working together</p><h2 className="main">From rough problem to <em>clean handover.</em></h2></div><div className="steps">{PROCESS.map((s,i)=><div key={s.title}><span className="label">0{i+1}</span><h3>{s.title}</h3><p>{s.description}</p></div>)}</div></div></section>
}
export default function Home(){
  return <>
    <Opening/>
    <section className="trace"><div className="wrap"><SectionHeading label="Reply trace"><h2>Watch the system <em>decide.</em></h2><p className="lead">Good automation knows its boundaries. Pick a request and see what AI Support Desk would automate and what it would hand to a person.</p></SectionHeading><p className="caveat" style={{margin:"48px 0 12px"}}>Simulation with synthetic requests. No email is sent or delivered.</p><ReplyTrace/></div></section>
    <SupportDesk/><Taskly/><ChatFlow/><Services/><Process/>
    <section id="about" style={{paddingTop:0}}><div className="wrap g open rule"><p className="label side">About</p><div className="main"><p className="serif">I’m Denzel Shato, also known as Dee, an independent developer based in Harare, Zimbabwe. I like the point where product thinking meets engineering: making the common path simple and deciding what happens when it isn’t. I mostly build with Next.js, React, TypeScript, and Firebase.</p><a className="more" href="/about/">More about my approach</a></div></div></section>
    <section id="contact" className="contact"><div className="wrap g"><p className="label side">Contact</p><div className="main stack"><h2 className="big">Have something that <em>needs to work?</em></h2><p className="lead">Send a few lines about the problem, who uses the system, and your timing. Please leave out passwords and customer data.</p><p><a className="addr" href={CONTACT.emailHref}>{CONTACT.email}</a></p><div className="second"><a className="more" href="/contact/">Prepare an enquiry</a><a className="more" href={CONTACT.whatsapp}>Message on WhatsApp</a><a className="more" href={CONTACT.github}>GitHub</a></div></div></div></section>
  </>
}
