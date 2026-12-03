"use client";
import {useEffect} from "react";
export function MotionEnhancement(){
  useEffect(()=>{
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(media.matches||!("IntersectionObserver" in window))return;
    const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
      if(isIntersecting){target.classList.add("in");observer.unobserve(target);}
    }),{threshold:.1});
    document.documentElement.classList.add("js");
    document.querySelectorAll(".rule,.shot").forEach(el=>observer.observe(el));
    const stop=()=>{if(media.matches){observer.disconnect();document.documentElement.classList.remove("js");}};
    media.addEventListener("change",stop);
    return ()=>{observer.disconnect();media.removeEventListener("change",stop);document.documentElement.classList.remove("js");};
  },[]);
  return null;
}
