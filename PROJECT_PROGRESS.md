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

## Done (stage 6)
- SEO: sitemap.ts, robots.ts, opengraph-image.tsx, Person JSON-LD in layout. README written.
- Fonts now bundled locally (`app/fonts/*.woff2` via next/font/local) so builds need no network.
- Upgraded Next to 15.5.29 (15.1.6 had a security advisory); Tailwind pinned to 4.3.5 (4.0.0 broke the PostCSS plugin).
- Verified in a scratch copy: `tsc --noEmit` clean, `next build` succeeds (12 pages), all 5 routes + sitemap + robots return 200, unknown route 404, contact API rejects bad input and fails closed without Turnstile keys.
- Honeypot fix: filled honeypot is now silently dropped by the route (was a validation error).
- Removed lint script/eslint deps (no ESLint config was ever added).

## Next step (exact)
1. Browser QA with Playwright at 360/768/1440 px in all 3 themes: overflow, nav, contrast, console errors, hero tilt, timeline.
2. Real email send test needs the owner's Resend/Turnstile keys (cannot be verified here).
3. Lighthouse pass; fix findings. Then package ONE ZIP excluding node_modules/.next (a broken node_modules folder is stuck in outputs/portfolio; exclude it).

## Known gaps
- sitemap/robots/OG images, README, tests.
- Project screenshots not provided; panels will use typographic previews.
