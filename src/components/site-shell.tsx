import { CONTACT, NAVIGATION } from "@/content/site";

function NavLinks(){return <>{NAVIGATION.map(({label,href})=><a key={href} href={href}>{label}</a>)}</>}
export function SiteHeader(){
  return <header><div className="wrap">
    <a className="mark" href="/">Denzel Shato</a>
    <nav aria-label="Primary"><NavLinks /></nav>
    <details><summary>Menu</summary><div><nav aria-label="Mobile navigation" className="mobile-navigation"><NavLinks /></nav></div></details>
  </div></header>
}
export function SiteFooter(){
  return <footer><div className="wrap">
    <span>Denzel Shato · Harare, Zimbabwe</span>
    <span><a href="/privacy/">Privacy</a> &nbsp; <a href={CONTACT.github}>GitHub</a> &nbsp; <a href={CONTACT.emailHref}>Email</a> &nbsp; <a href={CONTACT.whatsapp}>WhatsApp</a></span>
  </div></footer>
}
