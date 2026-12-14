import Link from "next/link";
import { TiltedCard } from "@/components/tilted-card";
import { Reveal } from "@/components/reveal";
import { capabilities } from "@/lib/content";

// Outcomes below are the figures stated in the resume, nothing more.
const proof: Record<string, string> = {
  "Frontend engineering": "MERN apps with page load improved by approximately 20%.",
  "Backend & APIs": "Reusable backend APIs and components cut repetitive development effort by approximately 25%.",
  "Business automation": "n8n and Google Apps Script workflows reduced manual processing by approximately 30%.",
  "AI & LLM workflows": "AI tools and third-party APIs integrated to minimize manual intervention.",
  "Data": "Used MongoDB to build application features during an internship.",
  "Engineering practice": "Debugged and tested features during an internship, improving application stability.",
};

export function ValueSection() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-6">
      <h2 className="max-w-3xl text-[clamp(2.4rem,6vw,4rem)] font-bold">Less manual work, software that holds up</h2>
      <p className="mt-5 text-lg text-muted">Each area below starts with the problem a team has and what I bring to it.</p>
      <ul className="mt-14 grid gap-5 md:grid-cols-2">
        {capabilities.map((c, i) => (
          <li key={c.title}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <TiltedCard className="h-full rounded-[22px] border border-line bg-surface p-7 transition-colors duration-300 hover:border-accent-fg">
                <p className="text-sm text-muted">When you need</p>
                <h2 className="mt-1 text-2xl font-semibold">{c.need}</h2>
                <p className="mt-5 text-sm text-muted">What I bring: {c.title.toLowerCase()}</p>
                <p className="mt-1">{proof[c.title]}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${c.title} tools`}>
                  {c.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{s}</li>)}
                </ul>
              </TiltedCard>
            </Reveal>
          </li>
        ))}
      </ul>
      <div className="mt-16 flex flex-wrap gap-3">
        <Link href="#projects" className="btn-glass-primary rounded-full px-6 py-3 font-medium text-on-accent transition-transform hover:-translate-y-0.5">See it in projects</Link>
        <Link href="#hire" className="rounded-full btn-glass px-6 py-3 font-medium transition-colors hover:bg-surface">Work with me</Link>
      </div>
    </div>
  );
}
