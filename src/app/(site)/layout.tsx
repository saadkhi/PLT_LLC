import type { Metadata, Viewport } from "next";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import KitBoot from "@/components/site/KitBoot";

/*
  type: software (an AI and software studio selling its own build work)
  deal: hero triptych, nav nav-cards, close close-word, footer footer-dark, rhythm dark-band,
        buttons arrow, mark wordmark, ground sage, radius soft, palette cobalt-on-sand, type host
  moments: word-highlight (home statement), liquid-type (home tools headline)
  The kit lives in /public/assets as plain files; KitBoot loads its scripts after hydration.
*/

const PALETTE = `:root { --p-bg:#e6dbc7; --p-surface:#ddd0b9; --p-ink:#062b8a; --p-muted:#3253a4; --p-accent:#062b8a; --p-accent-ink:#e6dbc7; --p-action:#062b8a; --p-action-ink:#e6dbc7; --p-inv-bg:#062b8a; --p-inv-surface:#153a90; --p-inv-ink:#e6dbc7; --p-inv-muted:#aab0bc; --p-inv-accent:#e6dbc7; --p-inv-accent-ink:#062b8a; --p-inv-action:#e6dbc7; --p-inv-action-ink:#062b8a; --font-display:"Host Grotesk",system-ui,sans-serif; --font-text:"Host Grotesk",system-ui,sans-serif; --font-mono:"JetBrains Mono",ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace; --display-weight:500; --display-tracking:-0.035em; --display-tracking-xl:-0.04em; }`;

const HEAD_ENTER = "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const HEAD_MOMENTS = "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

const STYLES = [
  "/assets/system.css",
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/backgrounds/backgrounds.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
  "/assets/ui/base.css",
  "/assets/ui/window/fragment.css",
  "/assets/ui/chat/fragment.css",
  "/assets/diagrams/diagram.css",
  "/site.css",
];

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#e6dbc7",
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
  other: { "site-kind": "software", "page-type": "software" },
};

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-type="software"
      data-radius="soft"
      data-ground="sage"
      data-buttons="arrow"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap"
        />
        {STYLES.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <style dangerouslySetInnerHTML={{ __html: PALETTE }} />
        <script dangerouslySetInnerHTML={{ __html: HEAD_ENTER }} />
        <script dangerouslySetInnerHTML={{ __html: HEAD_MOMENTS }} />
        <script src="/assets/backgrounds/backgrounds.js" />
        <link rel="modulepreload" href="/assets/system.js" />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
      </head>
      <body className="bg-paper" suppressHydrationWarning>
        <SiteNav />
        <main id="top">{children}</main>
        <SiteFooter />
        <KitBoot />
      </body>
    </html>
  );
}
