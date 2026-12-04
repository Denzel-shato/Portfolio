import {pageMetadata} from "@/content/metadata";
import {PageIntro} from "@/components/page-frame";
import {CaseSection} from "@/components/section";
import {CONTACT} from "@/content/site";
export const metadata=pageMetadata("/privacy/");
export default function Privacy(){return <article className="cs">
 <PageIntro label="Privacy" title="Information and contact." lead="This notice explains how the portfolio and its contact options handle information."/>
 <CaseSection number="01" label="Browsing"><h2>Viewing the website.</h2><p>The current build is a static website. It does not include advertising trackers, analytics scripts or an account system. Fonts and portfolio images are served with the site. The site is hosted on Cloudflare Workers. Hosting infrastructure may process request information, including IP addresses, to deliver and secure the site.</p></CaseSection>
 <CaseSection number="02" label="Enquiries"><h2>When you get in touch.</h2><p>The project brief prepares a draft locally in your browser. It does not submit a form to a database or send an email. If you send the draft, email directly, or use WhatsApp, the information you choose to share is handled through that communication service and can be used to discuss your enquiry.</p><p>Please do not send passwords, customer records or sensitive information through the initial contact channels.</p></CaseSection>
 <CaseSection number="03" label="External links"><h2>Other services.</h2><p>Email is hosted by Namecheap Private Email. If you book a consultation, Cal.com handles the booking information you submit, and Google Calendar and Google Meet support scheduling and the meeting. This information is used to arrange the call and discuss your enquiry. Links to these services, GitHub, WhatsApp and hosted product demonstrations take you to separate services with their own privacy practices. The portfolio’s product screenshots use fictional demo records and do not contain real customer conversations.</p></CaseSection>
 <CaseSection number="04" label="Questions"><h2>Contact about privacy.</h2><p>For questions or requests about information you have shared, contact <a className="more" href={CONTACT.emailHref}>{CONTACT.email}</a>.</p></CaseSection>
 </article>}
