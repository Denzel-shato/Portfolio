import {LiveProjectLink} from "./live-project";
import {ProductFigure} from "./product-figure";
import {ProjectNumber} from "./section";
import {NORTHLINE_CAPABILITIES,NORTHLINE_CATEGORY,NORTHLINE_LIVE_FIGURE,NORTHLINE_STATUS} from "@/content/northline-case";
import "./northline.css";

// Every claim here is limited to what the project brief and the supplied screenshots establish.
const BENEFITS=[
  {title:"One view of the operation",text:"Orders, inventory, risk and dispatch sit in one workspace, so the day is not pieced together from separate tools."},
  {title:"Attention where it matters",text:"Risk monitoring and prioritization put the most pressing orders and the next action first."},
  {title:"Answers without the hunt",text:"Operators ask in plain language, by voice, and the assistant retrieves the data or opens the right screen."},
  {title:"People stay in control",text:"The AI prepares recommended actions. A person reviews and approves them."}
] as const;

export function Northline(){
  return <section id="work" aria-labelledby="nl-title" style={{paddingTop:0}}>
    <div className="wrap g open rule nl-project">
      <div className="stack nl-title">
        <ProjectNumber number={1} kind="Flagship project"/>
        <h2 id="nl-title">Northline</h2>
        <p className="nl-subtitle">Intelligent <em>Operations Desk</em></p>
        <p className="label">{NORTHLINE_CATEGORY}</p>
      </div>
      <div className="stack nl-intro">
        <p className="lead">Northline brings orders, inventory, risk and dispatch into one workspace, then tells operators what needs attention first.</p>
        <p>I built it as a working demonstration of how custom software and AI can make complex operations more accessible, connected and actionable. Operators can ask for specific information, move around the application by voice, and review the actions the assistant prepares.</p>
        <p>For a business, that means one view of the day instead of several tools, the most pressing orders surfaced first, and answers without hunting through screens, with people approving the recommended actions.</p>
        <p className="status">{NORTHLINE_STATUS} For a client, the same approach would be built around your own systems, data and processes.</p>
        <div className="actions project-actions"><LiveProjectLink slug="northline"/><a className="more" href="/work/northline/">Read the Northline case study</a></div>
      </div>
      <div className="project-media nl-media"><ProductFigure {...NORTHLINE_LIVE_FIGURE}/></div>
      <div className="three nl-benefits">
        {BENEFITS.map(b=><div key={b.title}><h3>{b.title}</h3><p>{b.text}</p></div>)}
      </div>
      <div className="nl-features">
        <p className="label">What it does</p>
        <ul>{NORTHLINE_CAPABILITIES.map(c=><li key={c}>{c}</li>)}</ul>
      </div>
    </div>
  </section>
}
