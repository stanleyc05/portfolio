# Gemini Speaking Evaluation Proxy (Cloudflare Worker)

This folder contains a lightweight, self-contained Cloudflare Worker that connects the portfolio's **1-minute AI Speaking Evaluation Test** to the **Gemini Interactions API** while keeping your `GEMINI_API_KEY` private on the server.

## 1. Claim Your Google AI Pro Credits & Create an API Key
1. Go to [Google AI Studio](https://aistudio.google.com/) using the Google account with **Google AI Pro**.
2. Click **Claim monthly credits** in the left sidebar and finish the guided setup (promotional credits are used before any prepaid balance).
3. Create a **Gemini API key** in AI Studio. Keep this secret — never put it in `NEXT_PUBLIC_*` environment variables or commit it to Git.

## 2. Run Locally (Instant Dev Testing)
Store your key in `gemini-proxy/.dev.vars` (gitignored — never committed):

```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-4-hydrogen
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001,http://127.0.0.1:3001,https://stanleyc05.github.io
```

Then start the zero-dependency local proxy runner from the project root:

```bash
npm run dev:proxy
```

It runs `worker.mjs` locally at `http://127.0.0.1:8787`. Point `.env.local` at it with `NEXT_PUBLIC_SPEAKING_EVAL_ENDPOINT=http://localhost:8787` (without putting the API key in `.env.local`).

## 3. Deploy the Cloudflare Worker (Production)
From this folder (`gemini-proxy/`):

```bash
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy
```

Wrangler will print your live endpoint URL, for example:
`https://stanley-speaking-eval.<your-subdomain>.workers.dev`

*(Optional)* Edit `ALLOWED_ORIGINS` in `wrangler.toml` if you add a custom domain later.

## 4. Connect It to the Portfolio
### Local testing
Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SPEAKING_EVAL_ENDPOINT=https://stanley-speaking-eval.<your-subdomain>.workers.dev
```

Restart `npm run dev` to test live AI evaluations. Leaving this unset keeps the speaking check in clearly labeled **Demo Preview Mode**.

### GitHub Pages production
1. In your GitHub repository, open **Settings → Secrets and variables → Actions → Variables**.
2. Add a variable named `NEXT_PUBLIC_SPEAKING_EVAL_ENDPOINT` set to your Worker URL.
3. Push to `main` — `.github/workflows/deploy.yml` already passes this variable into the static build.

## 5. Recommended Quota Protection
In your Cloudflare dashboard under **Security → WAF → Rate limiting rules**, add a simple rule on your Worker route (for example, max **5–10 requests per 10 minutes per IP**) so visitors cannot accidentally drain your monthly Gemini credits.
