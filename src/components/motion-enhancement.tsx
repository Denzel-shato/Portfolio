"use client";
import {useEffect} from "react";
export function MotionEnhancement(){
  useEffect(()=>{
    const menu=document.querySelector<HTMLDetailsElement>("header details");
    const closeOnLink=(e:MouseEvent)=>{if(e.target instanceof Element&&e.target.closest("a")&&menu)menu.open=false;};
    const closeOnEscape=(e:KeyboardEvent)=>{if(e.key==="Escape"&&menu?.open){menu.open=false;menu.querySelector("summary")?.focus();}};
    menu?.addEventListener("click",closeOnLink);document.addEventListener("keydown",closeOnEscape);
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer:IntersectionObserver|undefined;
    const configure=()=>{
      observer?.disconnect();document.documentElement.classList.remove("js");
      if(media.matches||!("IntersectionObserver" in window))return;
      document.documentElement.classList.add("js");
      observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
        if(isIntersecting){target.classList.add("in");observer?.unobserve(target);}
      }),{threshold:.1});
      document.querySelectorAll(".rule,.shot").forEach(el=>observer?.observe(el));
    };
    configure();media.addEventListener("change",configure);
    return ()=>{observer?.disconnect();media.removeEventListener("change",configure);document.documentElement.classList.remove("js");menu?.removeEventListener("click",closeOnLink);document.removeEventListener("keydown",closeOnEscape);};
  },[]);
  return null;
}
