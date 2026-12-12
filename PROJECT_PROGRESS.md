# Project progress

## Done (Phase 1–2, partial Phase 3)
- Audit complete. All resume links extracted (LinkedIn, GitHub, FlowCRM repo, FLIPPER live).
- Scaffold: Next.js 15 App Router, TypeScript, Tailwind v4, pinned deps (package.json). Not yet installed or built.
- Design tokens + 3 themes in `app/globals.css` (Slate Signal default, Porcelain, Verdigris).
- No-flash theme persistence (`components/theme-switcher.tsx`, inline script in layout).
- Root layout with self-hosted fonts (Bricolage Grotesque, Instrument Sans), skip link, base metadata.
- Glass nav with active state and Hire me CTA (`components/site-nav.tsx`).
- Resume content as typed data (`lib/content.ts`). Metrics shown once each:
  ~20% and ~25% under Self-employed, ~30% under CloudFort. Change there if needed.

## Decisions
- Motion only (no GSAP/Lenis). R3F + Drei lazy, homepage only, frameloop="demand".
- 3D: 2.5D depth parallax of the real photo. A `.glb` bust can replace it later.
- Contact: route handler + zod + Turnstile + honeypot + Upstash rate limit + Resend.

## Done (stage 2)
- Mobile menu (toggle, closes on route change); Hire me CTA hidden below sm (in menu flow next stage).
- Homepage `app/page.tsx` with hero copy from `profile` and two CTAs.
- `components/hero-portrait.tsx`: real photo cut out to `public/portrait.webp` (43 KB), cursor-following 3D tilt via CSS 3D transforms with lerp; rAF runs only while moving; returns to center on touch end; static under reduced motion.
- Decision change: dropped three/R3F. CSS 3D gives the same tilt and parallax on a flat photo at ~0 KB JS cost. Re-add R3F only if a .glb bust is supplied.
- Page transitions via `app/template.tsx`.

## Done (stage 3)
- Hire me added to mobile menu.
- `/know-me`: `components/story-pipeline.tsx` — scroll-drawn accent line (useScroll + spring), numbered nodes fill with accent as reached, milestones reveal once; reduced motion shows everything static. Closing "Where I’m heading" card links to /value.

## Done (stage 4)
- `components/reveal.tsx` (scroll reveal, reduced-motion safe).
- `/value`: problem-first cards from `capabilities`; outcome lines use only resume figures (map `proof` in the page).
- `/projects`: two feature panels (FlowCRM, FLIPPER) with GitHub/Live links, features, stack. No screenshots yet (none supplied); preview side is typographic.

## Done (stage 5)
- `/hire-me` + `components/contact-form.tsx` (client zod validation, loading/success/error, honeypot, Turnstile explicit render).
- `app/api/contact/route.ts`: rate limit -> zod -> honeypot/min-time -> Turnstile (fails closed in production) -> Resend. Logs only the error message, no PII.
- `lib/contact-schema.ts`, `lib/rate-limit.ts` (Upstash, in-memory fallback), `lib/send-contact.ts`. `.env.example`, `.gitignore`.
- Untested: nothing has been installed or built yet.

## Next step (exact)
1. SEO: `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`, Person JSON-LD in layout.
2. README (install, env vars, dev, build, deploy to Vercel, Resend/Turnstile/Upstash setup).
3. `npm install`, `npm run typecheck`, `npm run build`, fix errors; Playwright checks at mobile/tablet/desktop in all 3 themes; Lighthouse; then the single ZIP.

## Known gaps
- sitemap/robots/OG images, README, tests.
- Project screenshots not provided; panels will use typographic previews.
