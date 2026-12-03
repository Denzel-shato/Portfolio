import type {Metadata} from "next";
import {ProjectCase} from "@/components/project-case";
import {TASKLY} from "@/content/projects";
export const metadata:Metadata={title:"Taskly",description:"A case study in agency-client workflows, relationship-based data and invoice state."};
export default function Page(){return <ProjectCase study={TASKLY}/>}
