# Avila website

The public website for Avila Tours & Travels (avila.co.in), built with Next.js and hosted on Vercel.

## Editing content

Most text people change often lives in `lib/site.ts`: phone and email, the hero photos, the holidays, services, reviews and client names. Group tours are in `lib/departures.ts`. The page layout is in `app/page.tsx` and the styling in `app/globals.css`.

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
- The enquiry form emails Avila once these are set in Vercel (Settings, Environment Variables): `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, and optionally `SMTP_PORT` (default 465), `ENQUIRY_FROM` (default `SMTP_USER`) and `ENQUIRY_TO` (default info@avila.co.in). Until then the form tells visitors it didn't go through and offers email and phone.
- WhatsApp buttons appear once `contact.whatsapp` is filled in `lib/site.ts`.
- Journey durations for non-Europe destinations are placeholders until the package sheet is confirmed.
