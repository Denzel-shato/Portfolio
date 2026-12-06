import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader, SiteFooter } from "@/components/site-shell";
import { MotionEnhancement } from "@/components/motion-enhancement";
import "./globals.css";

const sg=localFont({src:"./fonts/schibsted.woff2",weight:"400 900",display:"swap",variable:"--font-sg",adjustFontFallback:false});
const nr=localFont({src:[{path:"./fonts/newsreader.woff2",weight:"200 800",style:"normal"},{path:"./fonts/newsreader-italic.woff2",weight:"200 800",style:"italic"}],display:"swap",variable:"--font-nr",adjustFontFallback:false});
const pm=localFont({src:"./fonts/plex-mono.woff2",weight:"400",display:"swap",variable:"--font-pm",preload:false,adjustFontFallback:false});
export const metadata: Metadata={
  metadataBase:new URL("https://denzelshato.com"),
  title:{default:"Denzel Shato — Software, SaaS & Automation Consultant",template:"%s | Denzel Shato"},
  description:"Thoughtfully engineered custom software, SaaS products, automation, and integrations for businesses, founders, and individuals.",
  robots:{index:true,follow:true},
  openGraph:{type:"website",siteName:"Denzel Shato",locale:"en_US"},
};
export const viewport: Viewport={themeColor:"#F4F5F3"};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en-US" className={`${sg.variable} ${nr.variable} ${pm.variable}`}><body>
    <noscript><style>{".trace-pending .tabs,.trace-pending .trace-controls{display:none}.trace-pending .trace-panel:not(#s1){display:block}.trace-pending .trace-fallback-label{display:block}"}</style></noscript>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <SiteHeader />
    <main id="main-content" tabIndex={-1}>{children}</main>
    <SiteFooter />
    <MotionEnhancement />
  </body></html>
}
