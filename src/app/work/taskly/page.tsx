import {pageMetadata} from "@/content/metadata";
import {ProjectCase} from "@/components/project-case";
import {TASKLY} from "@/content/projects";
export const metadata=pageMetadata("/work/taskly/");
export default function Page(){return <ProjectCase study={TASKLY}/>}
