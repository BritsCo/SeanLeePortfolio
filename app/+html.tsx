import { ScrollViewStyleReset } from "expo-router/html";
import type { PropsWithChildren } from "react";

const DESCRIPTION =
  "Sean-Lee Brits — software developer building offline-first mobile apps, sync engines and GIS solutions used in large-scale government field audits.";

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
        <title>Sean-Lee Brits — Software Developer</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="theme-color" content="#07090D" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Sean-Lee Brits — Software Developer" />
        <meta property="og:description" content={DESCRIPTION} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

const GLOBAL_CSS = `
body { background-color: #07090D; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
::selection { background: rgba(45, 212, 191, 0.3); }
@keyframes pulse-dot { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
`;
