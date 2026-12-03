"use client";

import {useEffect,useRef,useState,type KeyboardEvent,type ReactNode,type CSSProperties} from "react";
import {SUPPORT_CASE} from "@/content/site";

const scenarios=[
 {id:"s1",title:"Covered",name:"Avery",request:"The password reset email never arrived.",proposal:"Low priority · Question · fully covered",article:"Article: “Password reset email has not arrived,” two steps",checks:[["Priority is eligible",true],["Evaluation says fully covered",true],["Cited article exists",true],["Both steps are in the article",true],["No links or addresses",true]],outcome:"Would reply, using the article’s own sentences.",status:"not_required"},
 {id:"s2",title:"Urgent",name:"Jordan",request:"Nobody on our team can sign in since this morning.",proposal:"Urgent priority · Bug · not covered",checks:[["Priority is Low or Medium",false]],reason:"Urgent priority is sufficient on its own.",outcome:"Would hold this for a person.",status:"required"},
 {id:"s3",title:"Unverifiable step",name:"Sam",request:"My CSV export is stuck on Preparing.",proposal:"Medium priority · Bug · fully covered",article:"Step: “Clear your browser cache and start the export again.”",articleActual:"The article says: “Refresh the reports page and start the export again.”",checks:[["Priority is eligible",true],["Cited article exists",true],["Proposed step is in the article",false]],reason:"step_not_in_article",outcome:"Would block the reply: that step isn’t in the article.",status:"required"}
] as const;
type Scenario=(typeof scenarios)[number];

function TraceRow({label,stage,children,className=""}:{label:string;stage:1|2|3|4;children:ReactNode;className?:string}){return <div className={`row ${className}`} data-stage={stage}><p className="label trace-stage"><span aria-hidden="true">0{stage}</span>{label}</p><div>{children}</div></div>}
function ScenarioContent({scenario:s}:{scenario:Scenario}){
  return <>
    <TraceRow label="Request" stage={1}><p className="quote">“{s.request}”</p><p className="caveat">From {s.name}</p></TraceRow>
    <TraceRow label="Model proposes" stage={2}><p>{s.proposal}{"article" in s&&<><br/>{s.article}</>}</p>{"articleActual" in s&&<p className="caveat">{s.articleActual}</p>}</TraceRow>
    <TraceRow label="Code checks" stage={3}><ul className="checks">{s.checks.map(([label,ok],i)=><li key={label} style={{"--i":i} as CSSProperties}><span>{label}</span><b className={ok?"":"fail"}>{ok?"✓ Passes":"✕ Stops here"}</b></li>)}</ul>{"reason" in s&&<p className="caveat">{s.id==="s3"?<code>{s.reason}</code>:s.reason}</p>}</TraceRow>
    <TraceRow label="Simulated outcome" stage={4} className="outcome"><span className="sim">Simulation · no email is sent</span><h3>{s.outcome}</h3><p><code>escalationStatus: {s.status}</code></p>
      {s.id==="s1"?<><div className="mail"><p className="label">Simulated email preview. Not sent.</p><p>Hello Avery, … We found guidance in our knowledge base that may help with your request.</p><p>Article: Password reset email has not arrived</p><ol><li>Check your spam or junk folder for the reset message.</li><li>Wait five minutes before requesting another reset email.</li></ol><p>These steps are general guidance and may not resolve your issue.</p></div></>:<p className="caveat">{s.id==="s2"?"In this path, the workflow notifies staff and the customer waits for an agent-approved reply.":"In this path, staff are notified, the model’s text is kept as an editable draft, and nothing goes to the customer."}</p>}
      <a className="more" href={SUPPORT_CASE+"#limits"}>How the checks work, and where they stop</a>
    </TraceRow>
  </>
}

export function ReplyTrace(){
  const [ready,setReady]=useState(false);
  const [selected,setSelected]=useState(0);
  const [sequence,setSequence]=useState(0);
  const [announcement,setAnnouncement]=useState("");
  const tabs=useRef<(HTMLButtonElement|null)[]>([]);
  const plate=useRef<HTMLDivElement>(null);
  const played=useRef(false);
  // Server output includes all scenarios for the no-JS fallback.
  useEffect(()=>{
    const index=scenarios.findIndex(s=>"#"+s.id===window.location.hash);
    if(index>=0)setSelected(index);
    setReady(true);
    // First-view motion only; never auto-advance the scenarios.
    if(!plate.current||!("IntersectionObserver" in window))return;
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting)){
        if(!played.current&&!plate.current?.contains(document.activeElement)&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
          played.current=true;setSequence(v=>v+1);
        }
        observer.disconnect();
      }
    },{threshold:.08});
    observer.observe(plate.current);
    return ()=>observer.disconnect();
  },[]);
  const select=(n:number,focus=false)=>{
    if(n!==selected){
      played.current=true;
      setSelected(n);setSequence(v=>v+1);
      setAnnouncement(scenarios[n].title+". "+scenarios[n].outcome);
    }
    if(focus)tabs.current[n]?.focus();
  };
  function replay(){
    played.current=true;setSequence(v=>v+1);
    setAnnouncement("Decision sequence replayed. "+scenarios[selected].outcome);
  }
  function keyboard(event:KeyboardEvent<HTMLButtonElement>,index:number){
    const next=({ArrowRight:(index+1)%3,ArrowLeft:(index+2)%3,Home:0,End:2} as Record<string,number>)[event.key];
    if(next!==undefined){event.preventDefault();select(next,true)}
  }
  return <div ref={plate} className={ready?"plate":"plate trace-pending"} id="tr">
    <div className="tabs" role="tablist" aria-label="Scenario">{scenarios.map((s,i)=><button type="button" role="tab" id={"t-"+s.id} key={s.id} ref={el=>{tabs.current[i]=el}} aria-controls={s.id} aria-selected={selected===i} tabIndex={ready&&selected===i?0:-1} disabled={!ready} onClick={()=>select(i)} onKeyDown={e=>keyboard(e,i)}>{s.title}</button>)}</div>
    <div className="trace-controls">
      <p className="label">Scenario <span className="trace-count">0{selected+1} / 03</span> <span className="trace-divider" aria-hidden="true">·</span> {scenarios[selected].title}</p>
      <button type="button" className="replay" onClick={replay} disabled={!ready}>Replay decision <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 7a5.2 5.2 0 1 1 1.2 4.5M3 2.8V7h4.2"/></svg></button>
    </div>
    <p className="visually-hidden" role="status" aria-live="polite">{announcement}</p>
    {scenarios.map((s,i)=><div className="trace-panel" id={s.id} key={s.id} role={ready?"tabpanel":undefined} aria-labelledby={ready?"t-"+s.id:undefined} hidden={ready&&selected!==i} tabIndex={ready?0:undefined}>
      <h3 className="trace-fallback-label">{s.title}</h3>
      <div key={s.id+(selected===i?sequence:0)} style={{"--check-count":s.checks.length} as CSSProperties} className={ready&&selected===i&&sequence>0?"play":""}><ScenarioContent scenario={s}/></div>
    </div>)}
  </div>
}
