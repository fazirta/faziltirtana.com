# faziltirtana.com

My personal site: where I've worked, a few things I've built, and how to reach me.

Live at [faziltirtana.vercel.app](https://faziltirtana.vercel.app).

## Stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- Tailwind CSS v4
- [Motion](https://motion.dev) and [Lenis](https://lenis.darkroom.engineering) for the animations and smooth scrolling
- [Biome](https://biomejs.dev) for linting and formatting
- [Vercel Analytics](https://vercel.com/analytics)

## Running it locally

You need Node.js 26. If you use nvm, `nvm use` picks it up from `.nvmrc`.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

`npm run verify` runs the linter, the type check and a production build, the same checks CI runs.

## Deployment

Every push to `main` goes through CI first. When it passes, GitHub Actions builds the site and deploys it to Vercel with the Vercel CLI. Pull requests get their own preview deployment, and the link is posted on the PR.

The workflows need three repository secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`.
