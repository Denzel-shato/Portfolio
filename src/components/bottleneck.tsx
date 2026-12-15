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
  const [minute,setMinute]=useState(32);
  const timing=useRef(32);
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
      // Four minutes of manual work per order. Hold at the deadline before looping.
      timing.current=(timing.current+elapsed*2.5)%70;
      setMinute(Math.min(60,Math.floor(timing.current)));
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
    <a className="depot-link" href={play} aria-label="Open the full Bottleneck simulation">
      <img src={cover} loading="lazy" alt="" width="1672" height="942"/>
      <canvas ref={frame} width="1254" height="707" aria-hidden="true"/>
      <div className="depot-film" aria-hidden="true">
        <div className="depot-brand">
          <svg viewBox="0 0 24 30" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M2 2h20M2 28h20M5 2v4c0 5 7 6 7 9s-7 4-7 9v4M19 2v4c0 5-7 6-7 9s7 4 7 9v4"/>
            <path fill="currentColor" stroke="none" d="M7 7h10l-5 6zM6 26l6-5 6 5z"/>
          </svg>
          Bottleneck
        </div>
        <div className="depot-info">
          <div className="depot-title">
            <span>Online store</span>
            <strong>North Depot</strong>
          </div>
          <div className="depot-clock">
            <span>{minute===60?"Courier arrived":"Until pickup"}</span>
            <strong>{String(60-minute).padStart(2,"0")}:00</strong>
          </div>
        </div>
        <div className="depot-track"><i style={{width:minute/60*100+"%"}}/></div>
        <div className="depot-summary"><span>{Math.floor(minute/4)} of 40 orders ready</span><span>{minute===60?"25 orders late":"By hand"}</span></div>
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
          <p className="label">Interactive business simulation</p>
          <h2 id="bn-title">Bottleneck</h2>
          <p className="lead">The courier arrives in an hour. You have 40 orders and time to ship just 15.</p>
          <p>Do you automate shipping labels or tracking emails? Race the clock and see which choice gets more orders out the door.</p>
          <p>Then use your own numbers to estimate how much time your team could save each month.</p>
          <div className="bn-actions">
            <a className="btn" href={play}>Play Bottleneck <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M2 10h15m-6-6 6 6-6 6"/></svg></a>
            <span>5 scenarios · No sign-up</span>
          </div>
        </div>
      </div>
    </div>
  </section>
}
