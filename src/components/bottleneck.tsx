import {ProjectNumber} from "./section";
import "./bottleneck.css";

const play="/bottleneck/";
// The supplied screenshot of the live simulation, served unaltered at its native size.
const cover={src:"/bottleneck/cover-client-projects.webp",width:1439,height:819};

export function Bottleneck(){
  return <section id="bottleneck" aria-labelledby="bn-title" style={{paddingTop:0}}>
    <div className="wrap g open rule bn-project">
      <div className="stack bn-title">
        <ProjectNumber number={5} kind="Interactive demonstration"/>
        <h2 id="bn-title">Bottleneck</h2>
        <p className="bn-subtitle">Experience the value of <em>automation.</em></p>
      </div>
      <div className="stack bn-intro">
        <p className="lead">Every business loses hours each week to repetitive manual work and process bottlenecks. Bottleneck makes that loss tangible, so you can experience what better systems change instead of taking my word for it.</p>
        <p>I built it as an interactive business simulation. You step into a realistic scenario, make the operational decisions, and see how a manual process compares with an automated one: how routine tasks use up capacity, how a bottleneck holds back delivery, and what well-implemented automation gives back.</p>
        <p>It is a working demonstration of how custom software and automation turn inefficient workflows into more reliable, scalable operations, and it is meant to be used, not just read about.</p>
        <p className="status">A simulation with illustrative scenarios, not a record of client results.</p>
        <div className="actions project-actions">
          <a className="btn" href={play}>Experience the simulation <span aria-hidden="true">→</span></a>
          <a className="more" href={play+"?estimate=1"}>Use my own numbers</a>
        </div>
      </div>
      <figure className="bn-cover">
        <a href={play}>
          <img src={cover.src} width={cover.width} height={cover.height} loading="lazy" decoding="async" alt="Bottleneck simulation, Client projects scenario. A panel titled “What would you automate?” offers two tasks for software to handle, filing uploads and sending receipts. A tally shows 20 files filed and 10 waiting after one hour by hand."/>
        </a>
        <figcaption>
          <div>
            <strong>Client projects scenario</strong>
            <small>The task choice on the left, the results of working by hand on the right.</small>
            <small>Screenshot of the live simulation.</small>
          </div>
          <span className="id">BN / 01</span>
        </figcaption>
      </figure>
      <div className="three bn-experience">
        <div><h3>Enter a realistic scenario</h3><p>Choose one of five businesses and start with the work done by hand, inside a simulated hour.</p></div>
        <div><h3>Decide what software handles</h3><p>Pick the task to automate, then watch what it does to the queue, the finished work and what slips through.</p></div>
        <div><h3>Compare the outcomes</h3><p>See manual and automated results side by side, then estimate the monthly time saved with your own numbers.</p></div>
      </div>
    </div>
  </section>
}
