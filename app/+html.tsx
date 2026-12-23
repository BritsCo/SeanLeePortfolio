import type { PropsWithChildren } from "react";

// Link previews (LinkedIn, WhatsApp, Slack) need absolute URLs, so they point at the live domain.
const SITE_URL = "https://seanlee.britsco.com";

const DESCRIPTION =
  "Sean-Lee Brits is a software developer in South Africa who builds mobile apps, web tools and the APIs behind them, from first idea to production.";

// Structured data so search engines know this is a person's portfolio and who it belongs to.
const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Sean-Lee Brits",
      jobTitle: "Software Developer",
      url: SITE_URL,
      image: `${SITE_URL}/og.jpg`,
      worksFor: { "@type": "Organization", name: "Skydroids" },
      address: { "@type": "PostalAddress", addressLocality: "Klerksdorp", addressRegion: "North West", addressCountry: "ZA" },
      knowsAbout: ["Android", "React Native", "React", "TypeScript", "Node.js", "Spring Boot", ".NET", "GIS", "Offline-first apps"],
      sameAs: ["https://www.linkedin.com/in/sean-lee-brits-5256bb185/", "https://github.com/SeanBritsDev"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Sean-Lee Brits, software developer",
      author: { "@id": `${SITE_URL}/#person` },
    },
  ],
});

// Runs before first paint so the saved (or system) theme never flashes.
const THEME_SCRIPT = `(function(){try{var s=localStorage.getItem('portfolio-theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=d?'dark':'light';}catch(e){document.documentElement.dataset.theme='light';}})();`;

// The site is motion-led, so it plays full motion by default, even when the OS asks for
// reduced motion (Windows "Animation effects" off made it look broken). Visitors who need
// it calmer can open any page with ?motion=calm (remembered); ?motion=full switches back.
const MOTION_SCRIPT = `(function(){try{var q=new URLSearchParams(location.search).get('motion');if(q==='calm')localStorage.setItem('motion','calm');if(q==='full'||q==='auto')localStorage.removeItem('motion');if(localStorage.getItem('motion')==='calm')return;document.documentElement.classList.add('force-motion');var mm=window.matchMedia.bind(window);window.matchMedia=function(s){if(/prefers-reduced-motion/.test(s)){var r=mm('(min-width: 0px)');return{matches:/no-preference/.test(s),media:s,onchange:null,addEventListener:function(){},removeEventListener:function(){},addListener:function(){},removeListener:function(){},dispatchEvent:function(){return false}};}return mm(s);};}catch(e){}})();`;

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>Sean-Lee Brits, software developer</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="theme-color" content="#eceee8" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="alternate" type="text/plain" title="Site summary for AI assistants" href="/llms.txt" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Sean-Lee Brits, software developer" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:image" content={`${SITE_URL}/og.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Sean-Lee Brits, software developer" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={`${SITE_URL}/og.jpg`} />
        <meta name="author" content="Sean-Lee Brits" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta property="og:site_name" content="Sean-Lee Brits" />
        <meta property="og:locale" content="en_ZA" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: MOTION_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
