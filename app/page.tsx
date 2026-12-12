import { Hero } from "@/components/hero";
import { HireSection } from "@/components/sections/hire";
import { KnowSection } from "@/components/sections/know";
import { ProjectsSection } from "@/components/sections/projects";
import { ValueSection } from "@/components/sections/value";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="know" className="scroll-mt-24 pt-16"><KnowSection /></section>
      <section id="value" className="scroll-mt-24 pt-16"><ValueSection /></section>
      <section id="projects" className="scroll-mt-24 pt-16"><ProjectsSection /></section>
      <section id="hire" className="scroll-mt-24 pt-16"><HireSection /></section>
    </>
  );
}
