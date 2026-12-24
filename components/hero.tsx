import Image from "next/image";
import { ResumeButton } from "./resume-button";
import { TechStrip } from "./tech-strip";
import { profile } from "@/lib/content";

// Rise-in is pure CSS (see .hero-rise in globals.css): the text is in the first HTML and never waits for JavaScript.
const rise = (ms: number) => ({ ["--d" as string]: `${ms}ms` });
const STATS = [
  { value: "2+ Years", label: "Professional Experience" },
  { value: "Full Stack", label: "Development" },
  { value: "AI + Automation", label: "Specialization" },
];

export function Hero() {
  return (
    <section id="home" className="mx-auto max-w-[88rem] scroll-mt-24 px-3 pb-6 pt-2 sm:px-5">
      <div className="hero-grain relative overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_30px_80px_-40px_rgb(0_0_0/0.45)] sm:rounded-[2.5rem]">
        <div className="relative grid lg:grid-cols-[1.08fr_0.92fr]">
          {/* left: editorial copy */}
          <div className="relative z-10 flex flex-col justify-center p-6 sm:p-12 lg:p-16 lg:pr-4">
            <p className="hero-rise text-sm text-muted sm:text-base" style={rise(0)}>{profile.name} · Lucknow, India</p>
            <h1 className="mt-5">
              <span className="sr-only">{profile.name}, Full Stack Developer and AI Automation Engineer in Lucknow, India. </span>
              <span aria-hidden className="hero-rise block text-[clamp(2.4rem,4.9vw,4.9rem)] leading-[0.98] tracking-[-0.025em]" style={rise(80)}>Building Digital</span>
              <span aria-hidden className="hero-rise block text-[clamp(2.4rem,4.9vw,4.9rem)] italic leading-[0.98] tracking-[-0.025em] text-muted lg:whitespace-nowrap" style={rise(170)}>Experiences That Scale.</span>
            </h1>
            <p className="hero-rise mt-7 max-w-md text-[1.0625rem] leading-relaxed text-muted sm:mt-8" style={rise(280)}>
              I’m a Full Stack Engineer &amp; AI Automation Engineer building scalable web applications and intelligent workflows that solve real-world problems.
            </p>
            <div className="hero-rise mt-8 flex flex-wrap items-center gap-3 sm:mt-10" style={rise(380)}>
              <ResumeButton variant="solid" />
              <a href="#hire" className="btn-outline inline-flex items-center justify-center rounded-full px-5 py-3 sm:px-6 font-medium">Let’s Connect</a>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-line pt-6 sm:mt-14 sm:gap-8">
              {STATS.map((s, i) => (
                <div key={s.value} className="hero-rise min-w-0" style={rise(480 + i * 90)}>
                  <dt className="font-display text-[1.15rem] leading-tight sm:text-[1.9rem] lg:text-[2.1rem]">{s.value}</dt>
                  <dd className="mt-1.5 text-[0.75rem] leading-snug text-muted sm:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* right: monochrome portrait that fills the column and sits on the container's bottom edge */}
          <div className="relative min-h-[23rem] sm:min-h-[30rem] lg:min-h-[40rem]">
            <div aria-hidden className="absolute inset-0 [background:radial-gradient(60%_55%_at_55%_58%,color-mix(in_srgb,var(--text)_13%,transparent),transparent_72%)]" />
            <div className="hero-portrait absolute -inset-x-[9%] bottom-0 top-0 lg:-inset-x-[7%]">
              <Image src="/portrait-bw.webp" alt={`Portrait of ${profile.name}`} fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-contain object-bottom" />
            </div>
            <a href="#hire" className="hero-card group absolute bottom-4 right-4 z-10 flex w-[min(19.5rem,calc(100%-2rem))] items-end justify-between gap-4 rounded-[1.4rem] border border-white/15 bg-[rgb(14_14_16/0.62)] p-4 text-white shadow-[0_18px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 sm:bottom-8 sm:right-8 sm:p-5">
              <span className="min-w-0">
                <span className="block text-[0.6875rem] tracking-[0.16em] text-white/60">CURRENTLY</span>
                <span className="mt-1.5 block font-display text-[1.35rem] leading-tight">Open to Opportunities</span>
                <span className="mt-1.5 block text-[0.8125rem] leading-snug text-white/70">Available for interesting projects, collaborations and engineering opportunities.</span>
              </span>
              <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-[#0e0e10] transition-transform duration-300 group-hover:rotate-45">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </span>
              <span className="sr-only">Get in touch about opportunities</span>
            </a>
          </div>
        </div>
      </div>
      <TechStrip />
    </section>
  );
}
