import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import Motion from "@/components/site/Motion";
import "./brand.css";

/* Inter Tight, served from this site with a size-matched fallback, so text never swaps or jumps. */
const interTight = localFont({
  src: "../../../node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter-tight",
  fallback: ["Helvetica Neue", "Arial", "system-ui", "sans-serif"],
  adjustFontFallback: "Arial",
});

/*
  The public site: black ground, one grotesk (Inter Tight) in giant caps and small labels,
  WebGL grounds behind the big screens, film grain over everything, smooth scrolling.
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
    <html lang="en" className={interTight.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body suppressHydrationWarning>
        <SiteNav />
        <main id="top">{children}</main>
        <SiteFooter />
        <div className="grain" aria-hidden="true" />
        <Motion />
      </body>
    </html>
  );
}
