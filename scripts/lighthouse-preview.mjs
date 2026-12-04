import {createServer} from "node:http";
import {readFileSync,statSync,writeFileSync,mkdirSync} from "node:fs";
import {resolve,join,extname,sep} from "node:path";
import {execFileSync} from "node:child_process";
import {gzipSync,brotliCompressSync,constants} from "node:zlib";
import {chromium} from "@playwright/test";
const root=resolve("out"), dest=resolve("test-results/phase-5");
mkdirSync(dest,{recursive:true});
const csp=readFileSync(join(root,"_headers"),"utf8").match(/Content-Security-Policy: ([^\n]+)/)[1];
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json",".xml":"application/xml",".txt":"text/plain",".webp":"image/webp",".woff2":"font/woff2",".png":"image/png",".svg":"image/svg+xml"};
const server=createServer((req,res)=>{
 try{
  const url=new URL(req.url,"http://127.0.0.1");
  let p=resolve(root,"."+decodeURIComponent(url.pathname));
  if(p!==root&&!p.startsWith(root+sep))throw Error("outside root");
  if(statSync(p).isDirectory())p=join(p,"index.html");
  let data=readFileSync(p);const ext=extname(p);
  const headers={"Content-Type":mime[ext]||"application/octet-stream","X-Robots-Tag":"noindex, nofollow","Content-Security-Policy":csp,"Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Vary":"Accept-Encoding"};
  if([".html",".css",".js",".json",".txt",".svg",".xml"].includes(ext)){
   const accept=String(req.headers["accept-encoding"]||"");
   if(accept.includes("br")){data=brotliCompressSync(data,{params:{[constants.BROTLI_PARAM_QUALITY]:5}});headers["Content-Encoding"]="br"}
   else if(accept.includes("gzip")){data=gzipSync(data);headers["Content-Encoding"]="gzip"}
  }
  res.writeHead(200,headers);res.end(data);
 }catch{res.writeHead(404);res.end("Not found")}
});
await new Promise(ok=>server.listen(0,"127.0.0.1",ok));
const origin="http://127.0.0.1:"+server.address().port;
const summary={complete:false,environment:"Local CI static export with Brotli/gzip; preview noindex remains enabled. SEO can be penalized for intentional noindex. This is not field data or a deployed Cloudflare test.",audits:[]};
const checkpoint=()=>writeFileSync(join(dest,"lighthouse-summary.json"),JSON.stringify(summary,null,2)+"\n");
checkpoint();
try{
 const cli=join(process.env.LIGHTHOUSE_DIR,"node_modules/lighthouse/cli/index.js");
 const chrome=chromium.executablePath();
 for(const [name,path] of [["homepage","/"],["work","/work/"],["support-case","/work/ai-support-desk/"],["taskly-case","/work/taskly/"],["contact","/contact/"]]){
  for(const device of (name==="homepage"?["mobile","desktop"]:["mobile"])){
   const filename=join(dest,"lighthouse-"+name+"-"+device+".json");
   const args=[cli,origin+path,"--output=json","--output-path="+filename,"--quiet","--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage","--only-categories=performance,accessibility,best-practices,seo"];
   if(device==="desktop")args.push("--preset=desktop");
   await new Promise((ok,fail)=>{
     import("node:child_process").then(({spawn})=>{
       const proc=spawn(process.execPath,args,{env:{...process.env,CHROME_PATH:chrome},stdio:"inherit"});
       proc.on("error",fail);proc.on("exit",code=>code===0?ok():fail(Error("Lighthouse exited "+code)));
     },fail)
   });
   const r=JSON.parse(readFileSync(filename,"utf8"));
   if(r.runtimeError)throw Error(JSON.stringify(r.runtimeError));
   const score=k=>Math.round(r.categories[k].score*100);
   const metric=k=>r.audits[k]?.numericValue??null;
   summary.audits.push({route:path,device,performance:score("performance"),accessibility:score("accessibility"),bestPractices:score("best-practices"),seo:score("seo"),lcpMs:metric("largest-contentful-paint"),cls:metric("cumulative-layout-shift"),totalBlockingTimeMs:metric("total-blocking-time"),indexingAudit:r.audits["is-crawlable"]?.score??null});checkpoint();
  }
 }
 summary.complete=true;checkpoint();console.log(JSON.stringify(summary,null,2));
}catch(e){summary.error=String(e);checkpoint();throw e}
finally{await new Promise(ok=>server.close(ok))}
