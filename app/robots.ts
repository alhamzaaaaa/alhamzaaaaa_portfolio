import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Search and AI crawlers are welcome: the goal of this site is to be found and cited. Only the API is off limits.
const BOTS = ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"];
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }, ...BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: "/api/" }))], sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL };
}
