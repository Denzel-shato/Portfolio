import type {ReactNode} from "react";
export function SectionHeading({label,children}:{label:string;children:ReactNode}){
  return <div className="g open rule"><p className="label side">{label}</p><div className="main stack">{children}</div></div>
}
export function ProjectNumber({number,kind="Self-initiated project"}:{number:1|2|3|4|5;kind?:string}){
  return <div><span className="num" aria-hidden="true">{number}</span><p className="label">0{number} · {kind}</p></div>
}
export function CaseSection({number,label,children}:{number:string;label:string;children:ReactNode}){
  return <section><div className="wrap g open"><p className="label side">{number} · {label}</p><div className="read">{children}</div></div></section>
}
export function Evidence({label,children}:{label:string;children:ReactNode}){
  return <div className="wrap evidence-block"><div className="evidence-heading"><p className="label">{label}</p><p>Product evidence / fictional records</p></div>{children}</div>
}
