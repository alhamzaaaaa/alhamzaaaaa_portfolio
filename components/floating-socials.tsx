import { BrandIcon } from "@/components/brand-icon";
import type { BrandKey } from "@/lib/brand-icons";
import { profile } from "@/lib/content";

const LINKS: { key: BrandKey; label: string; aria: string; href: string; delay: number }[] = [
  { key: "gmail", label: "Gmail", aria: "Email Ameer with Gmail (opens in new tab)", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent("Hello Ameer")}`, delay: 0 },
  { key: "linkedin", label: "LinkedIn", aria: "Ameer on LinkedIn (opens in new tab)", href: profile.links.linkedin, delay: 0.9 },
  { key: "github", label: "GitHub", aria: "Ameer on GitHub (opens in new tab)", href: profile.links.github, delay: 1.8 },
];

export function FloatingSocials() {
  return (
    <ul className="mt-10 flex flex-wrap gap-6 sm:gap-8">
      {LINKS.map((l) => (
        <li key={l.key}>
          <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.aria} className="group flex flex-col items-center gap-3">
            <span className="tile-float btn-glass grid size-20 place-items-center rounded-3xl transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-110 group-active:scale-95" style={{ animationDelay: `${l.delay}s` }}>
              <BrandIcon name={l.key} size={36} />
            </span>
            <span className="text-sm text-muted transition-colors group-hover:text-text">{l.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
