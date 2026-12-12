# Prajashakti Party Samdarshi: Website (Next.js)

Trilingual (हिन्दी / English / मराठी) site.

## Run
```
npm install
npm run dev      # http://localhost:3000 (redirects to /en)
```
Production check: `npm run build && npm start`. Needs Node 20+.

Netlify automatically supplies its primary site URL at build time. To override it, set `SITE_URL` to the full public origin (for example, `https://example.com`) before building. Other production hosts require `SITE_URL`; local development defaults to `http://localhost:3000`. Rebuild after changing the URL or Netlify primary domain.

## Where things live
- `src/i18n/hi.ts`: master copy of every string. `en.ts` and `mr.ts` are the translations. Edit a string once and it changes everywhere.
- `src/lib/site.ts`: phone, email, UPI id, membership fee, donation amounts, WhatsApp chat number, social links.
- `src/lib/posts.ts`: "Our Views" articles (all 3 languages + photos). Add a post here and its page is generated. Put article photos in `public/blog/<slug>/`.
- `src/lib/meta.ts` + `public/brand/og.jpg`: social-sharing (Open Graph / Twitter) tags and the default share image.
- `src/components/`: Hero, AgendaScroller (20-point videos), Support (join / donate flow), StickyJoin, WhatsAppButton, etc.
- `src/app/api/[kind]/route.ts`: join / contact / newsletter submissions are saved to `.data/*.jsonl`. Replace with a database or Google Sheet before launch.
- `public/`: brand, agenda videos, gallery, people, idols, photos, blog.

## Pending
- Payments are UPI only (no automatic confirmation). Razorpay is not set up yet.
- Compress the large videos (`public/agenda/*.mp4`, `public/mascot/aditya.mp4`) for faster loading; keep the same file names.
