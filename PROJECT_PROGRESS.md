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


# REDESIGN (round 2) — source: user's Claude Code prompt + references (Mindly hero, Skale pinned-card path)

## Done
- Contact bug fixed (see below). Themes replaced by the 3 exact palettes (Oxblood, Parchment, Midnight) with click-origin circular reveal (View Transitions API + clip-path, no library, reduced-motion = instant). Tokens derive from bg/accent/text via color-mix; `--accent-fg` is the readable accent.

## Contact "spam check failed" — diagnosis
Cause: production fails closed when TURNSTILE_SECRET_KEY is unset, and the widget never renders when NEXT_PUBLIC_TURNSTILE_SITE_KEY was missing at BUILD time (Next inlines NEXT_PUBLIC_* at build), so no token is sent. Tokens are also single-use; they are now reset after each attempt. Server now returns distinct messages and logs the Cloudflare error code.

## Done (round 2, stage 2)
- Single-page homepage: sections #home #know #value #projects #hire in app/page.tsx; old /know-me /value /projects /hire-me redirect to anchors. "See my projects" removed.
- components/hero.tsx: portrait centred, 8 authentic brand tiles, parallax listeners attached to the hero element only. Old 3D/portrait component deleted.
- lib/brand-icons.ts (simple-icons CC0 + Devicon MIT for LinkedIn/AWS; contains gmail, github, linkedin ready for Hire Me).
- Nav: anchor links, scroll-spy, CSS-only cycling brand logo. Glass buttons (.btn-glass, .btn-glass-primary). Sitemap lists "/" only.

## Done (round 2, stage 3)
- Fonts integrated via next/font/local (WOFF2 in app/fonts): Montelisa=display, Megi Sans=body, Bellaboo=script ("hello, I am"). `font-synthesis: none` (single-weight fonts). Megi demo's period glyph was a blank box: removed from the file, falls back to Montelisa. Licence note in README (personal-use/demo files).

## Done (round 2, stage 4)
- Know me 3D journey: components/journey/scene.tsx (R3F, procedural character, zig-zag path, 5 checkpoints with props, outfit per stage, theme-aware via CSS vars + MutationObserver, frameloop="demand") and journey.tsx (sticky scroll section, useScroll progress, Skale-style pinned card, lazy dynamic import, fallback to StoryPipeline when reduced-motion/no WebGL, sr-only full list). Deps added: three 0.170.0, @react-three/fiber 9.0.4.
- Verified in headless Chromium (software GL): all 5 stages/cards, 2 themes, desktop+mobile, no errors, no overflow. Real-GPU performance and touch not tested.

## Done (round 2, stage 5)
- Journey on screens under 1024px: card stacked ABOVE the scene (never over the character); wider camera lens on tall screens; compact card text. lg+: card floats beside the character.
- components/tilted-card.tsx: React Bits TiltedCard mechanics (spring tilt + zoom) wrapping content; used for every Value card and Project panel (projects use gentler tilt/zoom). Plain card under reduced motion. Verified tilt applies on pointer move.

## Done (round 2, stage 6)
- Typography replaced (user found it cluttered): Instrument Serif (display, italic accents) + Figtree (body), both OFL, in app/fonts. Montelisa/Megi Sans/Bellaboo removed from the project (also removes the licence issue). Hero simplified to name + two-line headline.
- Path bug: instanced dashes were frustum-culled (bounds at origin) -> set frustumCulled={false}.
- Small screens: compact path (x +-1.5), closer camera (fov 44, y 4.6, z+6.2) so character/path are ~2x larger; props moved in. Card text bumped (no text-xs).

## Done (round 2, stage 7)
- Hire Me floating Gmail/LinkedIn/GitHub icons (components/floating-socials.tsx): real brand marks, Gmail compose URL, target=_blank rel=noopener noreferrer, aria-labels, float + hover animation.
- SEO/AEO/GEO: lib/site.ts (SITE_URL default https://alhamzaaaaa-portfolio.onrender.com), canonical/OG/Twitter/robots meta in layout, JSON-LD graph (WebSite, ProfilePage, Person, FAQPage) in lib/seo.ts rendered in app/page.tsx, visible FAQ (components/faq.tsx, data lib/faq.ts shared with schema), robots.ts (explicit search + AI crawlers allowed, /api/ blocked), sitemap.ts, public/llms.txt, app/icon.svg, Know intro de-duplicated from hero copy.
- Perf regression fixed: 3D scene loaded on page open (IO rootMargin 800px). Now 150px; verified canvas count 0 before scroll, 1 near section. Lighthouse 87-95 perf (sandbox noise), 100/100/100 a11y/BP/SEO.

## Done (round 2, stage 8)
- FAQ restyled as a chat conversation (components/faq.tsx): chat header with portrait, question bubbles right (glass accent), answers left with avatar, hover lift/zoom, scroll reveal, "Ask me something else..." bar linking to #hire. Text stays crawlable and matches FAQPage JSON-LD. Nav name no longer wraps under 400px.

## Done (round 2, stage 9)
- Dark themes replaced: "navy" (#192853 bg, #FFE14F primary, #ECF4F7 text) and "crimson" (#930400 bg, #95BAEB primary, #FFF7E6 text; on-accent #2B0100, --muted-pct 80%, danger #FFD0A8 for contrast). Parchment unchanged. Default theme navy; old saved ids fall back to navy. OG image recoloured. Contrast checked (all >= 4.5:1).
- next.config.ts: eslint.ignoreDuringBuilds (stray eslint.config.mjs broke a Render build). Render failure cause: journey.tsx must live in components/journey/ next to scene.tsx.

## Done (round 2, stage 10) — themes FINAL
- Three themes, Parchment is DEFAULT (line kept byte-for-byte): parchment, "sun" (bg #FFE14F, primary #192853), "sky" (bg #95BAEB, primary #930400). User's literal Text colours (#ECF4F7, #FFF7E6) are unreadable on those backgrounds (1.2:1, 1.9:1) so they are --on-accent (text on primary buttons); body text is #192853 / #610300. Offer to use literal text if user insists. Old navy/crimson/oxblood/midnight ids removed; unknown saved ids fall back to parchment.

## Done (round 2, stage 11)
- FAQ chat plays as you scroll (components/chat-thread.tsx): each exchange starts when scrolled into view: question pops in, typing dots ~1.1s, then answer + avatar. Text always in the DOM (visually hidden only), noscript fallback shows everything, reduced motion shows all at once. CSS: .chat-msg / .typing-dot in globals.css.

## Done (round 2, stage 12)
- Resume button beside "Get in touch" (components/resume-button.tsx): real anchor to /Ameer_Hamza_Ansari_Resume.pdf (public/), JS enhances it: idle bobbing arrow, downloading (dropping arrow + progress ring, >=1.4s), done (drawn check + two party poppers + 30-piece confetti, then resets after 4.2s), error falls back to opening the PDF. Reduced motion: no confetti. Verified real PDF download.
- TiltedCard hydration fix (same markup for reduced-motion users). llms.txt lists the resume.

## Done (round 2, stage 13)
- Resume "Downloaded" redesigned: two shockwave rings, glass glint sweep, solid check badge with overshoot, wavy per-letter label, three firework bursts (36 spokes + 24 sparks). Reduced motion: none of it.
- Journey on small screens: the canvas now has a fixed height (clamp(250px,54svh,620px)) so scene and character never resize when the card changes; checkpoint "pop" scale replaced by a tiny hop; card smaller (22rem max, smaller type).
- Two editorial skeuomorphic themes: "paper" (Letterpress Paper: #ECE3CF/#9B2D20/#2B2118) and "leather" (Leatherbound: #2A1A12/#C8A24A/#F0E3CB) with grain, stitched/ruled edges, raised buttons, debossed inputs, engraved headings (skeuomorphic block at end of globals.css). Theme switcher is now a dropdown (5 themes) keeping the click-origin circular reveal. Parchment line untouched.

## Done (round 2, stage 14)
- Themes now: parchment (user line untouched), ivory (Ivory and Racing Green), midnight (Midnight and Champagne), graphite (Graphite and Copper), leather (Leatherbound, skeuomorphic). Removed sun/sky/paper. Old saved ids fall back to parchment.
- Journey rebuilt: components/journey/{shared,character,world,scene,journey}.tsx. Rounded character (face, hair, beard, shoes) with per-stage outfits and props, distance-based walk cycle, wave/hop at each checkpoint, tap to wave, pointer camera sway, constant on-screen scale (fov from canvas height). World: stone path, instanced trees, hills, clouds, fireflies, sun, flags, richer checkpoint props that pulse when active. frameloop runs only while on screen.
- Cards: all stacked in one grid cell so the zone is as tall as the tallest card (no clipping, no jumps, scene never resizes); centred on small screens, alternate sides on lg; compact on phones (tags/progress bar lg+ only); tilt + spring transitions; clickable stage dots (scroll to stage).
- lib/content.ts: Milestone.tags (resume facts only).

## Done (round 2, stage 15) — city journey
- Journey is now a walk along a city street (components/journey/*): straight pavement path (STOP_Z 0,-9,-18,-27,-36), one landmark per stage with canvas-drawn signs that use only resume facts (Integral University BCA, Self-employed, Nasheedio, CloudFort Technologies, Integral University MCA), tower blocks with window-grid textures that glow toward evening, road with lane dashes/crosswalks, streetlamps, traffic lights cycling, cars (left-hand traffic, as in India), pedestrians, trees, clouds, sky gradient + 2 parallax skyline layers, sun that lowers; time of day morning->evening tied to scroll (env.dusk).
- Camera: follows behind while walking, swings across the street to frame the building while he waits at each stop. Constant pixel scale via fov from canvas height.
- Character redesigned to spec: fair skin, trimmed beard, textured side-swept hair, open-collar shirt + navy blazer + chinos + white sneakers; same look for the whole journey; no turban or traditional attire.
- Desktop card always sits on the street side so the building stays visible.
- Verified only in software GL (1-4 fps in sandbox): layouts/camera framing checked at 1440x900; NOT verified on real GPUs or phones. Check performance on a real mid-range phone; if heavy lower counts in world.tsx (cars/peds/backdrop) or dpr in scene.tsx.

## Done (round 2, stage 16) — hero redesign
- components/hero.tsx rebuilt (server component, CSS rise-in): rounded surface container with soft grain; left: "Building Digital / Experiences That Scale." (line 2 italic + muted), description, Resume (solid, ResumeButton variant="solid", keeps download + celebration) and Let's Connect (outlined), 3 stats; right: public/portrait-bw.webp (1024px B&W cut-out from the supplied photo), floating dark glass "Open to Opportunities" card linking to #hire. components/tech-strip.tsx: React, Next.js, Node.js, MongoDB, PostgreSQL, AWS, n8n (brand marks, grayscale until hover), AI / LLMs (neutral glyph); scrolls horizontally on small screens.
- The old floating-logo/cursor-parallax hero was replaced by this design. h1 keeps name + role in sr-only text for SEO. Navbar and footer untouched. No reference image was attached to the request; built from the written spec.

## Remaining (in order)
2. (done) homepage/hero/nav.
8. QA, lint/typecheck/build, single final ZIP.
