import { Faq } from "@/components/faq";
import { Hero } from "@/components/hero";
import { HireSection } from "@/components/sections/hire";
import { KnowSection } from "@/components/sections/know";
import { ProjectsSection } from "@/components/sections/projects";
import { ValueSection } from "@/components/sections/value";
import { jsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Hero />
      <section id="know" className="scroll-mt-24 pt-24"><KnowSection /></section>
      <section id="value" className="scroll-mt-24 pt-24"><ValueSection /></section>
      <section id="projects" className="scroll-mt-24 pt-24"><ProjectsSection /></section>
      <section id="hire" className="scroll-mt-24 pt-24"><HireSection /></section>
      <section id="faq" className="scroll-mt-24 pt-12"><Faq /></section>
    </>
  );
}
