import {DemoAccess} from "@/components/live-project";
import type {CaseStudy} from "@/content/projects";
import {CaseSection,Evidence} from "@/components/section";
import {ProductFigure} from "@/components/product-figure";
import {Closing} from "@/components/page-frame";
import {CONTACT} from "@/content/site";
function Items({items,ordered=false}:{items:readonly string[];ordered?:boolean}){const List=ordered?"ol":"ul";return <List>{items.map(x=><li key={x}>{x}</li>)}</List>}
export function ProjectCase({study:s}:{study:CaseStudy}){
 const p=s.project;
 return <><article className="cs">
  <section className="hero inner-hero" style={{paddingBottom:48}}><div className="wrap g">
    <p className="label side">Case study · Self-initiated project</p><h1 className="full">{p.title}</h1><p className="lead main">{p.standfirst}</p>
    <div className="full facts">{[["Role","Design and development"],["Parts",s.parts],["Stack",p.stack],["Status",p.status]].map(([k,v])=><p key={k}><span className="label">{k}</span>{v}</p>)}</div>
  </div></section>
  <DemoAccess slug={p.slug}/>
  <div className="wrap"><ProductFigure {...p.figure} eager/></div>
  <CaseSection number="02" label="Problem"><h2>The problem behind the product.</h2><p>{s.problem}</p></CaseSection>
  <CaseSection number="03" label="Constraints"><h2>What the design needs to account for.</h2><Items items={s.constraints}/></CaseSection>
  <CaseSection number="04" label="Engineering decisions"><h2>Three choices that shape it.</h2><p>These are implementation choices visible in the source, with technical alternatives and trade-offs. They do not represent measured client outcomes.</p></CaseSection>
  {s.decisions.map((d,i)=><div key={d.title}><div className="wrap g case-continue"><p className="label side">04.{i+1} · Design choice</p><div className="read"><h3>{d.title}</h3><p>{d.body}</p><p><span className="run">Alternative</span>{d.alternative}</p><p><span className="run">Trade-off</span>{d.tradeoff}</p></div></div>{d.figure&&<Evidence label={"04."+(i+1)+" · Product evidence"}><ProductFigure {...d.figure}/></Evidence>}</div>)}
  {p.slug==="chatflow"&&<Evidence label="04.4 · Recorded call history"><ProductFigure id="CF / 03" desktop="CF-03-call-history-mobile" className="single-phone" title="Call history" description="Fictional call records rendered in the app; not evidence of completed media sessions." alt="ChatFlow mobile call history with fictional incoming and outgoing call entries."/></Evidence>}
  <CaseSection number="05" label="Failure handling"><h2>Where things can go wrong.</h2><table aria-label={p.title+" failure handling"}><thead><tr><th scope="col">Condition</th><th scope="col">Current behavior or limitation</th></tr></thead><tbody>{s.failures.map(([a,b])=><tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table></CaseSection>
  <CaseSection number="06" label="Verification and limitations"><h2 id="limits">What has been checked, and what hasn’t.</h2><p>{s.verification}</p><h3>Known limitations</h3><Items items={s.limits}/></CaseSection>
  <CaseSection number="07" label="Next"><h2>What I would improve next.</h2><Items items={s.next} ordered/></CaseSection>
  <div className="wrap g case-continue"><div className="main actions"><a className="more" href={p.repo}>View the repository</a><a className="more" href="/work/">All projects</a></div></div>
 </article><Closing title={s.closing}/></>
}
