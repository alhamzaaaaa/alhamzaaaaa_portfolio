import { FloatingSocials } from "@/components/floating-socials";
import { ContactForm } from "@/components/contact-form";
import { profile } from "@/lib/content";

export function HireSection() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-24 pt-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <h2 className="text-[clamp(2.4rem,6vw,4rem)] font-bold">Let’s build something that saves your team time</h2>
        <p className="mt-5 text-lg text-muted">Tell me what you’re building or which process is eating hours. I work on full-stack web apps and AI automation, and I’m open to new roles and projects.</p>
        <p className="mt-8 text-muted">Or write to <a className="underline decoration-accent-fg underline-offset-4 text-text" href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <FloatingSocials />
      </div>
      <div className="relative rounded-[22px] border border-line bg-surface p-7 md:p-9"><ContactForm /></div>
    </div>
  );
}
