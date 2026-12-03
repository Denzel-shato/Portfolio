import {createServer} from "node:http";
import {readFileSync,statSync,mkdirSync,writeFileSync,readdirSync} from "node:fs";
import {resolve,join,extname,sep} from "node:path";
import {gzipSync} from "node:zlib";
import {execFileSync} from "node:child_process";
import {chromium} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const root=resolve("out"), output=resolve("test-results/phase-3");
mkdirSync(output,{recursive:true});
const manifest=JSON.parse(readFileSync("docs/phase-1/captures/manifest.json","utf8"));
const assets=new Map(manifest.files.map(f=>[f.file,f]));
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json",".txt":"text/plain",".webp":"image/webp",".woff2":"font/woff2",".png":"image/png",".ico":"image/x-icon",".svg":"image/svg+xml"};
const server=createServer((req,res)=>{
  try{
    const u=new URL(req.url,"http://127.0.0.1");
    let p=resolve(root,"."+decodeURIComponent(u.pathname));
    if(!p.startsWith(root+sep)&&p!==root)throw Error("outside root");
    if(statSync(p).isDirectory())p=join(p,"index.html");
    const data=readFileSync(p);
    const type=mime[extname(p)]||"application/octet-stream";
    res.writeHead(200,{"Content-Type":type,"Cache-Control":"no-store"});
    res.end(data);
  }catch{res.writeHead(404,{"Content-Type":"text/html; charset=utf-8"});res.end(readFileSync(join(root,"404.html")));}
});
await new Promise(ok=>server.listen(0,"127.0.0.1",ok));
const origin="http://127.0.0.1:"+server.address().port;
const report={complete:false,sourceCommit:execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim(),checkedAt:new Date().toISOString(),viewportChecks:[],accessibility:[],interactions:[],initialBudgets:[],limitations:["Chromium on CI only. No physical-device, production network, mailbox, booking or live-service tests.","Transfer sizes are estimated from the local export with gzip compression, not measured on a deployed host.","Performance targets remain provisional until Phase 5."],previewFiles:[]};
const checkpoint=()=>writeFileSync(join(output,"verification.json"),JSON.stringify(report,null,2)+"\n");
checkpoint();
const check=(ok,message)=>{if(!ok)throw Error(message)};
const routes=[
 {name:"homepage",path:"/",count:5},
 {name:"work",path:"/work/",count:3},
 {name:"support-case",path:"/work/ai-support-desk/",count:5},
 {name:"taskly-case",path:"/work/taskly/",count:4},
 {name:"chatflow-case",path:"/work/chatflow/",count:4},
 {name:"services",path:"/services/",count:0},
 {name:"about",path:"/about/",count:0},
 {name:"contact",path:"/contact/",count:0},
 {name:"privacy",path:"/privacy/",count:0}
];
const sizes=[320,390,600,768,899,900,1024,1280,1440,1920];
let browser;
async function open(width,height,opts={}){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce",serviceWorkers:"block",...opts});
  const problems=[],requests=new Set();
  await context.route("**/*",route=>{
    const url=new URL(route.request().url());
    if(url.origin===origin){requests.add(url.pathname);return route.continue();}
    problems.push("External request: "+url.origin);return route.abort();
  });
  const page=await context.newPage();
  page.on("pageerror",e=>problems.push("Script error: "+e.message));
  page.on("response",r=>{if(r.status()>=400)problems.push("HTTP "+r.status()+" "+r.url())});
  await page.addInitScript(()=>{
    window.__portfolioCLS=0;
    try{new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.__portfolioCLS+=entry.value}).observe({type:"layout-shift",buffered:true})}catch{}
  });
  return {context,page,problems,requests};
}
async function load(s,route){
  await s.page.goto(origin+route.path,{waitUntil:"networkidle"});
  await s.page.evaluate(()=>document.fonts.ready);
  if(route.name==="homepage")await s.page.getByRole("tab",{name:"Covered"}).waitFor({state:"visible"});
  if(route.name==="contact")await s.page.getByRole("button",{name:"Prepare email draft"}).waitFor({state:"visible"});
}
async function images(s){
  await s.page.evaluate(async()=>{for(const im of document.images)im.loading="eager";await Promise.all([...document.images].map(im=>im.decode()));});
  await s.page.waitForTimeout(100);
}
async function geometry(s,width,route){
  const info=await s.page.evaluate(()=>{
    const visible=e=>!!e.getClientRects().length&&getComputedStyle(e).visibility!=="hidden"&&getComputedStyle(e).display!=="none";
    return {scrollWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,h1:document.querySelectorAll("h1").length,
      robots:document.querySelector('meta[name="robots"]')?.content,
      images:[...document.querySelectorAll(".shot img")].map(im=>({file:new URL(im.currentSrc).pathname.split("/").at(-1),loaded:im.complete&&im.naturalWidth>0,w:im.getBoundingClientRect().width,h:im.getBoundingClientRect().height,alt:im.alt,caption:im.closest("figure")?.innerText||""})),
      small:[...document.querySelectorAll("a,button,summary,input,select,textarea")].filter(visible).filter(e=>!e.classList.contains("skip-link")).map(e=>({text:e.innerText,w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})).filter(e=>e.w<43.5||e.h<43.5),
      activeAnimations:document.getAnimations().filter(a=>a.playState==="running").length,
      broken:[...document.querySelectorAll('a[href^="#"]')].filter(a=>a.hash.length>1&&!document.getElementById(a.hash.slice(1))).map(a=>a.hash)
    };
  });
  check(info.scrollWidth<=width+1&&info.bodyWidth<=width+1,route.name+" "+width+" overflow "+JSON.stringify(info));
  check(info.h1===1,"Expected exactly one h1");
  check(info.robots?.includes("noindex"),"Preview indexing guard missing");
  check(info.images.length===route.count,route.name+" unexpected product image count: "+info.images.length);
  for(const im of info.images){const m=assets.get(im.file);check(m&&im.loaded&&im.alt&&im.caption.includes("synthetic demo data"),"Invalid image "+JSON.stringify(im));check(Math.abs(im.w/im.h-m.width/m.height)<.015,"Distorted image "+im.file);check(im.w>0&&im.w<=width,"Wrong image size");if(width<900)check(!im.file.includes("-desktop"),"Mobile downloaded a desktop asset");}
  check(!info.small.length,route.name+" "+width+" small controls: "+JSON.stringify(info.small));
  check(!info.broken.length,"Broken fragment "+JSON.stringify(info.broken));
  check(!info.activeAnimations,"Reduced-motion animation running");
  check(!s.problems.length,JSON.stringify(s.problems));
  report.viewportChecks.push({route:route.path,width,noOverflow:true,images:info.images.map(x=>x.file),tapTargets:"44x44px",reducedMotion:true});
}
function budget(s,width,route){
  let total=0,js=0;
  for(const path of s.requests){
    let p=resolve(root,"."+decodeURIComponent(path));try{if(statSync(p).isDirectory())p=join(p,"index.html");const data=readFileSync(p);const size=[".html",".js",".css",".txt",".json"].includes(extname(p))?gzipSync(data).length:data.length;total+=size;if(extname(p)===".js")js+=size;}catch{}
  }
  return {route:route.path,width,estimatedInitialTransferBytes:total,compressedJavaScriptBytes:js,transferTargetMet:total<900000,jsTargetMet:js<130000};
}
try{
 browser=await chromium.launch({headless:true});
 for(const width of sizes)for(const route of routes){
   const s=await open(width,width<900?844:900);await load(s,route);
   if(width===390||width===1440){
     const entry=budget(s,width,route);
     entry.observedCLS=await s.page.evaluate(()=>window.__portfolioCLS||0);
     report.initialBudgets.push(entry);
   }
   await images(s);await geometry(s,width,route);
   if(width===390||width===1440){
     const axe=await new AxeBuilder({page:s.page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
     const violations=axe.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}));
     report.accessibility.push({route:route.path,width,violations});checkpoint();
     check(!violations.length,"Accessibility violations: "+JSON.stringify(violations));
     const file=route.name+"-"+width+".png";
     await s.page.screenshot({path:join(output,file),fullPage:true,animations:"disabled"});report.previewFiles.push(file);
   }
   checkpoint();await s.context.close();
 }
 const mobile=await open(390,844);await load(mobile,routes[0]);const p=mobile.page;
 const tabs=p.getByRole("tab");await tabs.first().waitFor();
 for(let i=0;i<3;i++){await tabs.nth(i).click();check(await tabs.nth(i).getAttribute("aria-selected")==="true","Wrong trace selection");check(await p.locator('[role=tabpanel]:visible').count()===1,"Trace panel count");}
 await tabs.nth(2).press("ArrowRight");check(await tabs.nth(0).getAttribute("aria-selected")==="true","Keyboard wrap");
 await p.locator("summary").click();check(await p.locator("header details").getAttribute("open")!==null,"Menu failed");
 await p.getByRole("navigation",{name:"Mobile navigation"}).getByRole("link",{name:"Work",exact:true}).click();
 await p.waitForURL("**/work/");
 check(await p.locator("header details").getAttribute("open")===null,"Menu did not close after selecting a link");
 await p.getByRole("link",{name:"Read the AI Support Desk case study",exact:true}).click();
 await p.waitForURL("**/work/ai-support-desk/");
 check(await p.getByRole("heading",{name:"AI Support Desk",exact:true,level:1}).count()===1,"Case navigation failed");
 check(!mobile.problems.length,JSON.stringify(mobile.problems));report.interactions.push("Three scenarios, arrow-key navigation, mobile menu close and real case study navigation passed.");await mobile.context.close();
 const nojs=await open(390,844,{javaScriptEnabled:false});await nojs.page.goto(origin+"/");
 check(await nojs.page.locator(".trace-panel:visible").count()===3,"No-JS fallback missing scenarios");check(await nojs.page.locator(".tabs:visible").count()===0,"No-JS controls exposed");
 check(await nojs.page.locator(".shot").count()===5,"No-JS imagery missing");report.interactions.push("All three trace scenarios and five product figures remain available without JS.");await nojs.context.close();
 for(const width of [390,1440]){
   const s=await open(width,width===390?844:900,{reducedMotion:"no-preference"});await load(s,routes[0]);await s.page.locator("#work .hero-plate").scrollIntoViewIfNeeded();await s.page.waitForTimeout(900);check(await s.page.locator("#work .hero-plate .shot").evaluate(e=>getComputedStyle(e).opacity==="1"),"Motion left evidence hidden");check(!s.problems.length,JSON.stringify(s.problems));report.interactions.push("Motion finishes visible at "+width+"px.");await s.context.close();
 }
 // Verify all local links resolve, including cross-page fragments. Do not visit external services.
 const localLinks=new Set();
 for(const route of routes){
   const s=await open(390,844);await load(s,route);
   const links=await s.page.locator("a[href]").evaluateAll(as=>as.map(a=>a.href).filter(h=>h.startsWith(location.origin+"/")));
   for(const link of links)localLinks.add(link);
   await s.context.close();
 }
 for(const href of localLinks){
   const u=new URL(href);const response=await fetch(u.origin+u.pathname);
   check(response.ok,"Broken local route "+u.pathname);
   if(u.hash){
     const html=await response.text();const id=decodeURIComponent(u.hash.slice(1));
     check(html.includes('id="'+id+'"'),"Broken cross-page anchor "+u.pathname+u.hash);
   }
 }
 report.interactions.push("All "+localLinks.size+" distinct internal links and cross-page fragments resolve.");
 const form=await open(390,844);await load(form,routes[7]);const fp=form.page;
 const prepare=fp.getByRole("button",{name:"Prepare email draft"});
 await prepare.click();
 check(await fp.locator("#brief-name").evaluate(e=>!e.validity.valid),"Required name not validated");
 check(await fp.getByRole("link",{name:"Open email app"}).count()===0,"Draft generated with invalid input");
 await fp.getByLabel("Your name (required)").fill("Avery Example");
 await fp.getByLabel("Email (required)").fill("avery@example.com");
 await fp.getByLabel("What are you working on?").selectOption("AI and workflow automation");
 await fp.getByLabel("Timing (optional)").fill("Next month");
 await fp.getByLabel("Tell me about the project (required)").fill("A fictional support workflow & an existing dashboard.");
 const requestsBefore=form.requests.size;
 await prepare.click();
 check((await fp.getByRole("status").innerText()).includes("Nothing has been sent"),"Draft status unclear");
 const draft=await fp.getByRole("link",{name:"Open email app"}).getAttribute("href");
 check(draft.startsWith("mailto:hello@denzelshato.com?")&&decodeURIComponent(draft).includes("A fictional support workflow & an existing dashboard."),"Incorrect mailto draft");
 check(form.requests.size===requestsBefore,"Form caused a network request");
 await fp.getByLabel("Timing (optional)").fill("Still exploring");
 check(await fp.getByRole("link",{name:"Open email app"}).count()===0,"Stale draft retained");
 check(!form.problems.length,JSON.stringify(form.problems));await form.context.close();
 const contactNojs=await open(390,844,{javaScriptEnabled:false});await contactNojs.page.goto(origin+"/contact/");
 check(await contactNojs.page.locator('a[href="mailto:hello@denzelshato.com"]').count()>0,"No-JS email fallback missing");
 check(await contactNojs.page.locator("form").count()===0,"No-JS form could submit unexpectedly");await contactNojs.context.close();
 report.interactions.push("Enquiry validation, local draft composition, stale-draft invalidation and no-JS email fallback passed; no email was sent.");
 const notfound=await fetch(origin+"/unavailable-route/");check(notfound.status===404&&(await notfound.text()).includes("Page not found."),"404 route failed");
 check(readFileSync(join(root,"robots.txt"),"utf8").includes("Disallow: /"),"Preview robots guard missing");
 check(readFileSync(join(root,"_headers"),"utf8").includes("X-Robots-Tag: noindex"),"Preview response guard missing");
 report.interactions.push("Static 404 and preview indexing guards verified.");
 report.complete=true;checkpoint();console.log(JSON.stringify(report,null,2));
}catch(e){report.error=String(e);checkpoint();throw e;}
finally{if(browser)await browser.close();await new Promise(ok=>server.close(ok));}
