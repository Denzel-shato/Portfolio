import {NORTHLINE_CAPABILITIES,NORTHLINE_CATEGORY} from "@/content/northline-case";
import "./northline.css";

// Every claim here is limited to what the project brief and the supplied screenshots establish.
const BENEFITS=[
  {title:"One view of the operation",text:"Orders, inventory, risk and dispatch sit in one workspace, so the day is not pieced together from separate tools."},
  {title:"Attention where it matters",text:"Risk monitoring and prioritization put the most pressing orders and the next action first."},
  {title:"Answers without the hunt",text:"Operators ask in plain language, by voice, and the assistant retrieves the data or opens the right screen."},
  {title:"People stay in control",text:"The AI prepares recommended actions. A person reviews and approves them."}
] as const;

export function NorthlineIntro(){
  return <div className="wrap nl-intro">
    <div className="g" style={{alignItems:"start"}}>
      <div className="stack nl-statement">
        <p className="label">{NORTHLINE_CATEGORY}</p>
        <h2>See the whole operation in one place, and <em>what needs attention first.</em></h2>
        <p className="lead">Orders, stock and dispatch often live in separate tools, and the day gets pieced together by hand. Northline is a working demonstration of what a connected, conversational workspace can do instead.</p>
        <p className="caveat">It runs on synthetic data. For a client, the same approach would be built around your own systems, data and processes.</p>
      </div>
      <div className="stack nl-does">
        <p className="label">What it does</p>
        <ul>{NORTHLINE_CAPABILITIES.map(c=><li key={c}>{c}</li>)}</ul>
      </div>
    </div>
    <div className="three nl-benefits">
      {BENEFITS.map(b=><div key={b.title}><h3>{b.title}</h3><p>{b.text}</p></div>)}
    </div>
  </div>
}
