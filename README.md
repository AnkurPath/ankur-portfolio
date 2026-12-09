# Ankur Kumar Pathak — Portfolio

Next.js (App Router + TypeScript + Tailwind CSS) developer portfolio featuring an interactive `git log --graph` career explorer, cursor-reactive dot-field canvas, animated WeStack GitOps pipeline visualizer, and scanline card transitions.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before Pushing / Deploying to Vercel

1. Update your personal links in [`src/data/profile.ts`](src/data/profile.ts) (`LINKS.github`, `LINKS.linkedin`, `LINKS.leetcode`, and project `repoUrl` values).
2. Configure email delivery in Vercel Environment Variables (`Project Settings → Environment Variables`):
   - **`RESEND_API_KEY`**: API key from [Resend](https://resend.com/api-keys) to email submissions directly to `pathakankur384@gmail.com` (with `reply_to` set to the sender).
   - *(Optional)* `CONTACT_TO_EMAIL` (defaults to `pathakankur384@gmail.com`), `CONTACT_FROM_EMAIL` (defaults to `Ankur Portfolio <onboarding@resend.dev>`), or `CONTACT_WEBHOOK_URL`.
3. Push to GitHub and deploy on [Vercel](https://vercel.com/new) (zero-config Next.js deployment).
