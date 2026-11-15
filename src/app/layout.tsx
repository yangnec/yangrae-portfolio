import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { content } from "@/data";

const site = content.en.site;

// Picks the language before first paint (saved choice, else browser language)
// and handles clicks on the header language switch.
const langScript = `(function(){var d=document.documentElement;function set(l){d.setAttribute('data-lang',l);d.lang=l;}var l=null;try{l=localStorage.getItem('lang')}catch(e){}if(l!=='ko'&&l!=='en'){l=(navigator.language||'').toLowerCase().indexOf('ko')===0?'ko':'en'}set(l);document.addEventListener('click',function(e){var b=e.target&&e.target.closest?e.target.closest('[data-lang-switch]'):null;if(!b)return;var n=d.getAttribute('data-lang')==='ko'?'en':'ko';set(n);try{localStorage.setItem('lang',n)}catch(e){}});})();`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.title}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.title}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${site.name} — ${site.title}`,
    description: site.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <head>
        <script id="lang-init" dangerouslySetInnerHTML={{ __html: langScript }} />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
