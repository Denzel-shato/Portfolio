"use client";
import {useState} from "react";
import "./bottleneck.css";

// Completed jobs at minute 60, from Bottleneck's default rounds, including human reviews.
const scenarios = [
  {id:"shipping",name:"Online store",goal:"The courier arrives in an hour. Can you get 40 orders ready?",unit:"orders",manual:15,
    choices:[["Create shipping labels",40],["Send tracking emails",19]]},
  {id:"support",name:"Customer support",goal:"The shift ends in an hour. Can you answer 24 tickets?",unit:"tickets",manual:10,
    choices:[["Route incoming tickets",11],["Reply to routine questions",24]]},
  {id:"agency",name:"Client projects",goal:"Your client review starts in an hour. Can you organise 30 files?",unit:"files",manual:20,
    choices:[["File client uploads",30],["Confirm each upload",27]]},
  {id:"insurance",name:"Insurance agency",goal:"Agents start calling in an hour. Can you prepare 30 renewal files?",unit:"files",manual:12,
    choices:[["Sync client details",30],["Notify agents",14]]},
  {id:"property",name:"Property management",goal:"You have an hour to book 24 maintenance visits. Can you fit them all in?",unit:"visits",manual:15,
    choices:[["Log requests",18],["Match and book slots",24]]}
] as const;

export function Bottleneck(){
  const [index,select] = useState(0);
  const [task,choose] = useState<number|null>(null);
  const scene = scenarios[index];
  const total = task===null ? null : scene.choices[task][1];
  return <section className="bn" id="bottleneck" aria-labelledby="bn-title" tabIndex={-1}>
    <img className="bn-art" key={scene.id} src={`/scenes/${scene.id}.webp`} alt="" loading="lazy" decoding="async"/>
    <div className="wrap">
      <div className="bn-heading"><b><svg aria-hidden="true" viewBox="0 0 20 24" width="18" height="22"><path fill="currentColor" d="M1 1h18v3l-7 8 7 8v3H1v-3l7-8-7-8zm4 3 5 6 5-6z"/></svg>Bottleneck</b>Interactive simulation</div>
      <div className="bn-body">
        <h2 id="bn-title">What would you<br/><em>automate first?</em></h2>
        <p aria-live="polite">{scene.goal}</p>
        <fieldset><legend>Choose one task to automate</legend>
          {scene.choices.map(([name],i)=><button key={i} type="button" aria-pressed={task===i} onClick={()=>choose(i)}>{name}</button>)}
        </fieldset>
        <div className="bn-outcome" role="status" aria-atomic="true">
          {total===null ? <>By hand, one person finishes <strong>{scene.manual} {scene.unit}</strong> in an hour.</> :
            <><strong>{scene.manual} → {total} {scene.unit}</strong> in the same hour. Try the other task.</>}
        </div>
      </div>
      <div className="bn-picker" role="group" aria-label="Choose a business">
        {scenarios.map((s,i)=><button type="button" key={s.id} aria-pressed={index===i}
          onClick={()=>{if(i!==index){select(i);choose(null)}}}><span aria-hidden="true">0{i+1}</span>{s.name}</button>)}
      </div>
      <noscript><style>{".bn fieldset,.bn-picker{display:none}"}</style><p>With automatic labels, the same person prepares 40 orders in this simulation. Enable JavaScript to try other tasks.</p></noscript>
    </div>
  </section>
}
