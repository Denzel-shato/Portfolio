import type {Metadata} from "next";
export const ORIGIN="https://denzelshato.com";
const PAGES={
  "/": {
    "title": "Denzel Shato — Software, SaaS & Automation Consultant",
    "description": "Thoughtfully engineered custom software, SaaS products, automation, and integrations for businesses, founders, and individuals."
  },
  "/work/": {
    "title": "Selected work",
    "description": "Four software projects: Northline, AI Support Desk, Taskly and ChatFlow."
  },
  "/work/northline/": {
    "title": "Northline",
    "description": "A case study of Northline, an operations workspace with risk prioritization, order and dispatch management, and a conversational voice assistant."
  },
  "/work/ai-support-desk/": {
    "title": "AI Support Desk",
    "description": "An evidence-led case study on grounded support automation, human review and delivery reconciliation."
  },
  "/work/taskly/": {
    "title": "Taskly",
    "description": "A case study in agency-client workflows, relationship-based data and invoice state."
  },
  "/work/chatflow/": {
    "title": "ChatFlow",
    "description": "A case study in real-time conversations, read receipts and call signaling."
  },
  "/services/": {
    "title": "Services",
    "description": "Custom software and SaaS, AI automation, UX consulting and API integrations."
  },
  "/about/": {
    "title": "About",
    "description": "Denzel Shato, independent software developer and automation consultant based in Harare, Zimbabwe."
  },
  "/contact/": {
    "title": "Contact",
    "description": "Discuss a software, SaaS, automation or product consulting project."
  },
  "/privacy/": {
    "title": "Privacy",
    "description": "How this portfolio handles information and contact enquiries."
  }
} as const;
export function pageMetadata(path:keyof typeof PAGES):Metadata{
 const page=PAGES[path];
 const socialTitle=path==="/"?page.title:page.title+" | Denzel Shato";
 return {title:path==="/"?{absolute:page.title}:page.title,description:page.description,
  alternates:{canonical:ORIGIN+path},
  openGraph:{type:"website",siteName:"Denzel Shato",locale:"en_US",url:ORIGIN+path,title:socialTitle,description:page.description,images:[{url:ORIGIN+"/social-card.png",width:1200,height:630,alt:"Denzel Shato — Software, SaaS, and automation for work that has to hold up."}]},
  twitter:{card:"summary_large_image",title:socialTitle,description:page.description,images:[ORIGIN+"/social-card.png"]}
 };
}
