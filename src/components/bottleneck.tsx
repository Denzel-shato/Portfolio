"use client";
import {useRef,useState} from "react";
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
  const modal = useRef<HTMLDialogElement>(null);
  function change(delta:number){
    select(i=>(i+delta+scenarios.length)%scenarios.length);
    choose(null);
  }
  const controls=(
    <div className="bn-controls">
      <button type="button" aria-label="Previous business" onClick={()=>change(-1)}>←</button>
      <button type="button" aria-label="Next business" onClick={()=>change(1)}>→</button>
    </div>
  );
  return <section id="bottleneck" className="bn" aria-labelledby="bn-title">
    <div className="wrap">
      <div className="bn-row open rule">
        <figure className="bn-media">
          <img key={scene.id} src={`/scenes/${scene.id}.webp`} width="1440" height="810" alt="" loading="lazy"/>
          <figcaption>
            <span aria-live="polite"><span className="bn-count">0{index+1} / 05</span>{scene.name}</span>
            {controls}
          </figcaption>
        </figure>
        <div className="stack bn-copy">
          <p className="label">Interactive simulation</p>
          <h2 id="bn-title">Bottleneck</h2>
          <p className="lead">Which task would you automate first?</p>
          <p>Step into one of five businesses facing a deadline. Choose a task for software to handle and see how much more the same team can finish in an hour.</p>
          <div className="actions"><button className="btn" type="button" aria-haspopup="dialog" onClick={()=>{choose(null);modal.current?.showModal()}}>Try a round <span aria-hidden="true">→</span></button></div>
        </div>
      </div>
    </div>
    <dialog ref={modal} aria-labelledby="bn-round">
      <div className="bn-top"><span className="label">Bottleneck · Sample round</span>
        <button type="button" aria-label="Close round" onClick={()=>modal.current?.close()}>×</button>
      </div>
      <div className="bn-top"><h3 id="bn-round" aria-live="polite">{scene.name}</h3>{controls}</div>
      <p>{scene.goal}</p>
      <fieldset><legend>Choose one task to automate</legend>
        {scene.choices.map(([label],i)=><button type="button" key={i} aria-pressed={task===i} onClick={()=>choose(i)}>{label}</button>)}
      </fieldset>
      <p role="status" className="bn-result">{task===null
        ? <>By hand, one person finishes <strong>{scene.manual} {scene.unit}</strong> in an hour.</>
        : <><strong>{scene.manual} → {scene.choices[task][1]} {scene.unit}</strong> in the same hour.</>}
      </p>
    </dialog>
    <noscript><style>{".bn-controls,.bn-copy .actions{display:none}"}</style><p className="wrap">In the online store simulation, automatic labels increase orders ready for pickup from 15 to 40 in one hour.</p></noscript>
  </section>
}
