# PrajaShakti Party Samdarshi — Website (Next.js)

Trilingual (हिन्दी / English / मराठी) site. Run: `npm install && npm run dev` → http://localhost:3000 (redirects to /hi).

## Where things live
- `src/i18n/hi.ts` — **master copy** (every string). `en.ts` is the English translation, `mr.ts` a Marathi draft (missing keys fall back to English). Edit a string once → it changes everywhere.
- `src/lib/site.ts` — phone, email, fees, UPI, social links, Aditya video/Instagram URL.
- `src/components/` — Hero (SVG torch + embers), AgendaScroller (pinned horizontal scroll), JoinForm, Contribute, etc.
- `src/app/api/[kind]/route.ts` — join / contact / newsletter submissions → `.data/*.jsonl` (replace with a DB/CMS).
- `public/brand`, `public/mascot`, `public/people`, `public/gallery` — assets.

## Open items (need client input)
See the hand-off notes in the chat; marked `REF`/draft in code comments.
