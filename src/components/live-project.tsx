import {LIVE_PROJECTS,type LiveProjectSlug} from "@/content/site";
import {DemoCredentials} from "@/components/demo-credentials";

const accounts:Partial<Record<LiveProjectSlug,{label:string;login:string;password:string}>>={
 "ai-support-desk":{label:"Username",login:"admin",password:"qwertyuiopM1"},
 "chatflow":{label:"Email",login:"guest@chatflow.com",password:"ChatFlow2026"}
};

export function LiveProjectLink({slug,primary=true}:{slug:LiveProjectSlug;primary?:boolean}){
 const p=LIVE_PROJECTS[slug];
 return <a className={primary?"btn live-project-link":"more live-project-link"} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={"Explore live demo: "+p.title+" (new tab)"}>Explore live demo <span aria-hidden="true">↗</span></a>
}

export function DemoLoginLink({slug}:{slug:LiveProjectSlug}){
 return accounts[slug]?<a className="more demo-login-link" href={"/work/"+slug+"/#demo-access"}>Demo login details</a>:null;
}

export function DemoAccess({slug}:{slug:LiveProjectSlug}){
 const account=accounts[slug];
 return <div className="wrap g demo-access" id="demo-access">
   <p className="label side">Live application</p>
   <div className="main stack">
     <h2>Explore the product.</h2>
     {account?<>
       <p>Use the shared demonstration account to explore the hosted application. Other visitors may use this account. Please do not enter personal information, customer records or real business data.</p>
       <DemoCredentials {...account}/>
       {slug==="ai-support-desk"&&<p className="demo-note">This public demonstration is read-only. Explore the fictional tickets, responses and knowledge base; changes and outbound emails are disabled in the dashboard.</p>}
     </>:slug==="northline"?<p>Northline is publicly accessible and does not require demo credentials. Open the hosted application to explore it; all operational records are synthetic.</p>:<p>Taskly does not currently have a shared demo account. Open the hosted application to explore its sign-in and account setup experience.</p>}
     <div className="actions project-actions"><LiveProjectLink slug={slug}/></div>
   </div>
 </div>
}
