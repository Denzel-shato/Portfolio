import type {Metadata} from "next";
import {PageIntro} from "@/components/page-frame";
import {CaseSection} from "@/components/section";
import {CONTACT} from "@/content/site";
export const metadata:Metadata={title:"Privacy",description:"How this portfolio preview handles information and contact enquiries."};
export default function Privacy(){return <article className="cs">
 <PageIntro label="Privacy" title="Information and contact." lead="This notice describes the current portfolio preview. It will be reviewed against the actual hosting and contact services before public launch."/>
 <CaseSection number="01" label="Browsing"><h2>Viewing the website.</h2><p>The current build is a static website. It does not include advertising trackers, analytics scripts or an account system. Fonts and portfolio images are served with the site. Hosting infrastructure may keep access logs; the provider and retention settings must be confirmed for the final deployment.</p></CaseSection>
 <CaseSection number="02" label="Enquiries"><h2>When you get in touch.</h2><p>The project brief prepares a draft locally in your browser. It does not submit a form to a database or send an email. If you send the draft, email directly, or use WhatsApp, the information you choose to share is handled through that communication service and can be used to discuss your enquiry.</p><p>Please do not send passwords, customer records or sensitive information through the initial contact channels.</p></CaseSection>
 <CaseSection number="03" label="External links"><h2>Other services.</h2><p>Links to GitHub and WhatsApp take you to separate services with their own privacy practices. The portfolio’s product screenshots use fictional demo records and do not contain real customer conversations.</p></CaseSection>
 <CaseSection number="04" label="Questions"><h2>Contact about privacy.</h2><p>For questions or requests about information you have shared, contact <a className="more" href={CONTACT.emailHref}>{CONTACT.email}</a>.</p><p>Mailbox setup and delivery must be verified before this preview is published.</p></CaseSection>
 </article>}
