import { BRANDS, type BrandKey } from "@/lib/brand-icons";

// Near-black marks (GitHub, Next.js) would vanish on dark themes, so they follow the text colour.
const isDark = (hex: string) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114) < 60; };

export function BrandIcon({ name, size = 24, label, className }: { name: BrandKey; size?: number; label?: string; className?: string }) {
  const b = BRANDS[name];
  return (
    <svg viewBox={b.vb} width={size} height={size} fill={isDark(b.hex) ? "currentColor" : b.hex} className={className}
      role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {b.d.map((d) => <path key={d.slice(0, 24)} d={d} />)}
    </svg>
  );
}
