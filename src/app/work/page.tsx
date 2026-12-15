import {LiveProjectLink,DemoLoginLink} from "@/components/live-project";
import {pageMetadata} from "@/content/metadata";
import {PageIntro,Closing} from "@/components/page-frame";
import {ProductFigure} from "@/components/product-figure";
import {ProjectNumber} from "@/components/section";
import {PROJECTS} from "@/content/projects";
export const metadata=pageMetadata("/work/");
export default function Work(){return <>
 <PageIntro label="Selected work · 01–03" title={<>The work, <em>shown working.</em></>} lead="Three self-initiated projects, with the implementation choices, actual interfaces and limits behind each one."><a className="more" href="/bottleneck/">Explore Bottleneck, my interactive automation simulation</a></PageIntro>
 {PROJECTS.map(p=><section className="work-entry" key={p.slug}><div className="wrap g open rule"><div className="side"><ProjectNumber number={p.number}/></div><div className="main stack"><h2>{p.title}</h2><p className="lead">{p.standfirst}</p><p>{p.description}</p><p className="label">{p.stack}</p><div className="actions project-actions"><LiveProjectLink slug={p.slug}/><DemoLoginLink slug={p.slug}/><a className="more" href={p.href}>Read the {p.title} case study</a><a className="more" href={p.repo}>View the source</a></div></div><div className="full hero-plate"><ProductFigure {...p.figure}/><p className="status project-index-status">{p.status}</p></div></div></section>)}
 <Closing/>
 </>}
