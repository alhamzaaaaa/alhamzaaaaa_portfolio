import type { Metadata } from "next";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "FlowCRM, an automated CRM on Google Workspace, and FLIPPER, a real-time language chat app built with the MERN stack.",
  alternates: { canonical: "/projects" },
};

const link = "inline-flex items-center rounded-full px-5 py-2.5 font-medium transition-transform hover:-translate-y-0.5";

export default function Projects() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-10">
      <h1 className="text-[clamp(2.4rem,6vw,4rem)] font-bold">Things I’ve built</h1>
      <div className="mt-14 space-y-8">
        {projects.map((p, i) => (
          <Reveal key={p.name}>
            <article className="grid gap-8 rounded-[22px] border border-line bg-surface p-7 transition-colors hover:border-accent-fg md:grid-cols-[1.2fr_1fr] md:p-10">
              <div>
                <p className="text-sm text-muted">{"role" in p ? p.role : "Project"}</p>
                <h2 className="mt-1 text-4xl font-bold">{p.name}</h2>
                <p className="mt-4 text-lg">{p.summary}</p>
                <p className="mt-3 text-muted">{p.note}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  {"live" in p && <a href={p.live} target="_blank" rel="noopener noreferrer" className={`${link} bg-accent text-on-accent`}>Live demo<span className="sr-only"> (opens in new tab)</span></a>}
                  {"repo" in p && <a href={p.repo} target="_blank" rel="noopener noreferrer" className={`${link} border border-line`}>GitHub<span className="sr-only"> (opens in new tab)</span></a>}
                </div>
              </div>
              <div className="rounded-2xl border border-line bg-bg p-6">
                <h3 className="text-lg font-semibold">Key features</h3>
                <ul className="mt-3 space-y-2 text-muted">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <h3 className="mt-6 text-lg font-semibold">Built with</h3>
                <ul className="mt-3 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{s}</li>)}</ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
