import { BrandIcon } from "@/components/brand-icon";
import type { BrandKey } from "@/lib/brand-icons";

const ITEMS: { key: BrandKey | null; label: string }[] = [
  { key: "react", label: "React" }, { key: "nextjs", label: "Next.js" }, { key: "node", label: "Node.js" }, { key: "mongodb", label: "MongoDB" },
  { key: "postgres", label: "PostgreSQL" }, { key: "aws", label: "AWS" }, { key: "n8n", label: "n8n" }, { key: null, label: "AI / LLMs" },
];

// AI / LLMs has no single brand mark, so it gets a neutral sparkle glyph rather than a borrowed logo.
const Sparkle = () => (
  <svg aria-hidden viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9L12 2.5zm6.5 11.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6z" /></svg>
);

export function TechStrip() {
  return (
    <div className="mt-5 flex flex-col gap-4 px-2 sm:mt-6 lg:flex-row lg:items-center lg:gap-10 lg:px-4">
      <p className="shrink-0 text-sm text-muted">Technologies I build with</p>
      <ul className="-mx-2 flex min-w-0 flex-1 items-center gap-x-9 overflow-x-auto px-2 pb-2 [scrollbar-width:none] lg:justify-between [&::-webkit-scrollbar]:hidden" aria-label="Technologies and tools">
        {ITEMS.map((t) => (
          <li key={t.label} className="group flex shrink-0 items-center gap-2.5 text-[0.9375rem] text-muted transition-colors hover:text-text">
            <span className="grid size-6 place-items-center opacity-80 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0">
              {t.key ? <BrandIcon name={t.key} size={22} /> : <Sparkle />}
            </span>
            {t.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
