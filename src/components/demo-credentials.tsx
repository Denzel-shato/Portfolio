"use client";
import {useEffect,useRef,useState} from "react";

export function DemoCredentials({label,login,password}:{label:string;login:string;password:string}){
 const [ready,setReady]=useState(false),[notice,setNotice]=useState("");
 const revision=useRef(0);
 const loginRef=useRef<HTMLElement>(null),passwordRef=useRef<HTMLElement>(null);
 useEffect(()=>{setReady(true)},[]);
 async function copy(which:"login"|"password"){
   const id=++revision.current;
   try{
     if(!navigator.clipboard)throw Error("Clipboard unavailable");
     await navigator.clipboard.writeText(which==="login"?login:password);
     if(id===revision.current)setNotice((which==="login"?label:"Password")+" copied.");
   }catch{
     if(id!==revision.current)return;
     const el=(which==="login"?loginRef:passwordRef).current;
     if(el){const range=document.createRange();range.selectNodeContents(el);const selection=window.getSelection();selection?.removeAllRanges();selection?.addRange(range);}
     setNotice("Automatic copy unavailable. Select and copy the value manually.");
   }
 }
 return <div className="demo-credentials">
   <p className="label demo-credentials-heading">Shared demo credentials</p>
   <dl>
     <div className="demo-credential"><dt>{label}</dt><dd><code ref={loginRef}>{login}</code>{ready&&<button className="viewer-control" type="button" onClick={()=>copy("login")} aria-label={"Copy demo "+label.toLowerCase()}>Copy</button>}</dd></div>
     <div className="demo-credential"><dt>Password</dt><dd><code ref={passwordRef}>{password}</code>{ready&&<button className="viewer-control" type="button" onClick={()=>copy("password")} aria-label="Copy demo password">Copy</button>}</dd></div>
   </dl>
   <p className="label demo-copy-status" role="status" aria-live="polite">{notice}</p>
 </div>
}
