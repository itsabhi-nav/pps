# PrajaShakti Party Samdarshi — Website (Next.js)

Trilingual (हिन्दी / English / मराठी) site. Run: `npm install && npm run dev` → http://localhost:3000 (redirects to /en).

## Site URL

Netlify builds automatically use the site's primary URL, including its custom domain once configured. To override it, set `SITE_URL` to the full public origin (for example, `https://example.com`) in your hosting provider's environment settings before building. Other hosting providers must set `SITE_URL`. You can also set it in `.env.local` for local configuration; see `.env.example`. Do not include a path or query string. The URL is used for social sharing, canonical links, the sitemap, robots.txt and the About page. Local development defaults to `http://localhost:3000`. Rebuild after changing the URL or Netlify's primary domain because pages and metadata are generated at build time.

## Where things live
- `src/i18n/hi.ts` — **master copy** (every string). `en.ts` is the English translation, `mr.ts` a Marathi draft (missing keys fall back to English). Edit a string once → it changes everywhere.
- `src/lib/site.ts` — phone, email, fees, UPI, social links, Aditya video/Instagram URL.
- `src/components/` — Hero (SVG torch + embers), AgendaScroller (pinned horizontal scroll), JoinForm, Contribute, etc.
- `src/app/api/[kind]/route.ts` — join / contact / newsletter submissions → `.data/*.jsonl` (replace with a DB/CMS).
- `public/brand`, `public/mascot`, `public/people`, `public/gallery` — assets.

## Open items (need client input)
See the hand-off notes in the chat; marked `REF`/draft in code comments.
