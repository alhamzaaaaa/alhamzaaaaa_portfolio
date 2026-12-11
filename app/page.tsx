import Link from "next/link";
import { HeroPortrait } from "@/components/hero-portrait";
import { profile } from "@/lib/content";

export default function Home() {
  return (
    <section className="mx-auto grid min-h-[calc(100svh-6rem)] max-w-6xl items-center gap-10 px-5 pb-12 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="order-2 lg:order-1">
        <p className="text-muted">{profile.roles.join(" and ")} in {profile.location.split(",")[0]}</p>
        <h1 className="mt-3 text-[clamp(2.75rem,8vw,5.75rem)] font-bold">{profile.name}</h1>
        <p className="mt-6 text-lg text-muted">
          I build MERN and Next.js applications and automate the business workflows around them with n8n, Google Apps Script and LLM integrations, so teams spend less time on manual work.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/projects" className="rounded-full bg-accent px-6 py-3 font-medium text-on-accent transition-transform hover:-translate-y-0.5">See my projects</Link>
          <Link href="/hire-me" className="rounded-full border border-line px-6 py-3 font-medium transition-colors hover:bg-surface">Get in touch</Link>
        </div>
      </div>
      <div className="order-1 lg:order-2"><HeroPortrait /></div>
    </section>
  );
}
