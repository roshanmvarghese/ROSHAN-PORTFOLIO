# Roshan M Varghese — Luxury Portfolio

An Apple-inspired, cross-platform luxury developer portfolio built with **Next.js (App Router)**, **Tailwind CSS**, and **Framer Motion**, featuring a private, server-authenticated visitor analytics vault.

## Sections Included
- **Hero & Verified Impact Telemetry** — Smooth Apple keynote reveals and animated impact metrics (`+20%` uptime, `+25%` SQL performance, `-10%` operational cost).
- **About Me** — Professional experience at LQMS Software Solutions, MCA & Computer Science education, and leadership roles (FOSS Club, Samyuktha 7.0, IEDC Summit).
- **Skills & Expertise** — Interactive filterable Bento grid covering C#, VB.NET, ASP.NET Core, Node.js, PostgreSQL, MS SQL Server, Docker, REST APIs, and Microsoft Azure.
- **Projects** — Showcasing **SVONCO**, **Clarity — Anti-Drug Initiative**, and **Kulathumkal Industries (Client Website)** with both **Live Website** and **GitHub** (`https://github.com/roshanmvarghese`) links, plus proprietary company systems (Enterprise LIMS/QMS/CRM/SI & Containerized Backend) with no public repo links.
- **Services** — Enterprise Systems, Bespoke Web & Client Websites, System Integration & REST APIs, and Database Tuning & Cloud Backends.
- **Contact Us** — Direct copyable contact channels plus a working inquiry form delivered directly to your private Owner Vault inbox.

## Hidden Owner-Only Visitor Analytics (`/vault`)
Visitors are tracked silently via `POST /api/analytics/track` with **zero public UI footprint**.

### How to Access (Owner Only)
1. Navigate directly to `/vault`, **or**
2. Press `Ctrl + Shift + V` (or `Alt + Shift + R`) anywhere on the site, **or**
3. Tap/click the `© 2026` year in the footer **5 times** quickly.

### Security & Environment Variables
Copy `.env.example` to `.env.local` (and set in Vercel Project Settings -> Environment Variables):

```env
OWNER_PASSCODE=your-private-passcode
OWNER_SESSION_SECRET=a-long-random-secret-string
```

Default local dev passcode (when `OWNER_PASSCODE` is unset): `roshan2026` — **change this before deploying**.

### Persistent Cloud Analytics (Vercel KV / Upstash Redis)
Locally, analytics persist automatically to `data/portfolio-analytics.json`. When deploying to Vercel serverless, connect an **Upstash Redis** or **Vercel KV** database and set `KV_REST_API_URL` & `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN`) so visit counts persist globally across all deployments and edge regions.

## Local Development
```bash
npm install
npm run dev
```
