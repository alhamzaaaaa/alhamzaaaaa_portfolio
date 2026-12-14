import Image from "next/image";
import { ChatThread } from "@/components/chat-thread";
import { faq } from "@/lib/faq";
import { profile } from "@/lib/content";

// Chat-style Q&A. The text is real, crawlable content, and lib/faq.ts also feeds the FAQPage JSON-LD.
export function Faq() {
  return (
    <div className="mx-auto max-w-2xl px-4 pb-28 pt-6 sm:px-5">
      <h2 className="text-[clamp(2rem,4.5vw,3rem)]">Quick answers</h2>
      <p className="mt-3 text-muted">The questions people ask most, answered the way I would in a message.</p>

      <div className="mt-8 overflow-hidden rounded-[28px] border border-line bg-surface shadow-2xl">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-5" style={{ background: "color-mix(in srgb, var(--text) 4%, var(--surface))" }}>
          <span className="relative size-10 shrink-0 overflow-hidden rounded-full border border-line">
            <Image src="/portrait.webp" alt="" width={80} height={80} className="size-full object-cover object-top" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-medium leading-tight">{profile.name}</p>
            <p className="truncate text-sm text-muted">Open to new roles and projects</p>
          </div>
        </div>

        <ChatThread items={faq} />

        <a href="#hire" className="group flex items-center gap-3 border-t border-line px-4 py-3.5 transition-colors hover:bg-bg sm:px-5">
          <span className="flex-1 truncate rounded-full border border-line bg-bg px-4 py-2.5 text-muted transition-colors group-hover:border-accent-fg">Ask me something else…</span>
          <span className="btn-glass-primary grid size-10 shrink-0 place-items-center rounded-full transition-transform group-hover:scale-110" aria-hidden>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" /></svg>
          </span>
          <span className="sr-only">Go to the contact form</span>
        </a>
      </div>
    </div>
  );
}
