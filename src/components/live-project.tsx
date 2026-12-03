import {CONTACT,LIVE_PROJECTS,type LiveProjectSlug} from "@/content/site";

export function LiveProjectLink({slug,primary=true}:{slug:LiveProjectSlug;primary?:boolean}){
 const p=LIVE_PROJECTS[slug];
 return <a className={primary?"btn live-project-link":"more live-project-link"} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={"Explore live demo: "+p.title+" (new tab)"}>Explore live demo <span aria-hidden="true">↗</span></a>
}

export function DemoAccess({slug}:{slug:LiveProjectSlug}){
 const p=LIVE_PROJECTS[slug];
 const access=CONTACT.emailHref+"?subject="+encodeURIComponent(p.title+" — demo access");
 return <div className="wrap g demo-access">
   <p className="label side">Live application</p>
   <div className="main stack">
     <h2>Explore the product.</h2>
     <p>The hosted application is separate from these fictional-data screenshots. If you need an account to explore it, request demo access before entering any real customer or business information.</p>
     <div className="actions project-actions"><LiveProjectLink slug={slug}/><a className="more" href={access}>Request demo access</a></div>
   </div>
 </div>
}
