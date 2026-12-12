# Ameer Hamza Ansari — Portfolio

Next.js 15 (App Router), TypeScript, Tailwind v4, Motion. Three themes, scroll-driven story page, validated contact form with server-side email.

## Install
Requires Node.js 20+.
```
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Environment variables
| Variable | Required | What it is |
|---|---|---|
| `RESEND_API_KEY` | yes | API key from resend.com |
| `CONTACT_FROM_EMAIL` | yes | Sender, e.g. `Portfolio <contact@yourdomain.com>` (verified domain). For testing: `onboarding@resend.dev` |
| `CONTACT_TO_EMAIL` | yes | Where messages are delivered |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | yes in production | Cloudflare Turnstile widget keys. The API rejects submissions in production without them |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | recommended | Shared rate limiting (5 messages/hour/IP). Falls back to per-instance memory |
| `NEXT_PUBLIC_SITE_URL` | yes | Public URL, no trailing slash. Used by sitemap, robots, canonical and social metadata |

## Scripts
`npm run dev` · `npm run build` · `npm start` · `npm run typecheck` · `npm run lint`

## Deploy (Vercel)
1. Push to GitHub and import the repo in Vercel.
2. Add the environment variables above in Project Settings → Environment Variables.
3. Deploy. Add your domain to the Turnstile widget and verify it in Resend.

## Editing content
All resume content lives in `lib/content.ts`.

## Fonts and licences
`app/fonts/` holds Montelisa, Megi Sans and Bellaboo (converted to WOFF2). The copies supplied are a **personal-use** release (Montelisa, Bellaboo) and a **limited-character demo** (Megi Sans). Before publishing this site commercially (for client work or paid services), buy the commercial licences from Din Studio (Montelisa), StudioTypo (Megi Sans) and the Bellaboo author, then replace the files in `app/fonts/` with the licensed versions. Megi Sans's demo has a blank full stop, so that one glyph is removed and falls back to Montelisa.
