// Keep launch-dependent contact details centralized.
export const CONTACT={email:"hello@denzelshato.com",emailHref:"mailto:hello@denzelshato.com",consultationHref:"https://cal.com/denzel-shato/introductory-consultation",whatsapp:"https://wa.me/263788687437",github:"https://github.com/Denzel-shato"} as const;
export const SUPPORT_CASE="/work/ai-support-desk/";
export const NAVIGATION=[{label:"Work",href:"/work/"},{label:"Services",href:"/services/"},{label:"Process",href:"/#process"},{label:"About",href:"/about/"},{label:"Contact",href:"/contact/"}] as const;
export const SERVICES=[
 {title:"Custom software and SaaS",description:"A first product, client portal, dashboard, or internal tool, scoped to something you can put in front of users and judge."},
 {title:"AI and workflow automation",description:"Take repetitive handling off your team while keeping approval where judgment matters."},
 {title:"Product and UX consulting",description:"A clear-eyed review of a product or flow, with a prioritized list of what to change and why."},
 {title:"API and systems integration",description:"Make your tools pass work to each other, with a plan for retries, duplicates, and failures."}
] as const;
export const PROCESS=[
 {title:"Talk it through",description:"The problem, who it affects, and whether I’m the right person."},
 {title:"Agree the scope",description:"What will be built, what won’t, the main risks, and a timeline, in writing."},
 {title:"Review working software",description:"You see progress you can try and redirect early."},
 {title:"Take it over",description:"Code, setup notes, known limitations, and an agreed period for fixing launch issues."}
] as const;

/** Known hosted project URLs. Deployment health and dedicated demo access must be verified before launch. */
export const LIVE_PROJECTS={
 "northline":{title:"Northline",url:"https://operations-desk-ds26.effervescentmacaw4.chatgpt.site/"},
 "ai-support-desk":{title:"AI Support Desk",url:"https://ai-support-desk-seven.vercel.app/login"},
 "taskly":{title:"Taskly",url:"https://tasklyproject.vercel.app/"},
 "chatflow":{title:"ChatFlow",url:"https://chat-flow-41057.web.app/"}
} as const;
export type LiveProjectSlug=keyof typeof LIVE_PROJECTS;
