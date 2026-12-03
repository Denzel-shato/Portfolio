import type {ReactNode} from "react";
import {CONTACT} from "@/content/site";
export function PageIntro({label,title,lead,children}:{label:string;title:ReactNode;lead:string;children?:ReactNode}){
 return <section className="hero inner-hero"><div className="wrap g"><p className="label side">{label}</p><h1 className="full">{title}</h1><div className="main stack"><p className="lead">{lead}</p>{children}</div></div></section>
}
export function Closing({title="Have something that needs to work?",description="Tell me what you are trying to build, who it needs to serve, and where you are in the process."}:{title?:string;description?:string}){
 return <section className="contact"><div className="wrap g"><p className="label side">Next step</p><div className="main stack"><h2 className="big">{title}</h2><p className="lead">{description}</p><div className="actions"><a className="btn contact-button" href="/contact/">Discuss a project</a><a className="more" href={CONTACT.emailHref}>Email me</a></div></div></div></section>
}
