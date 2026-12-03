// Run on CI only; local development uses the committed, verified derivatives.
import sharp from "sharp";
import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {join} from "node:path";
import {createHash} from "node:crypto";
const base="docs/phase-1/captures", dest="docs/phase-5/display-images";
const originals=JSON.parse(readFileSync(join(base,"manifest.json"),"utf8")).files;
mkdirSync(dest,{recursive:true});
const variants=[];
for(const f of originals.filter(x=>x.width===2880&&x.height===1800)){
 const original=readFileSync(join(base,f.file));
 if(createHash("sha256").update(original).digest("hex")!==f.sha256)throw Error("Original changed: "+f.file);
 const {data,info}=await sharp(original).resize(1440,900,{fit:"fill",kernel:"lanczos3"}).webp({quality:88,effort:6}).toBuffer({resolveWithObject:true});
 if(info.width!==1440||info.height!==900||data.length>=f.bytes)throw Error("Variant did not improve transfer: "+f.file);
 const file=f.file.replace(".webp","-display-1440.webp");
 writeFileSync(join(dest,file),data);
 variants.push({original:f.file,file,width:info.width,height:info.height,bytes:data.length,sha256:createHash("sha256").update(data).digest("hex")});
}
writeFileSync("docs/phase-5/display-images.json",JSON.stringify(variants,null,2)+"\n");
console.log("Desktop variants:",variants.map(f=>[f.file,f.bytes]));
const svg=readFileSync("docs/phase-5/social-card.svg");
await sharp(svg).png().toFile("public/social-card.png");
