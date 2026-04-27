# NIE Guide

Independent guidance for IE University students navigating the NIE process in Madrid and Segovia.

## Run locally

```bash
npm install
cp .env.example .env.local
# Edit .env.local and paste your Anthropic API key
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create nie-guide --public --push --source=.
   # or: create repo on github.com, then git remote add + push
   ```

2. On https://vercel.com, click **New Project**, import the repo, and accept the defaults (Next.js auto-detected).

3. Before clicking **Deploy**, expand **Environment Variables** and add:
   - `ANTHROPIC_API_KEY` = your key from https://console.anthropic.com

4. Click **Deploy**. You will get a URL like `nie-guide.vercel.app` in about 90 seconds.

To redeploy, just push to the main branch.

## Stack

- Next.js 15 (App Router)
- React 18
- Tailwind v3 (the file uses utility classes plus injected runtime CSS for the editorial type system)
- Anthropic SDK on a server route at `/api/chat` so the API key stays out of the browser
- `localStorage` for profile, completed steps, chat history, and email subscription (per-device, no auth)

## Notes

- The chat uses `claude-sonnet-4-6`. Cheaper than Opus, plenty smart for the bounded NIE/TIE Q&A scope.
- All form URLs and office references are tuned for IE Madrid and IE Segovia. If you fork this for a different university, the strings to change live in `src/components/App.jsx` inside `generateGuide`.
- Email alerts subscription currently just stores the address in `localStorage`. To actually send alerts, wire `unsubscribe`/`subscribe` to a real list (Resend, Mailgun, or a Google Sheets webhook) in a new server route.
