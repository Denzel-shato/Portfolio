import type {FigureProps} from "@/components/product-figure";

/** Northline content. Every statement here comes from the owner's project brief or is visible in the supplied screenshots. */
export const NORTHLINE_LEAD="An intelligent workspace that helps businesses understand what is happening across their operations and decide what needs attention.";
export const NORTHLINE_SUBTITLE="Intelligent Operations Desk";
export const NORTHLINE_CATEGORY="Operational intelligence · Conversational AI";
export const NORTHLINE_STATUS="Working interactive demonstration using synthetic operational data.";
export const NORTHLINE_OVERVIEW:readonly string[]=[
 "Northline brings operational data, risk monitoring, inventory, orders and dispatch management into a unified workspace. Its conversational AI allows operators to retrieve specific business information, navigate the application through voice commands and prepare recommended actions for human approval.",
 "The project demonstrates how custom software and artificial intelligence can make complex business operations more accessible, connected and actionable."
];
export const NORTHLINE_HOME_SUMMARY="Operational data, risk monitoring, inventory, orders and dispatch in one workspace, with a conversational AI that retrieves information, navigates by voice and prepares recommended actions for human approval.";
export const NORTHLINE_CAPABILITIES:readonly string[]=[
 "Operational intelligence and risk prioritization.",
 "Real-time conversational voice AI.",
 "Contextual business data retrieval.",
 "Voice-controlled application navigation.",
 "Order, inventory and dispatch management.",
 "Recommended actions with human approval."
];
export const NORTHLINE_FACTS:readonly (readonly [string,string])[]=[
 ["Product",NORTHLINE_SUBTITLE],
 ["Category",NORTHLINE_CATEGORY],
 ["Access","Public; no sign-in or demo credentials required"],
 ["Status","Working demonstration; synthetic operational data"]
];

/** Primary evidence: the live voice assistant over the Priorities workspace. Used on the homepage, Work page and case study. */
export const NORTHLINE_LIVE_FIGURE:FigureProps={id:"NL / 01",desktop:"NL-01-live-desktop",title:"The live voice assistant",description:"The conversational assistant listening over the Priorities workspace.",alt:"Northline voice assistant listening over the Priorities workspace, which lists five fictional orders and a recommended dispatch action."};
/** Secondary evidence: the morning briefing and operational overview. */
export const NORTHLINE_OVERVIEW_FIGURE:FigureProps={id:"NL / 00",desktop:"NL-00-overview-desktop",title:"The morning briefing",description:"An alert, order and risk totals, the dispatch schedule and the next priority.",alt:"Northline morning briefing showing an alert, order and risk totals, a dispatch schedule and the next priority, all fictional data."};
