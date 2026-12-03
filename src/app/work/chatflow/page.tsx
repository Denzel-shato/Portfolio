import {pageMetadata} from "@/content/metadata";
import {ProjectCase} from "@/components/project-case";
import {CHATFLOW} from "@/content/projects";
export const metadata=pageMetadata("/work/chatflow/");
export default function Page(){return <ProjectCase study={CHATFLOW}/>}
