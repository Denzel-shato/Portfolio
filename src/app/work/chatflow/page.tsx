import type {Metadata} from "next";
import {ProjectCase} from "@/components/project-case";
import {CHATFLOW} from "@/content/projects";
export const metadata:Metadata={title:"ChatFlow",description:"A case study in real-time conversations, read receipts and call signaling."};
export default function Page(){return <ProjectCase study={CHATFLOW}/>}
