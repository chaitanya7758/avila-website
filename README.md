# Avila website

The public website for Avila Tours & Travels (avila.co.in), built with Next.js and hosted on Vercel.

## Editing content

Most text people change often lives in `lib/site.ts`: phone and email, the departure-board destinations, the journeys ("boarding passes") and client names. The page layout is in `app/page.tsx` and the styling in `app/globals.css`.

## Running it locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build, same as Vercel runs
```

## Deploys

Vercel builds every push. Pushes to `main` update the main preview (and later the live site); every other branch and pull request gets its own preview link.

## Before go-live

- The site tells search engines not to index it. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` in Vercel's production environment when avila.co.in moves here.
- The enquiry form only checks the fields; it doesn't send anything yet. Wire it to email/WhatsApp before go-live.
- Journey durations for non-Europe destinations are placeholders until the package sheet is confirmed.
