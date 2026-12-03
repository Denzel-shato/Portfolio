import displayManifest from "../../docs/phase-5/display-images.json";
import manifest from "../../docs/phase-1/captures/manifest.json";
const images=new Map(manifest.files.map(f=>[f.file,f]));
const displays=new Map((displayManifest as {original:string;file:string;width:number;height:number;bytes:number;sha256:string}[]).map(f=>[f.original,f]));
function asset(name:string){
  const file=name+".webp";
  const metadata=images.get(file);
  if(!metadata)throw new Error("Unlisted product capture: "+file);
  const display=displays.get(file);
  return {src:"/work-images/"+file,width:metadata.width,height:metadata.height,display};
}
export type FigureProps={id:string;desktop:string;title:string;description:string;alt:string;mobile?:string;mobileDescription?:string;className?:string;eager?:boolean};
export function ProductFigure({id,desktop,title,description,alt,mobile,mobileDescription,className="",eager=false}:FigureProps){
  const img=asset(desktop);
  const narrow=mobile?asset(mobile):null;
  // Native picture: static export, separate source dimensions, no runtime image service.
  const inspect=(source:typeof img,kind:string)=> <a className={"inspect-capture "+kind} href={source.src} data-capture-link="" data-capture-title={title} data-capture-alt={alt} data-capture-width={source.width} data-capture-height={source.height} aria-label={"Inspect screenshot: "+title}>Inspect <span aria-hidden="true">↗</span></a>;
  const element=<img src={img.src} width={img.width} height={img.height} srcSet={img.display?"/work-images/"+img.display.file+" "+img.display.width+"w, "+img.src+" "+img.width+"w":undefined} sizes={img.display?"(min-width: 1440px) 1280px, (min-width: 900px) calc(100vw - 160px), 100vw":undefined} alt={alt} loading={eager?"eager":"lazy"} decoding="async"/>;
  return <figure className={`shot ${narrow?"responsive":""} ${className}`.trim()}>
    <div className="shot-frame">{narrow?<picture><source media="(max-width:899px)" srcSet={narrow.src} width={narrow.width} height={narrow.height}/>{element}</picture>:element}</div>
    <figcaption><div><strong>{title}</strong>{mobileDescription?<><small className="desktop-caption">{description}</small><small className="mobile-caption">{mobileDescription}</small></>:<small>{description}</small>}<small>Actual product UI · synthetic demo data.</small></div><div className="figure-tools"><span className="id">{id}</span>{inspect(img,narrow?"inspect-wide":"")}{narrow&&inspect(narrow,"inspect-narrow")}</div></figcaption>
  </figure>
}
