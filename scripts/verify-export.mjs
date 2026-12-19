import {createServer} from "node:http";
import {readFileSync,statSync,mkdirSync,writeFileSync,readdirSync} from "node:fs";
import {resolve,join,extname,sep} from "node:path";
import {gzipSync,brotliCompressSync,constants} from "node:zlib";
import {execFileSync} from "node:child_process";
import {chromium,firefox,webkit} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const root=resolve("out"), output=resolve("test-results/phase-5");
mkdirSync(output,{recursive:true});
const manifest=JSON.parse(readFileSync("docs/phase-1/captures/manifest.json","utf8"));
const variants=JSON.parse(readFileSync("docs/phase-5/display-images.json","utf8"));
const assets=new Map([...manifest.files,...variants].map(f=>[f.file,f]));
const csp=readFileSync(join(root,"_headers"),"utf8").match(/Content-Security-Policy: ([^\n]+)/)[1];
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json",".txt":"text/plain",".webp":"image/webp",".woff2":"font/woff2",".png":"image/png",".ico":"image/x-icon",".svg":"image/svg+xml"};
const server=createServer((req,res)=>{
  try{
    const u=new URL(req.url,"http://127.0.0.1");
    let p=resolve(root,"."+decodeURIComponent(u.pathname));
    if(!p.startsWith(root+sep)&&p!==root)throw Error("outside root");
    if(statSync(p).isDirectory())p=join(p,"index.html");
    const data=readFileSync(p);
    const type=mime[extname(p)]||"application/octet-stream";
    res.writeHead(200,{"Content-Type":type,"Cache-Control":"no-store","Content-Security-Policy":csp,"X-Content-Type-Options":"nosniff"});
    res.end(data);
  }catch{res.writeHead(404,{"Content-Type":"text/html; charset=utf-8"});res.end(readFileSync(join(root,"404.html")));}
});
await new Promise(ok=>server.listen(0,"127.0.0.1",ok));
const origin="http://127.0.0.1:"+server.address().port;
const report={complete:false,sourceCommit:execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim(),checkedAt:new Date().toISOString(),viewportChecks:[],accessibility:[],interactions:[],initialBudgets:[],limitations:["Chromium full regression and Firefox/WebKit smoke checks on CI. No physical-device, production network, mailbox, booking or live-service tests.","Transfer sizes are estimated from the local export with gzip compression, not measured on a deployed host.","Performance targets remain provisional until Phase 5."],previewFiles:[]};
const checkpoint=()=>writeFileSync(join(output,"verification.json"),JSON.stringify(report,null,2)+"\n");
checkpoint();
const check=(ok,message)=>{if(!ok)throw Error(message)};
const routes=[
 {name:"homepage",path:"/",count:5},
 {name:"work",path:"/work/",count:4},
 {name:"support-case",path:"/work/ai-support-desk/",count:5},
 {name:"taskly-case",path:"/work/taskly/",count:4},
 {name:"chatflow-case",path:"/work/chatflow/",count:4},
 {name:"services",path:"/services/",count:0},
 {name:"about",path:"/about/",count:0},
 {name:"contact",path:"/contact/",count:0},
 {name:"privacy",path:"/privacy/",count:0},
 {name:"northline-case",path:"/work/northline/",count:2}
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
    window.__portfolioCLS=0;window.__portfolioCsp=[];document.addEventListener("securitypolicyviolation",e=>window.__portfolioCsp.push(e.violatedDirective));
    try{new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.__portfolioCLS+=entry.value}).observe({type:"layout-shift",buffered:true})}catch{}
  });
  return {context,page,problems,requests};
}
async function load(s,route){
  await s.page.goto(origin+route.path,{waitUntil:"networkidle"});
  await s.page.evaluate(()=>document.fonts.ready);
  if(route.name==="support-case")await s.page.getByRole("tab",{name:"Covered"}).waitFor({state:"visible"});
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
      robots:document.querySelector('meta[name="robots"]')?.content,canonical:document.querySelector('link[rel="canonical"]')?.href,description:document.querySelector('meta[name="description"]')?.content,ogImage:document.querySelector('meta[property="og:image"]')?.content,cspViolations:window.__portfolioCsp||[],
      images:[...document.querySelectorAll(".shot img")].map(im=>({file:new URL(im.currentSrc).pathname.split("/").at(-1),loaded:im.complete&&im.naturalWidth>0,w:im.getBoundingClientRect().width,h:im.getBoundingClientRect().height,alt:im.alt,caption:im.closest("figure")?.innerText||""})),
      small:[...document.querySelectorAll("a,button,summary,input,select,textarea")].filter(visible).filter(e=>!e.classList.contains("skip-link")).map(e=>({text:e.innerText,w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})).filter(e=>e.w<43.5||e.h<43.5),
      activeAnimations:document.getAnimations().filter(a=>a.playState==="running").length,
      broken:[...document.querySelectorAll('a[href^="#"]')].filter(a=>a.hash.length>1&&!document.getElementById(a.hash.slice(1))).map(a=>a.hash)
    };
  });
  check(info.scrollWidth<=width+1&&info.bodyWidth<=width+1,route.name+" "+width+" overflow "+JSON.stringify(info));
  check(info.h1===1,"Expected exactly one h1");
  check(info.robots?.includes("index")&&!info.robots.includes("noindex")&&info.robots.includes("follow")&&!info.robots.includes("nofollow"),"Production page must be indexable");
  check(info.canonical==="https://denzelshato.com"+route.path,"Canonical missing or incorrect: "+route.path);
  check(info.description&&info.ogImage==="https://denzelshato.com/social-card.png","SEO metadata incomplete: "+route.path);
  check(!info.cspViolations.length,"CSP violations: "+JSON.stringify(info.cspViolations));
  check(info.images.length===route.count,route.name+" unexpected product image count: "+info.images.length);
  for(const im of info.images){const m=assets.get(im.file);check(m&&im.loaded&&im.alt&&im.caption.includes("synthetic demo data"),"Invalid image "+JSON.stringify(im));check(Math.abs(im.w/im.h-m.width/m.height)<.015,"Distorted image "+im.file);check(im.w>0&&im.w<=width,"Wrong image size");if(width<900)check(!im.file.includes("-desktop"),"Mobile downloaded a desktop asset");}
  check(!info.small.length,route.name+" "+width+" small controls: "+JSON.stringify(info.small));
  check(!info.broken.length,"Broken fragment "+JSON.stringify(info.broken));
  check(!info.activeAnimations,"Reduced-motion animation running");
  check(!s.problems.length,JSON.stringify(s.problems));
  report.viewportChecks.push({route:route.path,width,noOverflow:true,images:info.images.map(x=>x.file),tapTargets:"44x44px",reducedMotion:true});
}
function budget(s,width,route){
  let total=0,js=0,brTotal=0,brJs=0;
  for(const path of s.requests){
    let p=resolve(root,"."+decodeURIComponent(path));try{if(statSync(p).isDirectory())p=join(p,"index.html");const data=readFileSync(p);const size=[".html",".js",".css",".txt",".json"].includes(extname(p))?gzipSync(data).length:data.length;const compressed=[".html",".js",".css",".txt",".json"].includes(extname(p));const br=compressed?brotliCompressSync(data,{params:{[constants.BROTLI_PARAM_QUALITY]:5}}).length:data.length;total+=size;brTotal+=br;if(extname(p)===".js"){js+=size;brJs+=br;}}catch{}
  }
  return {route:route.path,width,estimatedInitialTransferBytes:total,compressedJavaScriptBytes:js,transferTargetMet:total<900000,jsTargetMet:js<130000,estimatedBrotliTransferBytes:brTotal,brotliJavaScriptBytes:brJs,brotliJsTargetMet:brJs<130000};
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
 const feature=await open(390,844);
 await load(feature,routes[0]);
 const home=feature.page;
 await home.getByRole("link",{name:"Use my own numbers"}).click();
 await home.getByRole("heading",{name:"Where does work pile up?"}).waitFor();
 await home.getByRole("dialog").getByRole("button",{name:/Online store/}).click();
 await home.getByRole("heading",{name:"How busy is your team?"}).waitFor();
 await load(feature,routes[0]);
 await home.getByRole("link",{name:"Experience the simulation"}).click();
 await home.waitForURL("**/bottleneck/");
 check(await home.locator("#launch .pick").count()===5,"Missing business choices");
 await home.getByRole("button",{name:/Online store Get/}).click();
 await home.getByRole("button",{name:/Courier labels/}).click();
 const skip=home.getByRole("button",{name:/Jump to/});
 if(await skip.isVisible())await skip.click();
 await home.getByRole("button",{name:/See the monthly/}).click();
 await home.getByRole("heading",{name:"Your monthly comparison"}).waitFor();
 check(!feature.problems.length,JSON.stringify(feature.problems));
 await feature.context.close();
 const mobile=await open(390,844);await load(mobile,routes[2]);const p=mobile.page;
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
 const nojs=await open(390,844,{javaScriptEnabled:false});await nojs.page.goto(origin+routes[2].path);
 check(await nojs.page.locator(".trace-panel:visible").count()===3,"No-JS fallback missing scenarios");check(await nojs.page.locator(".tabs:visible").count()===0,"No-JS controls exposed");
 check(await nojs.page.locator(".shot").count()===5,"No-JS imagery missing");report.interactions.push("All three trace scenarios and five product figures remain available without JS.");await nojs.context.close();
 for(const width of [390,1440]){
   const s=await open(width,width===390?844:900,{reducedMotion:"no-preference"});await load(s,routes[0]);await s.page.locator("#work .project-media").scrollIntoViewIfNeeded();await s.page.waitForTimeout(900);check(await s.page.locator("#work .project-media .shot").evaluate(e=>getComputedStyle(e).opacity==="1"),"Motion left evidence hidden");check(!s.problems.length,JSON.stringify(s.problems));report.interactions.push("Motion finishes visible at "+width+"px.");await s.context.close();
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
   if(u.pathname==="/bottleneck/" && u.hash==="#shipping"){
     const game=await open(390,844);
     await game.page.goto(href);
     await game.page.getByRole("button",{name:/Courier labels/}).waitFor();
     check(!game.problems.length,JSON.stringify(game.problems));
     await game.context.close();
   }else if(u.hash){
     const html=await response.text();const id=decodeURIComponent(u.hash.slice(1));
     check(html.includes('id="'+id+'"'),"Broken cross-page anchor "+u.pathname+u.hash);
   }
 }
 report.interactions.push("All "+localLinks.size+" distinct internal links and cross-page fragments resolve.");
 const form=await open(390,844);await load(form,routes[7]);const fp=form.page;
 const bookingLink=fp.getByRole("link",{name:"Book a consultation"});
 check(await bookingLink.count()===1,"Missing or duplicate consultation link");
 check(await bookingLink.getAttribute("href")==="https://cal.com/denzel-shato/introductory-consultation","Incorrect consultation URL");
 report.interactions.push("Contact consultation link points to the configured external booking page (no booking submitted).");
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
 check(await contactNojs.page.getByRole("link",{name:"Book a consultation"}).count()===1,"No-JS booking link missing");
 check(await contactNojs.page.locator("form").count()===0,"No-JS form could submit unexpectedly");await contactNojs.context.close();
 report.interactions.push("Enquiry validation, local draft composition, stale-draft invalidation and no-JS email fallback passed; no email was sent.");
 // Phase 4 interaction checks: each enhancement must preserve native fallback behavior.
 for(const width of [390,1440]){
   const s=await open(width,width===390?844:900);
   await load(s,routes[0]);
   const link=s.page.locator('#work .project-media a[data-capture-link]:visible');
   await link.scrollIntoViewIfNeeded();
   const href=await link.getAttribute("href");
   check(href.includes(width<900?"-mobile.webp":"-desktop.webp"),"Wrong responsive inspector source");
   await link.click();
   const modal=s.page.getByRole("dialog");
   await modal.waitFor({state:"visible"});
   check(await modal.locator("img").getAttribute("src")===href,"Viewer does not show the current capture");
   await modal.locator("img").evaluate(im=>im.decode());
   check(await modal.getByRole("button",{name:"Close",exact:false}).evaluate(el=>el===document.activeElement),"Viewer initial focus missing");
   const zoom=modal.getByRole("button",{name:"Actual pixels"});
   await zoom.click();check(await zoom.getAttribute("aria-pressed")==="true","Zoom failed");
   check(await modal.locator(".capture-scroll").evaluate(e=>e.scrollWidth>e.clientWidth||e.scrollHeight>e.clientHeight),"Full-resolution view not scrollable");
   await zoom.click();check(await zoom.getAttribute("aria-pressed")==="false","Fit mode failed");
   const axe=await new AxeBuilder({page:s.page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
   check(!axe.violations.length,"Viewer accessibility: "+JSON.stringify(axe.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))));
   const filename="inspector-"+width+".png";
   await s.page.screenshot({path:join(output,filename),animations:"disabled"});report.previewFiles.push(filename);
   await s.page.keyboard.press("Escape");await modal.waitFor({state:"hidden"});
   await s.page.waitForFunction(()=>!document.documentElement.classList.contains("capture-modal-open"));
   check(await link.evaluate(el=>el===document.activeElement),"Viewer did not restore focus");
   check(await s.page.locator("html").evaluate(el=>!el.classList.contains("capture-modal-open")),"Viewer left scroll lock");
   check(!s.problems.length,JSON.stringify(s.problems));
   report.interactions.push("Responsive screenshot viewer at "+width+"px: matching source, fit/actual pixels, modal focus, Escape, focus restoration and axe passed.");
   await s.context.close();
 }
 const imageFallback=await open(390,844,{javaScriptEnabled:false});
 await imageFallback.page.goto(origin+"/");
 const direct=await imageFallback.page.locator("#work .project-media a[data-capture-link]:visible").getAttribute("href");
 check(direct.endsWith("-mobile.webp")&&(await fetch(origin+direct)).ok,"No-JS native screenshot link missing");
 await imageFallback.page.goto(origin+routes[2].path);
 check(await imageFallback.page.locator(".trace-controls:visible").count()===0,"No-JS replay controls visible");
 report.interactions.push("No-JS screenshot link resolves to the mobile asset; replay controls are hidden.");
 await imageFallback.context.close();

 const traceMotion=await open(1440,900,{reducedMotion:"no-preference"});
 await load(traceMotion,routes[2]);
 const tr=traceMotion.page;
 await tr.locator("#tr").scrollIntoViewIfNeeded();
 await tr.getByRole("tab",{name:"Unverifiable step"}).click();
 await tr.getByRole("tab",{name:"Urgent"}).click();
 await tr.getByRole("tab",{name:"Covered"}).click();
 check(await tr.getByRole("tab",{name:"Covered"}).getAttribute("aria-selected")==="true","Rapid trace selection incorrect");
 check(await tr.locator('[role=tabpanel]:visible').count()===1,"Rapid selection showed multiple panels");
 const replay=tr.getByRole("button",{name:"Replay decision"});
 await replay.click();
 check((await tr.locator("#tr [role=status]").innerText()).includes("Decision sequence replayed"),"Replay announcement missing");
 await tr.waitForTimeout(1000);
 check(await tr.locator("#s1 .outcome").evaluate(el=>getComputedStyle(el).opacity==="1"),"Outcome left dim");
 await tr.emulateMedia({reducedMotion:"reduce"});
 check(await replay.isHidden(),"Replay visible under reduced motion");
 check(await tr.evaluate(()=>document.getAnimations().filter(a=>a.playState==="running").length)===0,"Animation running after reduction");
 await tr.getByRole("tab",{name:"Urgent"}).click();
 check(await tr.locator("#s2 .outcome").evaluate(el=>getComputedStyle(el).opacity==="1"),"Reduced motion outcome not immediately visible");
 check(!traceMotion.problems.length,JSON.stringify(traceMotion.problems));
 report.interactions.push("Trace rapid selection, replay, final outcome and live reduced-motion preference changes passed.");
 await traceMotion.context.close();

 const navigation=await open(390,844);
 await load(navigation,routes[1]);
 const np=navigation.page;
 await np.locator("header summary").click();
 const mobileWork=np.getByRole("navigation",{name:"Mobile navigation"}).getByRole("link",{name:"Work",exact:true});
 check(await mobileWork.getAttribute("aria-current")==="page","Current nav page not identified");
 await np.keyboard.press("Escape");
 check(await np.locator("header details").getAttribute("open")===null,"Escape did not close navigation");
 check(await np.locator("header summary").evaluate(el=>el===document.activeElement),"Menu Escape focus not restored");
 await np.locator("header summary").click();
 // The dropdown overlays the heading; click an actually exposed point outside its bounds.
 const menuBounds=await np.locator("header details>div").boundingBox();
 check(menuBounds&&menuBounds.y+menuBounds.height+20<844,"No exposed outside-click target");
 await np.mouse.click(195,menuBounds.y+menuBounds.height+20);
 check(await np.locator("header details").getAttribute("open")===null,"Outside click did not close navigation");
 await np.locator("header summary").click();
 await np.setViewportSize({width:1440,height:900});
 await np.waitForFunction(()=>!document.querySelector("header details")?.hasAttribute("open"));
 check(await np.locator("header details").getAttribute("open")===null,"Desktop breakpoint did not close mobile menu");
 check(await np.getByRole("navigation",{name:"Primary"}).getByRole("link",{name:"Work",exact:true}).getAttribute("aria-current")==="page","Desktop active page missing");
 check(!navigation.problems.length,JSON.stringify(navigation.problems));
 report.interactions.push("Active navigation, Escape focus, outside click and breakpoint reset passed.");
 await navigation.context.close();

 const copy=await open(390,844,{permissions:["clipboard-read","clipboard-write"]});
 await load(copy,routes[7]);const cp=copy.page;
 await cp.getByLabel("Your name (required)").fill("Avery Example");
 await cp.getByLabel("Email (required)").fill("avery@example.com");
 await cp.getByLabel("Tell me about the project (required)").fill("A fictional brief for clipboard verification.");
 await cp.getByRole("button",{name:"Prepare email draft"}).click();
 check(await cp.getByRole("heading",{name:"Review your draft"}).evaluate(e=>e===document.activeElement),"Draft focus was not moved to review");
 await cp.getByRole("button",{name:"Copy draft"}).click();
 await cp.getByText("Draft copied. Nothing has been sent.",{exact:true}).waitFor();
 check((await cp.evaluate(()=>navigator.clipboard.readText())).includes("A fictional brief for clipboard verification."),"Clipboard content incorrect");
 check(!copy.problems.length,JSON.stringify(copy.problems));await copy.context.close();
 report.interactions.push("Draft review focus and actual clipboard copy passed; no message sent.");
 // Confirm the demo access pages and clipboard behavior without connecting to live applications.
 for(const route of [routes[2],routes[3],routes[4]]){
   const s=await open(390,844,{permissions:["clipboard-read","clipboard-write"]});await load(s,route);
   const section=s.page.locator("#demo-access");
   check(await section.count()===1,"Demo access missing "+route.path);
   const live=section.getByRole("link",{name:/Explore live demo/});
   check((await live.getAttribute("href")).startsWith("https://"),"Hosted URL missing");
   check(await live.getAttribute("target")==="_blank","Live project should open separately");
   if(route.name==="taskly-case"){
     check(await section.locator(".demo-credentials").count()===0,"Invented Taskly account");
     check((await section.innerText()).includes("does not currently have a shared demo account"),"Taskly access note missing");
   }else{
     const code=section.locator("dd code");
     check(await code.count()===2,"Two demo fields required");
     await section.getByRole("button",{name:"Copy demo password"}).click();
     await section.getByText("Password copied.",{exact:true}).waitFor();
     check(await s.page.evaluate(()=>navigator.clipboard.readText())===await code.nth(1).innerText(),"Demo clipboard mismatch");
   }
   check(!s.problems.length,JSON.stringify(s.problems));await s.context.close();
 }
 report.interactions.push("Hosted project links, correct demo-account availability and password copy tested locally without signing into hosted services.");
 check((await fetch(origin+"/social-card.png")).ok,"Social preview image missing");
 const sitemap=await(await fetch(origin+"/sitemap.xml")).text();
 for(const route of routes)check(sitemap.includes("<loc>https://denzelshato.com"+route.path+"</loc>"),"Missing sitemap route "+route.path);
 report.interactions.push("Canonical, description, OG metadata, sitemap and CSP checked across the preview routes.");
 // The full Chromium suite runs first. Firefox and WebKit get independent smoke coverage.
 await browser.close();browser=null;
 report.crossBrowser=[];
 for(const [engine,launcher] of [["Firefox",firefox],["WebKit",webkit]]){
   browser=await launcher.launch({headless:true});
   for(const width of [390,1440]){
     for(const route of routes){
       const s=await open(width,width<900?844:900);await load(s,route);await images(s);
       const before=report.viewportChecks.length;
       await geometry(s,width,route);
       const result=report.viewportChecks.pop();
       check(report.viewportChecks.length===before,"Cross-browser reporting mismatch");
       report.crossBrowser.push({engine,...result});checkpoint();
       await s.context.close();
     }
   }
   const s=await open(390,844);await load(s,routes[2]);
   await s.page.getByRole("tab",{name:"Urgent"}).click();
   check(await s.page.locator("#s2:visible").count()===1,engine+" trace selection failed");
   await load(s,routes[0]);
   const link=s.page.locator("#work .project-media a[data-capture-link]:visible");
   await link.click();await s.page.getByRole("dialog").waitFor({state:"visible"});
   await s.page.getByRole("button",{name:"Close",exact:false}).click();
   await s.page.getByRole("dialog").waitFor({state:"hidden"});
   check(!s.problems.length,JSON.stringify(s.problems));
   await s.context.close();await browser.close();browser=null;
   report.interactions.push(engine+" mobile trace and screenshot viewer smoke checks passed.");
 }
 const notfound=await fetch(origin+"/unavailable-route/");check(notfound.status===404&&(await notfound.text()).includes("Page not found."),"404 route failed");
 const robots=readFileSync(join(root,"robots.txt"),"utf8");
 check(robots.includes("Allow: /")&&!robots.includes("Disallow: /")&&robots.includes("Sitemap: https://denzelshato.com/sitemap.xml"),"Production robots.txt incorrect");
 const headers=readFileSync(join(root,"_headers"),"utf8");
 check(!headers.split("\n/404.html")[0].includes("X-Robots-Tag: noindex")&&headers.includes("/404.html\n  X-Robots-Tag: noindex, nofollow"),"Production response indexing policy incorrect");
 report.interactions.push("Static 404 and production indexing policy verified.");
 report.complete=true;checkpoint();console.log(JSON.stringify(report,null,2));
}catch(e){report.error=String(e);checkpoint();throw e;}
finally{if(browser)await browser.close();await new Promise(ok=>server.close(ok));}
