import {readFileSync,mkdirSync,copyFileSync,writeFileSync} from "node:fs";
import {join,resolve} from "node:path";
import {createHash} from "node:crypto";
const root=resolve(import.meta.dirname,"..");
const source=join(root,"docs/phase-1/captures");
const manifest=JSON.parse(readFileSync(join(source,"manifest.json"),"utf8"));
const images=join(root,"public/work-images");
mkdirSync(images,{recursive:true});
for(const f of manifest.files){
  if(!/^[A-Za-z0-9-]+\.webp$/.test(f.file))throw Error("Invalid capture name");
  const data=readFileSync(join(source,f.file));
  if(data.length!==f.bytes||createHash("sha256").update(data).digest("hex")!==f.sha256)throw Error("Capture integrity failure: "+f.file);
  writeFileSync(join(images,f.file),data);
}
const variants=JSON.parse(readFileSync(join(root,"docs/phase-5/display-images.json"),"utf8"));
for(const f of variants){
  if(!/^[A-Za-z0-9-]+-display-1440\.webp$/.test(f.file)||!manifest.files.some(o=>o.file===f.original))throw Error("Invalid display variant");
  const data=readFileSync(join(root,"docs/phase-5/display-images",f.file));
  if(data.length!==f.bytes||createHash("sha256").update(data).digest("hex")!==f.sha256)throw Error("Display image integrity failure: "+f.file);
  writeFileSync(join(images,f.file),data);
}
const fonts=join(root,"src/app/fonts");
mkdirSync(fonts,{recursive:true});
for(const [pkg,file,dest] of [
 ["@fontsource-variable/schibsted-grotesk","schibsted-grotesk-latin-wght-normal.woff2","schibsted.woff2"],
 ["@fontsource-variable/newsreader","newsreader-latin-wght-normal.woff2","newsreader.woff2"],
 ["@fontsource-variable/newsreader","newsreader-latin-wght-italic.woff2","newsreader-italic.woff2"],
 ["@fontsource/ibm-plex-mono","ibm-plex-mono-latin-400-normal.woff2","plex-mono.woff2"]
])copyFileSync(join(root,"node_modules",pkg,"files",file),join(fonts,dest));
console.log("Verified "+manifest.files.length+" captures and prepared four local font subsets.");
