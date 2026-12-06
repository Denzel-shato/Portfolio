import {LIVE_PROJECTS,type LiveProjectSlug} from "@/content/site";

export function LiveProjectLink({slug,primary=true}:{slug:LiveProjectSlug;primary?:boolean}){
 const p=LIVE_PROJECTS[slug];
 return <a className={primary?"btn live-project-link":"more live-project-link"} href="/contact/" aria-label={"Request a guided demo: "+p.title}>Request a guided demo <span aria-hidden="true">↗</span></a>
}

export function DemoLoginLink({slug}:{slug:LiveProjectSlug}){
 return <a className="more demo-login-link" href={"/work/"+slug+"/#demo-access"}>Demo access details</a>;
}

export function DemoAccess({slug}:{slug:LiveProjectSlug}){
 return <div className="wrap g demo-access" id="demo-access">
   <p className="label side">Product demonstration</p>
   <div className="main stack">
     <h2>Explore the product.</h2>
     <p>The screenshots and case study below show the application using fictional records. Hosted demonstrations are available by arrangement while public access is being reviewed.</p>
     <div className="actions project-actions"><LiveProjectLink slug={slug}/></div>
   </div>
 </div>
}
