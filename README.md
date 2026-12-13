# Ghar Saathi — your home's memory (concept MVP)

A concept prototype for the NextLeap Urban Company case. Not affiliated with Urban Company. It never books, messages UC or professionals, touches accounts, or scrapes anything. It works only from what the user types, plus public knowledge.

**What it does**
- **Home record → 90-day plan:** Due / Watch / Not due, adjusted for city (hard water, humidity, heat), household and season. It honestly says "not due".
- **What's wrong?** Text or photo → likely issue, urgency, DIY first, and which UC category to open.
- **A pro just came:** captures what the pro did and saw → updates the record and adds the pro to **My Pros**.
- **Ask:** an AI agent (Gemini) that picks a tool: `diagnose`, `after_job`, `plan`, `save_pro`, `smalltalk`. It falls back to offline rules if there is no key.
- **Test log:** every call, the tool chosen and 👍/👎 "right tool?" → CSV export for the tool-choice accuracy metric.

Data stays in the browser (localStorage).

## Run locally
```bash
npm install
cp .env.example .env.local   # add GEMINI_API_KEY (free key: aistudio.google.com) — optional
npm run dev                  # open http://localhost:3000
```
If Windows App Control blocks `node`/`npm` on your laptop, skip local and deploy straight to Vercel (below).

## Deploy to Vercel
1. Push this folder to a new GitHub repo.
2. vercel.com → Add New → Project → import the repo (framework auto-detected: Next.js).
3. Settings → Environment Variables: `GEMINI_API_KEY` = your key (optional `GEMINI_MODELS`).
4. Deploy. Without a key it still works using the rule engine.
