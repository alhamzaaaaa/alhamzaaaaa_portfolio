import Link from "next/link";
import { Journey } from "@/components/journey/journey";
import { journey } from "@/lib/content";

export function KnowSection() {
  return (
    <>
      <div className="mx-auto max-w-3xl px-5 pb-10 pt-6">
        <h2 className="text-[clamp(2.4rem,6vw,4rem)]">From ccoursework to shipped systems</h2>
        <p className="mt-5 text-lg text-muted">I started with a BCA in 2023 and have been building ever since: first on my own, then through an internship, and now full time at CloudFort Technologies.</p>
        <p className="mt-3 text-muted">Scroll to walk through the path.</p>
      </div>
      <Journey items={journey} />
      <div className="mx-auto max-w-3xl px-5 pb-24 pt-10">
        <div className="rounded-[22px] border border-line bg-surface p-8">
          <h3 className="text-2xl">Where I’m heading</h3>
          <p className="mt-3 text-muted">Today I combine full-stack development with AI engineering: LLMs, RAG, agents with LangChain and LangGraph, and MCP, alongside an MCA at Integral University.</p>
          <Link href="#value" className="btn-glass-primary mt-6 inline-block rounded-full px-5 py-2.5 font-medium">See the value I bring</Link>
        </div>
      </div>
    </>
  );
}
