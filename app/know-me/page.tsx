import type { Metadata } from "next";
import Link from "next/link";
import { StoryPipeline } from "@/components/story-pipeline";
import { journey, profile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Know me",
  description: "How Ameer Hamza Ansari went from a BCA at Integral University to building MERN apps and AI automations at CloudFort Technologies.",
  alternates: { canonical: "/know-me" },
};

export default function KnowMe() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-10">
      <h1 className="text-[clamp(2.4rem,6vw,4rem)] font-bold">From coursework to shipped systems</h1>
      <p className="mt-5 text-lg text-muted">{profile.summary}</p>
      <StoryPipeline items={journey} />
      <div className="mt-20 rounded-[22px] border border-line bg-surface p-8">
        <h2 className="text-2xl font-semibold">Where I’m heading</h2>
        <p className="mt-3 text-muted">
          Today I combine full-stack development with AI engineering: LLMs, RAG, agents with LangChain and LangGraph, and MCP, alongside an MCA at Integral University.
        </p>
        <Link href="/value" className="mt-6 inline-block rounded-full bg-accent px-5 py-2.5 font-medium text-on-accent transition-transform hover:-translate-y-0.5">See the value I bring</Link>
      </div>
    </article>
  );
}
