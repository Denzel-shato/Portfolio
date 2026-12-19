import {DemoAccess} from "@/components/live-project";
import {pageMetadata} from "@/content/metadata";
import {Closing} from "@/components/page-frame";
import {CaseSection,Evidence} from "@/components/section";
import {ProductFigure} from "@/components/product-figure";
import {NORTHLINE_CAPABILITIES,NORTHLINE_FACTS,NORTHLINE_LEAD,NORTHLINE_LIVE_FIGURE,NORTHLINE_OVERVIEW,NORTHLINE_OVERVIEW_FIGURE,NORTHLINE_STATUS} from "@/content/northline-case";

export const metadata=pageMetadata("/work/northline/");
export default function NorthlineCase(){
 return <><article className="cs">
  <section className="hero inner-hero" style={{paddingBottom:48}}><div className="wrap g">
    <p className="label side">Case study · Flagship project</p><h1 className="full">Northline</h1><p className="lead main">{NORTHLINE_LEAD}</p>
    <div className="full facts">{NORTHLINE_FACTS.map(([k,v])=><p key={k}><span className="label">{k}</span>{v}</p>)}</div>
  </div></section>
  <DemoAccess slug="northline"/>
  <div className="wrap"><ProductFigure {...NORTHLINE_OVERVIEW_FIGURE} eager/></div>
  <CaseSection number="02" label="Overview"><h2>One workspace for what needs attention.</h2>{NORTHLINE_OVERVIEW.map(t=><p key={t}>{t}</p>)}</CaseSection>
  <CaseSection number="03" label="Core capabilities"><h2>What Northline does.</h2><ul>{NORTHLINE_CAPABILITIES.map(c=><li key={c}>{c}</li>)}</ul></CaseSection>
  <Evidence label="03.1 · Conversational voice"><ProductFigure {...NORTHLINE_LIVE_FIGURE}/></Evidence>
  <CaseSection number="04" label="Status and limits"><h2 id="limits">What this is, and what it isn’t.</h2><p>{NORTHLINE_STATUS} It is not presented as a commercial product, and no verified commercial results or production business adoption are claimed.</p></CaseSection>
  <div className="wrap g case-continue"><div className="main actions"><a className="more" href="/work/">All projects</a></div></div>
 </article><Closing title="Building an operations product?"/></>
}
