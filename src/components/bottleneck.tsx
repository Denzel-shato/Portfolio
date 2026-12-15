"use client";

import {useEffect, useRef, useState} from "react";
import {createDepot} from "./depot";
import "./bottleneck.css";

const play = "/bottleneck/";
const cover = "/bottleneck/sets/shipping.webp";
const sheet = "/bottleneck/crew/shipping.webp";

function DepotPreview(){
  const frame=useRef<HTMLCanvasElement>(null);
  const [paused,setPaused]=useState(false);
  const renderer=useRef<ReturnType<typeof createDepot>|null>(null);

  useEffect(()=>{
    const canvas=frame.current!;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    motion.addEventListener("change",sync);
    let visible=false, id=0, last=0;
    function tick(now:number){
      id=requestAnimationFrame(tick);
      if(now-last<42)return;
      const elapsed=Math.min(.4,(now-last)/1000);
      last=now;
      renderer.current?.(Math.min(.10,elapsed));
    }
    function sync(){
      cancelAnimationFrame(id);
      if(visible&&!document.hidden&&!paused&&!motion.matches){
        renderer.current??=createDepot(canvas,sheet);
        last=performance.now();
        id=requestAnimationFrame(tick);
      }
    }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
    observer.observe(canvas);
    document.addEventListener("visibilitychange",sync);
    return ()=>{
      observer.disconnect();cancelAnimationFrame(id);
      document.removeEventListener("visibilitychange",sync);
      motion.removeEventListener("change",sync);
    };
  },[paused]);

  return <div className="depot">
    <a className="depot-link" href={play+"#shipping"} aria-label="Explore the order fulfilment example in Bottleneck">
      <img src={cover} loading="lazy" alt="" width="1672" height="942"/>
      <canvas ref={frame} width="1254" height="707" aria-hidden="true"/>
      <div className="depot-film" aria-hidden="true">
        <span className="depot-caption">Orders ready in one simulated hour</span>
        <div className="depot-measure">
          <span>By hand</span><i><b style={{width:"37.5%"}}/></i><strong>15</strong>
          <span>Automatic labels</span><i><b style={{width:"100%"}}/></i><strong>40</strong>
        </div>
      </div>
    </a>
    <button type="button" className="depot-pause" onClick={()=>setPaused(v=>!v)}
      aria-label={paused?"Resume preview":"Pause preview"}>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
        <path d={paused?"M4 2l10 6-10 6z":"M3 2h3v12H3zM10 2h3v12h-3z"}/>
      </svg>
    </button>
  </div>
}

export function Bottleneck(){
  return <section className="bn" id="bottleneck" aria-labelledby="bn-title">
    <div className="wrap">
      <div className="bn-row open rule">
        <DepotPreview/>
        <div className="bn-copy">
          <p className="label">How I approach automation</p>
          <h2 id="bn-title">Bottleneck</h2>
          <p className="lead">Where would custom software save your team the most time?</p>
          <p>I built Bottleneck to show how I decide what’s worth automating. Take a shop where staff retype every delivery address.</p>
          <p>I’d connect checkout to the courier so labels print automatically and staff only check incomplete addresses.</p>
          <p>Compare two options for a task your team handles and estimate the hours each could save per month.</p>
          <div className="bn-actions">
            <a className="more" href={play}>Explore five workflows</a>
            <a className="more" href={play+"?estimate=1"}>Use my own numbers</a>
          </div>
        </div>
      </div>
    </div>
  </section>
}
