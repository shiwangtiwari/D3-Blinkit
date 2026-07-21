# Blinkit Smart Basket — D3 MVP

NextLeap PM Fellowship · Graduation Project · Shiwang Tiwari

## Local setup

```bash
npm install
cp .env.example .env.local
# paste your Anthropic API key into .env.local
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel

1. Push this repo to GitHub
2. Import repo in Vercel dashboard
3. Add environment variable: `ANTHROPIC_API_KEY` = your key
4. Deploy — Vercel gives you a public URL, no key exposure to reviewers

## Architecture

```
pages/
  index.js          ← entry point (add pre-flow screens here)
  checkout.js       ← Smart Basket checkout screen
  api/
    recommend.js    ← Claude API call (server-side, key never in browser)

lib/
  baskets.js        ← basket presets + default recs (shared by page + API)

styles/
  globals.css       ← all UI styles
```

## Adding pre-flow screens

Each new screen is a file in `pages/`. Example flow:

```
pages/
  index.js          ← Blinkit home / splash
  browse.js         ← Category browse
  product.js        ← Product detail
  cart.js           ← Cart review
  checkout.js       ← Smart Basket (current)
```

Link between screens with Next.js `<Link href="/browse">` or `router.push("/browse")`.
Pass basket state between screens via `localStorage` or a React context in `_app.js`.

## How the recommendation logic works

`pages/api/recommend.js` detects the basket's existing categories, maps them to
cross-category targets (e.g. snacks → personal care, pet supplies), and instructs
Claude to suggest products only from those new categories. The system prompt
explicitly forbids same-category adjacency — it must be genuine discovery.
