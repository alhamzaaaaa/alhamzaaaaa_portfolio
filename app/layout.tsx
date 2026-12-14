import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteNav } from "@/components/site-nav";
import { themeInitScript } from "@/components/theme-switcher";
import { profile } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const display = localFont({ src: [{ path: "./fonts/instrument-serif.woff2", style: "normal", weight: "400" }, { path: "./fonts/instrument-serif-italic.woff2", style: "italic", weight: "400" }], variable: "--font-display-face", display: "swap" });
const body = localFont({ src: "./fonts/figtree.woff2", weight: "300 900", variable: "--font-body-face", display: "swap" });


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${profile.name} — Full Stack & AI Automation Engineer, Lucknow`, template: `%s — ${profile.name}` },
  description: profile.summary,
  keywords: ["Ameer Hamza Ansari", "Ameer Hamza Ansari Lucknow", "Full Stack Developer Lucknow", "AI Automation Engineer", "MERN stack developer", "Next.js developer", "n8n automation", "CloudFort Technologies"],
  authors: [{ name: profile.name, url: SITE_URL }], creator: profile.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "profile", url: "/", siteName: profile.name, locale: "en_IN", title: `${profile.name} — Full Stack Developer & AI Automation Engineer`, description: profile.summary, firstName: "Ameer Hamza", lastName: "Ansari" },
  twitter: { card: "summary_large_image", title: `${profile.name} — Full Stack Developer & AI Automation Engineer`, description: profile.summary },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="parchment" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInitScript }} /></head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-surface focus:px-3 focus:py-2">Skip to content</a>
        <SiteNav />
        <main id="main" className="pt-24">{children}</main>
      </body>
    </html>
  );
}
