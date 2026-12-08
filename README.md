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
2. *(Optional)* Set `CONTACT_WEBHOOK_URL` in Vercel Environment Variables if you want contact form submissions forwarded to Slack/Discord/webhook.
3. Push to GitHub and import the repository in [Vercel](https://vercel.com/new) (zero-config Next.js deployment).
