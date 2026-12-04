import {pageMetadata} from "@/content/metadata";
import {PageIntro} from "@/components/page-frame";
import {ProjectBrief} from "@/components/project-brief";
import {CONTACT} from "@/content/site";
export const metadata=pageMetadata("/contact/");
export default function Contact(){return <>
 <PageIntro label="Contact" title={<>Have something that <em>needs to work?</em></>} lead="A few useful details are enough to start a conversation. Tell me what you’re building, who it serves and where you need help."/>
 <section style={{paddingTop:0}}><div className="wrap open rule brief-grid"><aside className="brief-help stack"><h2>Start here.</h2><p>For a new project, it helps to know:</p><ul><li>The problem or workflow you want to improve.</li><li>Who uses the software today.</li><li>What you have already built, if anything.</li><li>Any scope or timing constraints.</li></ul><div className="meta"><p className="label">Email</p><a className="more" href={CONTACT.emailHref}>{CONTACT.email}</a><a className="more" href={CONTACT.whatsapp}>Message on WhatsApp</a></div><div className="meta"><p className="label">Prefer a conversation?</p><p>A complimentary 30-minute introductory call to discuss your project. Choose a time that works for you.</p><a className="more" href={CONTACT.consultationHref}>Book a consultation <span aria-hidden="true">&nbsp;↗</span></a></div><div className="meta"><a className="more" href="/privacy/">How contact information is handled</a></div></aside><div className="brief-form stack"><p className="label">Project brief</p><h2>Let’s define the problem.</h2><ProjectBrief/></div></div></section>
 </>}
