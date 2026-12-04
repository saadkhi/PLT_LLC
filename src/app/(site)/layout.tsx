import type { Metadata, Viewport } from "next";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import Motion from "@/components/site/Motion";
import "./brand.css";

/*
  The public site: black ground, one grotesk (Inter Tight) in giant caps and small labels,
  WebGL grain grounds behind the big screens, film grain over everything, smooth scrolling.
  Styles in ./brand.css; motion in components/site/Motion.tsx and Shader.tsx.
*/

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050608",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://plt-llc.vercel.app"),
  title: "Primeline IT Services: AI and software for growing businesses",
  description:
    "Primeline finds the manual work in your company, builds the AI and software that takes it over, and keeps it running. Start with a free audit.",
  openGraph: {
    title: "Primeline IT Services: AI and software for growing businesses",
    description: "AI agents, custom software, data and marketing systems, built and run by one team. Start with a free audit.",
    siteName: "Primeline IT Services",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.svg" },
};

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400..900&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body suppressHydrationWarning>
        <svg className="defs" aria-hidden="true" focusable="false">
          <filter id="rough" x="-2%" y="-10%" width="104%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <SiteNav />
        <main id="top">{children}</main>
        <SiteFooter />
        <div className="grain" aria-hidden="true" />
        <Motion />
      </body>
    </html>
  );
}
