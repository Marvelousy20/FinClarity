# FinClarity AI

An AI financial analyst for business owners. Upload the records you already have and get a plain-language briefing on where money goes, which costs look heavy, and how profit could improve. This repository is a Next.js frontend with a browser demo. It does not move money, and it does not call a bank, a model, or a document service.

## Edit the product

- Brand, navigation, and section switches: `lib/config/site.ts`
- Colors, type, radius, and motion: `app/globals.css`
- Marketing copy, plans, and FAQ: `lib/data/marketing.ts`
- Bloom Fashion sample figures: `lib/data/demo-finance.ts`

## Run

```bash
npm install
npm run dev
```

Sign in with the Bloom Fashion sample, or create a browser-only account. Passwords are not stored. Payment, document extraction, and live AI are not connected. See `lib/services/boundaries.ts`.
