import type { Metadata, Viewport } from "next";
import "../globals.css";

// The admin panel keeps Tailwind; the public site has its own root layout in (site).
// The fonts load from a stylesheet link, as on the public site: next/font's build-time download
// of Host Grotesk failed on Vercel's build machines.

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#e6dbc7",
};

export const metadata: Metadata = {
  title: "Admin | Primeline IT Services",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap"
        />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
