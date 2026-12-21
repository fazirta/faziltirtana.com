# faziltirtana.com

My personal site: where I've worked, a few things I've built, and how to reach me.

Live at [faziltirtana.vercel.app](https://faziltirtana.vercel.app).

## Stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- Tailwind CSS v4
- [Motion](https://motion.dev) and [Lenis](https://lenis.darkroom.engineering) for the animations and smooth scrolling
- [Biome](https://biomejs.dev) for linting and formatting
- [Vitest](https://vitest.dev) and [Playwright](https://playwright.dev) for the tests
- [Vercel Analytics](https://vercel.com/analytics) and [Speed Insights](https://vercel.com/docs/speed-insights)

## Running it locally

You need Node.js 26. If you use nvm, `nvm use` picks it up from `.nvmrc`.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Tests

`npm test` runs the unit tests. They cover the few bits of logic: the site URL, the security headers, the layout of the tech stack playground and the content itself.

The browser tests need Chromium once (`npx playwright install chromium`) and a production build, so run `npm run build` and then `npm run test:e2e`. They go through the page on a desktop and a phone viewport: the interactions, an axe accessibility scan in both themes, the page with reduced motion and without JavaScript, the meta tags and the security headers.

`npm run verify` runs everything CI runs.

## Deployment

Every push to `main` goes through CI first. When everything passes, GitHub Actions builds the site, deploys it to Vercel with the Vercel CLI and runs the browser tests again against the live site. Pull requests get their own preview deployment, and the link is posted on the PR.

The workflows need three repository secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`.

If a deploy breaks something, `vercel rollback` puts the previous one back. Vercel then stops pointing the domain at new deploys until one is promoted again with `vercel promote`.

## License

The code is MIT licensed, see [LICENSE](LICENSE). That doesn't cover the content: the writing and photos are mine, and the logos belong to their owners.
