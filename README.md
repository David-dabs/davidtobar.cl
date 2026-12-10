# davidtobar.cl

Personal website of David Tobar — React + TypeScript + Vite + Tailwind on the front,
a small Express server (Helmet, Nodemailer) that serves the built site and handles the contact form.

## Local development

```bash
npm install
cp .env.example .env   # fill in SMTP_USER / SMTP_PASS to test the contact form
npm run dev            # Vite on :5173, API on :3001 (proxied)
```

Production build: `npm run build && npm start` (serves everything on `$PORT`).

Content (publications, talks, teaching…) lives in `src/data.ts`.
The 3D background is in `src/three/CosmicWeb.tsx`.

## Deploy

1. **GitHub** — push this repo (e.g. `github.com/<you>/davidtobar.cl`).
2. **Railway** — New Project → Deploy from GitHub repo. `railway.json` sets the build/start
   commands and the `/healthz` health check. Add variables:
   - `NODE_ENV=production`
   - `SMTP_USER` — the Gmail address that sends the mail
   - `SMTP_PASS` — a Gmail **App Password** (Google Account → Security → 2-Step Verification → App passwords)
   - `CONTACT_TO` — where messages arrive (defaults to `SMTP_USER`)
3. **Custom domain** — Railway service → Settings → Networking → Custom Domain: add
   `davidtobar.cl` and `www.davidtobar.cl`. Railway shows the DNS records to create.
4. **Porkbun DNS** — Domain → DNS: delete Porkbun's default parking records, then add what Railway
   shows (a `CNAME` for `www`, and for the apex an `ALIAS`/`CNAME` flattened record pointing to the
   `*.up.railway.app` target, plus the `_railway-verify` TXT record if requested).
5. **HTTPS** — once DNS resolves, Railway issues the Let's Encrypt certificate automatically.
   The server then redirects `http://` and `www.` to `https://davidtobar.cl`.
