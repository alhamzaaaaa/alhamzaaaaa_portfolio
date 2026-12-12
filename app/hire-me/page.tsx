import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { profile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Hire me",
  description: "Hire Ameer Hamza Ansari for full-stack development and AI automation work. Send a message or email directly.",
  alternates: { canonical: "/hire-me" },
};

export default function HireMe() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <h1 className="text-[clamp(2.4rem,6vw,4rem)] font-bold">Let’s build something that saves your team time</h1>
        <p className="mt-5 text-lg text-muted">Tell me what you’re building or which process is eating hours. I work on full-stack web apps and AI automation, and I’m open to new roles and projects.</p>
        <ul className="mt-8 space-y-3">
          <li><a className="underline decoration-accent-fg underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><a className="underline decoration-accent-fg underline-offset-4" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in new tab)</span></a></li>
          <li><a className="underline decoration-accent-fg underline-offset-4" href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub<span className="sr-only"> (opens in new tab)</span></a></li>
        </ul>
      </div>
      <div className="relative rounded-[22px] border border-line bg-surface p-7 md:p-9"><ContactForm /></div>
    </div>
  );
}
