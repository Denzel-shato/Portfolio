// Capture and verify the static Phase 1 designs. No production deployment.
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFileSync, statSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve, join, extname, sep } from "node:path";
import { execFileSync } from "node:child_process";

const root=resolve("docs/phase-1");
const out=join(root,"mockups","previews");
mkdirSync(out,{recursive:true});
const manifest=JSON.parse(readFileSync(join(root,"captures","manifest.json"),"utf8"));
const assets=new Map(manifest.files.map(f=>[f.file,f]));
const require=createRequire(join(resolve(process.env.PLAYWRIGHT_DIR),"package.json"));
const {chromium}=require("playwright");
const mime={".html":"text/html; charset=utf-8",".webp":"image/webp",".png":"image/png",".json":"application/json; charset=utf-8"};
const server=createServer((req,res)=>{
  try{
    const u=new URL(req.url,"http://127.0.0.1");
    const path=resolve(root,"."+decodeURIComponent(u.pathname));
    if(!path.startsWith(root+sep)||!statSync(path).isFile()||!mime[extname(path)]){res.writeHead(404);res.end();return}
    res.writeHead(200,{"Content-Type":mime[extname(path)],"Cache-Control":"no-store"});
    res.end(readFileSync(path));
  }catch{res.writeHead(404);res.end();}
});
await new Promise(ok=>server.listen(0,"127.0.0.1",ok));
const origin="http://127.0.0.1:"+server.address().port;
const report={sourceCommit:execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim(),date:new Date().toISOString(),viewportChecks:[],interactionChecks:[],previewFiles:[],limitations:["Chromium only; no physical phone or live-service testing.","Static design mockups, not production pages."]};
const pages=["homepage","case-study"];
const sizes=[320,390,600,768,899,900,1024,1280,1440,1920];
let browser;
function check(ok,msg){if(!ok)throw Error(msg)}
async function open(width,height,opts={}){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce",...opts});
  const problems=[];
  await context.route("**/*",route=>{
    if(new URL(route.request().url()).origin===origin)return route.continue();
    problems.push("External request "+route.request().url());return route.abort();
  });
  const page=await context.newPage();
  page.on("pageerror",e=>problems.push("Script error: "+e.message));
  page.on("response",r=>{if(r.status()>=400)problems.push("HTTP "+r.status()+" "+r.url())});
  return {context,page,problems};
}
async function load(s,name){
  await s.page.goto(origin+"/mockups/"+name+".html",{waitUntil:"load"});
  await s.page.evaluate(async()=>{
    // Force lazy images to decode for full-page proof, not in the product source.
    for(const im of document.images)im.loading="eager";
    await document.fonts.ready;
    await Promise.all([...document.images].map(im=>im.decode()));
  });
  await s.page.waitForTimeout(150);
}
async function geometry(s,width,name){
  const info=await s.page.evaluate(()=>{
    const visible=e=>!!(e.getClientRects().length&&getComputedStyle(e).visibility!=="hidden"&&getComputedStyle(e).display!=="none");
    return {
      scrollWidth:document.documentElement.scrollWidth,
      bodyWidth:document.body.scrollWidth,
      placeholders:[...document.querySelectorAll(".cap")].length,
      images:[...document.querySelectorAll(".shot img")].map(im=>({file:new URL(im.currentSrc).pathname.split("/").at(-1),loaded:im.complete&&im.naturalWidth>0,width:im.naturalWidth,height:im.naturalHeight,displayWidth:im.getBoundingClientRect().width,displayHeight:im.getBoundingClientRect().height,alt:im.alt,caption:im.closest("figure")?.innerText||""})),
      small:[...document.querySelectorAll("a,button,summary")].filter(visible).map(e=>({text:e.innerText,w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height})).filter(e=>e.h<43.5),
      activeAnimations:document.getAnimations().filter(a=>a.playState==="running").length,
      broken:[...document.querySelectorAll('a[href^="#"]')].filter(a=>a.hash.length>1&&!document.querySelector(a.hash)).map(a=>a.hash)
    }
  });
  check(info.scrollWidth<=width+1&&info.bodyWidth<=width+1,name+" "+width+" overflow "+JSON.stringify(info));
  check(info.placeholders===0,"Placeholder remains");
  check(info.images.length===5,name+" image count "+info.images.length);
  for(const im of info.images){
    const m=assets.get(im.file);
    check(m&&im.loaded&&im.alt&&im.caption.includes("synthetic demo data"),"Invalid image or missing disclosure "+JSON.stringify(im));
    check(Math.abs(im.displayWidth/im.displayHeight-m.width/m.height)<0.015,"Image distorted: "+im.file);
    check(im.displayWidth>0&&im.displayWidth<=width,"Image sizing "+im.file);
    if(width<900)check(!im.file.includes("-desktop"),"Mobile loaded desktop asset "+im.file);
  }
  check(info.small.length===0,name+" "+width+" small targets "+JSON.stringify(info.small));
  check(info.activeAnimations===0,"Reduced-motion animations still running");
  check(info.broken.length===0,"Broken local anchors "+JSON.stringify(info.broken));
  check(s.problems.length===0,JSON.stringify(s.problems));
  return {page:name,width,images:info.images.map(x=>x.file),noOverflow:true,imagesDecoded:true,reducedMotion:true,tapTargets:"44px minimum height"};
}
try{
  browser=await chromium.launch({headless:true});
  for(const width of sizes){
    for(const name of pages){
      const height=width<900?844:900;
      const s=await open(width,height);
      await load(s,name);
      report.viewportChecks.push(await geometry(s,width,name));
      if(width===1440||width===390){
        const file=name+"-"+width+".png";
        await s.page.screenshot({path:join(out,file),fullPage:true,animations:"disabled"});
        report.previewFiles.push(file);
        // Concise review crops for the artifact; full-page files remain the source of truth.
        if(name==="homepage"){
          for(const [id,selector] of [["support-desk","#work .hero-plate"],["taskly",".project-media"],["chatflow",".phone-stage"]]){
            const el=s.page.locator(selector);
            await el.scrollIntoViewIfNeeded();
            await el.screenshot({path:join(out,"detail-"+id+"-"+width+".png"),animations:"disabled"});
          }
        }
      }
      await s.context.close();
    }
  }
  const s=await open(390,844);
  await load(s,"homepage");
  const tabs=s.page.getByRole("tab");
  for(let i=0;i<3;i++){
    await tabs.nth(i).click();
    check(await tabs.nth(i).getAttribute("aria-selected")==="true","Wrong active trace");
    check(await s.page.locator('[role=tabpanel]:not([hidden])').count()===1,"Multiple active trace panels");
  }
  await tabs.nth(2).press("ArrowRight");
  check(await tabs.nth(0).getAttribute("aria-selected")==="true","Trace keyboard wrap");
  await s.page.locator("summary").click();
  check(await s.page.locator("details").getAttribute("open")!==null,"Mobile menu failed");
  await s.page.locator("summary").click();
  check(s.problems.length===0,JSON.stringify(s.problems));
  report.interactionChecks.push("All three reply-trace tabs, keyboard wrap and mobile navigation passed.");
  await s.context.close();
  const nojs=await open(390,844,{javaScriptEnabled:false});
  await nojs.page.goto(origin+"/mockups/homepage.html",{waitUntil:"load"});
  check(await nojs.page.locator('[role=tabpanel]:visible').count()===3,"No-JS trace content missing");
  check(await nojs.page.locator(".shot").count()===5,"No-JS product evidence missing");
  report.interactionChecks.push("Without JavaScript, all three trace panels and all product figures remain present.");
  await nojs.context.close();
  for(const width of [390,1440]){
    const motion=await open(width,width===390?844:900,{reducedMotion:"no-preference"});
    await load(motion,"homepage");
    await motion.page.locator("#work .hero-plate").scrollIntoViewIfNeeded();
    await motion.page.waitForTimeout(850);
    const visible=await motion.page.locator("#work .hero-plate .shot").evaluate(e=>getComputedStyle(e).opacity==="1"&&getComputedStyle(e).visibility==="visible");
    check(visible&&motion.problems.length===0,"Motion left product evidence hidden");
    report.interactionChecks.push("Motion finishes visible at "+width+"px.");
    await motion.context.close();
  }
  writeFileSync(join(out,"verification.json"),JSON.stringify(report,null,2)+"\n");
  console.log("Verified",report.viewportChecks.length,"responsive page/viewport checks;",report.interactionChecks.length,"interaction checks.");
}finally{
  if(browser)await browser.close();
  await new Promise(ok=>server.close(ok));
}
