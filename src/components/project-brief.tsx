"use client";
import {useEffect,useState,type FormEvent} from "react";
import {CONTACT,SERVICES} from "@/content/site";
const options=SERVICES.map(s=>s.title);
export function ProjectBrief(){
 const [ready,setReady]=useState(false),[draft,setDraft]=useState(""),[notice,setNotice]=useState("");
 useEffect(()=>setReady(true),[]);
 function prepare(event:FormEvent<HTMLFormElement>){
   event.preventDefault();
   const data=new FormData(event.currentTarget);
   const value=(key:string)=>String(data.get(key)??"").trim();
   const name=value("name"),email=value("email"),kind=value("kind"),details=value("details"),timing=value("timing");
   if(!name||!email||!details){setNotice("Please enter your name, email and project details.");return;}
   const body=["Hello Denzel,","","I’d like to discuss a project.","","Name: "+name,"Email: "+email,"Type of work: "+(kind||"Not sure yet"),"Timing: "+(timing||"To discuss"),"","Project details:",details].join("\n");
   setDraft(body);setNotice("Your email draft is ready. Nothing has been sent.");
 }
 const mailHref=CONTACT.emailHref+"?subject="+encodeURIComponent("Project enquiry")+"&body="+encodeURIComponent(draft);
 if(!ready)return <p className="form-note">Send your project details directly to <a className="more" href={CONTACT.emailHref}>{CONTACT.email}</a>.</p>;
 return <div className="stack"><form onSubmit={prepare} onChange={()=>{if(draft){setDraft("");setNotice("Your details changed. Prepare a new draft before opening your email app.");}}}>
  <div className="form-pair"><div className="form-field"><label htmlFor="brief-name">Your name (required)</label><input id="brief-name" name="name" autoComplete="name" required maxLength={100}/></div><div className="form-field"><label htmlFor="brief-email">Email (required)</label><input id="brief-email" name="email" type="email" autoComplete="email" required maxLength={254}/></div></div>
  <div className="form-field"><label htmlFor="brief-kind">What are you working on?</label><select id="brief-kind" name="kind" defaultValue=""><option value="">Not sure yet</option>{options.map(x=><option key={x}>{x}</option>)}</select></div>
  <div className="form-field"><label htmlFor="brief-timing">Timing (optional)</label><input id="brief-timing" name="timing" maxLength={120} placeholder="e.g. January, or still exploring"/></div>
  <div className="form-field"><label htmlFor="brief-details">Tell me about the project (required)</label><textarea id="brief-details" name="details" required maxLength={1600} rows={6} aria-describedby="brief-help"/><small id="brief-help">What needs to work? Who will use it? Please leave out passwords, customer data and other sensitive information. Maximum 1,600 characters.</small></div>
  <div className="actions"><button type="submit" className="btn">Prepare email draft</button><a className="more" href={CONTACT.emailHref}>Email directly instead</a></div>
  <p className="form-note">This prepares an email locally in your browser. It does not submit your information to a server, send a message, or reserve a booking.</p>
 </form>
 <p className="form-status" role="status" aria-live="polite">{notice}</p>
 {draft&&<div className="stack"><h3>Review your draft</h3><div className="draft-output">{draft}</div><a className="btn" href={mailHref}>Open email app</a><p className="form-note">Review and send from your email app. If the link does not work, copy the draft text and email it manually.</p></div>}
 </div>
}
