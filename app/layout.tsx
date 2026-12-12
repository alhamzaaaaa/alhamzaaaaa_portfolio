import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteNav } from "@/components/site-nav";
import { themeInitScript } from "@/components/theme-switcher";
import { profile } from "@/lib/content";
import "./globals.css";

const display = localFont({ src: "./fonts/montelisa.woff2", variable: "--font-montelisa", display: "swap" });
const body = localFont({ src: "./fonts/megi-sans.woff2", variable: "--font-megi", display: "swap" });
const script = localFont({ src: "./fonts/bellaboo.woff2", variable: "--font-bellaboo", display: "swap", preload: false });
const jsonLd = JSON.stringify({
  "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: "Full Stack Developer and AI Automation Engineer",
  email: profile.email, address: { "@type": "PostalAddress", addressLocality: "Lucknow", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
  sameAs: [profile.links.linkedin, profile.links.github], alumniOf: "Integral University",
}).replace(/</g, "\\u003c");
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} — Full Stack Developer & AI Automation Engineer`, template: `%s — ${profile.name}` },
  description: profile.summary,
  openGraph: { type: "website", siteName: profile.name },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="oxblood" className={`${display.variable} ${body.variable} ${script.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInitScript }} /></head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-surface focus:px-3 focus:py-2">Skip to content</a>
        <SiteNav />
        <main id="main" className="pt-24">{children}</main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      </body>
    </html>
  );
}
