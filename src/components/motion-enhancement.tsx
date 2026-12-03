"use client";
import {useEffect,useRef,useState} from "react";

type Capture={src:string;title:string;alt:string;width:number;height:number};

export function MotionEnhancement(){
  const [capture,setCapture]=useState<Capture|null>(null);
  const [actual,setActual]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  const closeButton=useRef<HTMLButtonElement>(null);
  const opener=useRef<HTMLAnchorElement|null>(null);
  const scrollArea=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const menu=document.querySelector<HTMLDetailsElement>("header details");
    const closeOnLink=(e:MouseEvent)=>{if(e.target instanceof Element&&e.target.closest("a")&&menu)menu.open=false;};
    const closeOnEscape=(e:KeyboardEvent)=>{if(e.key==="Escape"&&menu?.open){menu.open=false;menu.querySelector("summary")?.focus();}};
    const outside=(e:PointerEvent)=>{if(menu?.open&&e.target instanceof Node&&!menu.contains(e.target))menu.open=false;};
    const desktop=window.matchMedia("(min-width: 900px)");
    const resize=()=>{if(desktop.matches&&menu)menu.open=false;};
    menu?.addEventListener("click",closeOnLink);document.addEventListener("keydown",closeOnEscape);
    document.addEventListener("pointerdown",outside);desktop.addEventListener("change",resize);window.addEventListener("resize",resize);resize();

    const markCurrent=()=>{
      const path=window.location.pathname;
      const hash=window.location.hash;
      for(const link of document.querySelectorAll<HTMLAnchorElement>("header a[href]")){
        const url=new URL(link.href);
        const exact=url.pathname===path&&url.hash===hash;
        const section=url.pathname==="/work/"&&path.startsWith("/work/");
        if(exact)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");
        if(exact||section)link.dataset.active="true";else delete link.dataset.active;
      }
    };
    markCurrent();window.addEventListener("hashchange",markCurrent);window.addEventListener("pageshow",markCurrent);

    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer:IntersectionObserver|undefined;
    const configure=()=>{
      observer?.disconnect();document.documentElement.classList.remove("js");
      if(media.matches||!("IntersectionObserver" in window))return;
      document.documentElement.classList.add("js");
      observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
        if(isIntersecting){target.classList.add("in");observer?.unobserve(target);}
      }),{threshold:.08});
      document.querySelectorAll(".rule,.shot").forEach(el=>{if(!el.classList.contains("in"))observer?.observe(el)});
    };
    configure();media.addEventListener("change",configure);

    const inspect=(e:MouseEvent)=>{
      if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!(e.target instanceof Element)||typeof HTMLDialogElement==="undefined"||typeof HTMLDialogElement.prototype.showModal!=="function")return;
      const link=e.target.closest<HTMLAnchorElement>("a[data-capture-link]");
      if(!link)return;
      const width=Number(link.dataset.captureWidth),height=Number(link.dataset.captureHeight);
      const src=new URL(link.href);
      if(src.origin!==location.origin||!src.pathname.startsWith("/work-images/")||!Number.isFinite(width)||width<=0||!Number.isFinite(height)||height<=0)return;
      e.preventDefault();
      opener.current=link;setActual(false);setCapture({src:src.pathname,title:link.dataset.captureTitle||"Product screenshot",alt:link.dataset.captureAlt||"Product interface",width,height});
    };
    document.addEventListener("click",inspect);
    return ()=>{
      observer?.disconnect();media.removeEventListener("change",configure);document.documentElement.classList.remove("js");
      menu?.removeEventListener("click",closeOnLink);document.removeEventListener("keydown",closeOnEscape);document.removeEventListener("pointerdown",outside);
      desktop.removeEventListener("change",resize);window.removeEventListener("resize",resize);window.removeEventListener("hashchange",markCurrent);window.removeEventListener("pageshow",markCurrent);
      document.removeEventListener("click",inspect);
    };
  },[]);

  useEffect(()=>{
    if(!capture||!dialog.current)return;
    const d=dialog.current;
    if(!d.open)d.showModal();
    document.documentElement.classList.add("capture-modal-open");
    closeButton.current?.focus();
    return ()=>{document.documentElement.classList.remove("capture-modal-open");};
  },[capture]);
  function dismiss(){
    document.documentElement.classList.remove("capture-modal-open");
    dialog.current?.close();
  }
  function onClose(){
    document.documentElement.classList.remove("capture-modal-open");
    setCapture(null);setActual(false);
    const link=opener.current;
    opener.current=null;
    if(link?.isConnected)link.focus({preventScroll:true});
  }
  function toggleActual(){
    setActual(v=>!v);
    scrollArea.current?.scrollTo(0,0);
  }
  if(!capture)return null;
  return <dialog ref={dialog} className="capture-dialog" aria-labelledby="capture-dialog-title" onClose={onClose} onCancel={e=>{e.preventDefault();dismiss();}}>
    <div className="capture-dialog-shell">
      <div className="capture-dialog-heading"><div><p className="label">Product evidence · synthetic demo data</p><h2 id="capture-dialog-title">{capture.title}</h2></div><button type="button" ref={closeButton} className="viewer-control" onClick={dismiss}>Close <span aria-hidden="true">×</span></button></div>
      <div className="capture-toolbar"><button type="button" className="viewer-control" aria-pressed={actual} onClick={toggleActual}>Actual pixels</button><span className="label">{capture.width} × {capture.height} px</span><a className="viewer-control" href={capture.src} target="_blank" rel="noopener noreferrer">Open original <span className="visually-hidden">(new tab)</span><span aria-hidden="true">↗</span></a></div>
      <div ref={scrollArea} tabIndex={0} role="region" aria-label="Scrollable product screenshot" className={"capture-scroll"+(actual?" actual":"")}><img src={capture.src} alt={capture.alt} width={capture.width} height={capture.height}/></div>
      <p className="label viewer-hint">{actual?"Scroll to inspect the original pixels.":"Fitted to the window. Choose Actual pixels to inspect fine details."}</p>
    </div>
  </dialog>
}
