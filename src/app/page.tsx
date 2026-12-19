import {pageMetadata} from "@/content/metadata";
export const metadata=pageMetadata("/");
import {LiveProjectLink,DemoLoginLink} from "@/components/live-project";
import {CONTACT,PROCESS,SERVICES,SUPPORT_CASE} from "@/content/site";
import {ProductFigure} from "@/components/product-figure";
import {ProjectNumber} from "@/components/section";
import {Bottleneck} from "@/components/bottleneck";
import {NORTHLINE_LEAD,NORTHLINE_LIVE_FIGURE,NORTHLINE_STATUS,NORTHLINE_SUBTITLE} from "@/content/northline-case";
import {NorthlineIntro} from "@/components/northline-intro";

function Opening(){
  return <section className="hero"><div className="wrap g">
    <p className="label side">Independent software developer and automation consultant</p>
    <h1 className="full" style={{marginTop:32}}><span className="ln">Software, SaaS, and automation </span><span className="ln">for work that <em>has to hold up.</em></span></h1>
    <div className="main stack" style={{marginTop:48}}><p className="lead">I’m Denzel Shato. I work with businesses, ambitious founders, and individuals to turn ideas and complex challenges into thoughtfully engineered software, SaaS products, and intelligent automations — scoped clearly, built carefully, and handed over properly.</p><div className="actions"><a className="btn" href="/contact/">Discuss a project</a><a className="more" href="/work/">See the work</a></div></div>
    <div className="full index"><a href="#services"><b>Build</b><span>SaaS products and internal tools</span></a><a href="#services"><b>Automate</b><span>Workflows with human control</span></a><a href="#services"><b>Connect</b><span>APIs and business systems</span></a></div>
  </div></section>
}
function Northline(){
  return <section id="work" style={{paddingTop:0}}><NorthlineIntro/><div className="wrap g open rule"><div className="full g" style={{alignItems:"start"}}>
    <div className="stack" style={{gridColumn:"8/13",gridRow:1}}>
      <ProjectNumber number={1} kind="Flagship project"/><h2>Northline</h2>
      <p className="label">{NORTHLINE_SUBTITLE}</p>
      <p className="lead">{NORTHLINE_LEAD}</p>
      <p className="status">{NORTHLINE_STATUS}</p>
      <div className="actions project-actions"><LiveProjectLink slug="northline"/><a className="more" href="/work/northline/">Read the Northline case study</a></div>
    </div>
    <div className="project-media gap-m" style={{gridColumn:"1/8",gridRow:1}}><ProductFigure {...NORTHLINE_LIVE_FIGURE}/></div>
  </div></div></section>
}
function SupportDesk(){
  return <section style={{paddingTop:0}}><div className="wrap g open rule"><div className="full g" style={{alignItems:"start"}}>
    <div className="stack" style={{gridColumn:"1/6"}}>
      <ProjectNumber number={2}/><h2>AI Support Desk</h2>
      <p className="lead">Routine questions get answers. Urgent requests reach a person.</p>
      <p>The system checks proposed replies against staff-written guidance. If a step lacks support, it holds the reply and shows the reviewer why.</p>
      <p className="status">Demonstration with sample tickets. Live operation remains unverified.</p>
      <div className="actions project-actions"><LiveProjectLink slug="ai-support-desk"/><DemoLoginLink slug="ai-support-desk"/><a className="more" href={SUPPORT_CASE}>Read the case study</a></div>
    </div>
    <div className="project-media gap-m" style={{gridColumn:"6/13"}}><ProductFigure id="SD / 01" desktop="SD-00-overview-desktop" mobile="SD-00-overview-mobile" title="A view of the support operation" description="Ticket activity, priority breakdown and the recent queue." mobileDescription="Ticket totals, escalations and requests awaiting review." alt="AI Support Desk dashboard showing fictional ticket counts, activity and requests."/></div>
  </div></div></section>
}
function Taskly(){
  return <section style={{paddingTop:0}}><div className="wrap g open rule"><div className="full g" style={{alignItems:"start"}}>
    <div className="stack" style={{gridColumn:"8/13",gridRow:1}}><ProjectNumber number={3}/><h2>Taskly</h2><p className="lead">One workspace for an agency and its clients.</p><p>Clients can check progress, find invoices and share feedback in one place. The agency manages the work from a separate team view.</p><p className="status">In development. PDF export and stricter profile privacy are still to be finished.</p><div className="actions project-actions"><LiveProjectLink slug="taskly"/><a className="more" href="/work/taskly/">Read the Taskly case study</a></div></div>
    <div className="project-media gap-m" style={{gridColumn:"1/8",gridRow:1}}><ProductFigure id="TK / 01" desktop="TK-01-project-desktop" mobile="TK-01-project-mobile" title="The agency project workspace" description="Progress, team, comments and project finances in one view." mobileDescription="Project status, priority and progress on a narrow screen." alt="Taskly project detail for a fictional commerce portal redesign."/></div>
  </div></div></section>
}
function ChatFlow(){
  return <section style={{paddingTop:0}}><div className="wrap g open rule"><div className="full g" style={{alignItems:"start"}}>
    <div className="stack" style={{gridColumn:"1/6"}}><ProjectNumber number={4}/><h2>ChatFlow</h2><p className="lead">Conversations, read receipts, and calls in one focused product.</p><p>A two-person messaging app with typing indicators, voice and video calling, and call history. It is a study in real-time interaction and in deciding exactly who may change what.</p><p className="status">Project build. Profile privacy needs tightening, and release checks are outstanding, before real-world use.</p><div className="actions project-actions"><LiveProjectLink slug="chatflow"/><DemoLoginLink slug="chatflow"/><a className="more" href="/work/chatflow/">Read the ChatFlow case study</a></div></div>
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
    <Northline/><SupportDesk/><Taskly/><ChatFlow/><Bottleneck/><Services/><Process/>
    <section id="about" style={{paddingTop:0}}><div className="wrap g open rule"><p className="label side">About</p><div className="main"><p className="serif">I’m Denzel Shato, also known as Dee, an independent developer based in Harare, Zimbabwe. I like the point where product thinking meets engineering: making the common path simple and deciding what happens when it isn’t. I mostly build with Next.js, React, TypeScript, and Firebase.</p><a className="more" href="/about/">More about my approach</a></div></div></section>
    <section id="contact" className="contact"><div className="wrap g"><p className="label side">Contact</p><div className="main stack"><h2 className="big">Have something that <em>needs to work?</em></h2><p className="lead">Send a few lines about the problem, who uses the system, and your timing. Please leave out passwords and customer data.</p><p><a className="addr" href={CONTACT.emailHref}>{CONTACT.email}</a></p><div className="second"><a className="more" href="/contact/">Prepare an enquiry</a><a className="more" href={CONTACT.whatsapp}>Message on WhatsApp</a><a className="more" href={CONTACT.github}>GitHub</a></div></div></div></section>
  </>
}
