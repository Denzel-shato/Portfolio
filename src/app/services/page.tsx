import {pageMetadata} from "@/content/metadata";
import {PageIntro,Closing} from "@/components/page-frame";
import {SERVICES,PROCESS} from "@/content/site";
export const metadata=pageMetadata("/services/");
const details=[
 {items:["Client portals and business dashboards","Scoped SaaS products and internal applications","Authentication, role-aware workflows and data integrations"],proof:"See Taskly",href:"/work/taskly/"},
 {items:["Intake, classification and routing workflows","Knowledge-grounded AI assistance and human review","Retry, duplicate and failure-handling design"],proof:"See AI Support Desk",href:"/work/ai-support-desk/"},
 {items:["Desktop and mobile flow reviews","Usability, clarity, trust and conversion friction","A written, prioritized set of findings and next steps"],proof:"See the selected work",href:"/work/"},
 {items:["Webhook and API connections","Data synchronization between existing systems","Operational handover and documented failure paths"],proof:"See AI Support Desk",href:"/work/ai-support-desk/"}
] as const;
export default function ServicesPage(){return <>
 <PageIntro label="Services" title={<>Bring me the <em>messy part.</em></>} lead="Defined pieces of software and automation work for founders, SaaS companies and development agencies. Start with the problem, then agree on the right deliverable."/>
 <section style={{paddingTop:0}}><div className="wrap"><div className="open rule">{SERVICES.map((s,i)=><div className="service-detail" key={s.title}><p className="label service-number">0{i+1}</p><h2 className="service-title">{s.title}</h2><div className="service-body stack"><p className="lead">{s.description}</p><ul>{details[i].items.map(x=><li key={x}>{x}</li>)}</ul><a className="more" href={details[i].href}>{details[i].proof}</a>{i===1&&<div><a className="more" href="/bottleneck/?estimate=1">Estimate time saved with your own numbers</a></div>}</div></div>)}</div></div></section>
 <section style={{paddingTop:0}}><div className="wrap g open rule"><p className="label side">For agencies</p><div className="main stack"><h2>A defined part of a larger build.</h2><p className="lead">An agency can bring me in to implement a scoped dashboard, integration, portal or workflow alongside its existing team.</p><p>We agree the interfaces, responsibilities, review checkpoints and handover before work begins. I do not need to replace the rest of your delivery process.</p></div></div></section>
 <section style={{paddingTop:0}} id="process"><div className="wrap"><div className="g open rule"><p className="label side">Working together</p><h2 className="main">From rough problem to <em>clean handover.</em></h2></div><div className="steps">{PROCESS.map((s,i)=><div key={s.title}><span className="label">0{i+1}</span><h3>{s.title}</h3><p>{s.description}</p></div>)}</div></div></section>
 <Closing/>
 </>}
