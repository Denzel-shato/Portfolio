import type {Metadata} from "next";
import {PageIntro,Closing} from "@/components/page-frame";
import {CONTACT} from "@/content/site";
export const metadata:Metadata={title:"About",description:"Denzel Shato, independent software developer and automation consultant based in Harare, Zimbabwe."};
export default function About(){return <>
 <PageIntro label="About · Harare, Zimbabwe" title={<>Product thinking. <em>Engineering discipline.</em></>} lead="I’m Denzel Shato, also known as Dee, an independent developer based in Harare, Zimbabwe. I work at the point where software design meets the systems underneath."/>
 <section style={{paddingTop:0}}><div className="wrap g open rule"><p className="label side">Approach</p><div className="main stack"><p className="serif">I like making the common path simple, and deciding what happens when it isn’t. A polished interface matters, but so does the behavior behind it: who can make a change, what happens when an integration fails, and what the next person needs to maintain the code.</p><p>My self-initiated projects explore those questions through support automation, agency-client workflows and real-time communication.</p><a className="more" href="/work/">Explore the work</a></div></div></section>
 <section style={{paddingTop:0}}><div className="wrap g open rule"><p className="label side">Tools</p><div className="main"><h2 style={{marginBottom:32}}>The stack follows the work.</h2><div className="list"><div><h3>Interfaces</h3><p>Next.js, React, TypeScript, Tailwind CSS</p></div><div><h3>Application data</h3><p>Firebase Authentication, Firestore and Realtime Database</p></div><div><h3>Automation and integration</h3><p>n8n, Node.js, webhooks, APIs and AI-assisted workflows</p></div></div><a className="more" href={CONTACT.github}>View GitHub</a></div></div></section>
 <Closing title="Have a problem worth solving?"/>
 </>}
