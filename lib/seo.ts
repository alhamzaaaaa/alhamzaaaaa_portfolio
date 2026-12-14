import { faq } from "./faq";
import { profile } from "./content";
import { SITE_URL } from "./site";

const id = (s: string) => `${SITE_URL}/#${s}`;
export const jsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": id("website"), url: `${SITE_URL}/`, name: `${profile.name} — Portfolio`, inLanguage: "en", publisher: { "@id": id("person") } },
    { "@type": "ProfilePage", "@id": id("profile"), url: `${SITE_URL}/`, name: `${profile.name} — Full Stack Developer & AI Automation Engineer`, description: profile.summary, isPartOf: { "@id": id("website") }, mainEntity: { "@id": id("person") } },
    {
      "@type": "Person", "@id": id("person"), name: profile.name, alternateName: ["Ameer Hamza Ansari", "alhamzaaaaa"], disambiguatingDescription: "Full Stack Developer and AI Automation Engineer from Lucknow, Uttar Pradesh, India.", url: `${SITE_URL}/`, image: `${SITE_URL}/portrait.webp`,
      jobTitle: "Full Stack Developer and AI Automation Engineer", description: profile.summary, email: profile.email,
      address: { "@type": "PostalAddress", addressLocality: "Lucknow", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
      sameAs: [profile.links.linkedin, profile.links.github],
      worksFor: { "@type": "Organization", name: "CloudFort Technologies", address: { "@type": "PostalAddress", addressLocality: "Lucknow", addressCountry: "IN" } },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Integral University" },
      knowsAbout: ["Full-stack web development", "MERN stack", "Next.js", "TypeScript", "PostgreSQL", "AI automation", "n8n", "Google Apps Script", "LLM applications", "Retrieval-augmented generation", "AI agents", "Model Context Protocol"],
    },
    { "@type": "FAQPage", "@id": id("faq"), mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
}).replace(/</g, "\\u003c");
