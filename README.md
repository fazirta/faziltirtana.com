# faziltirtana.com

Personal portfolio website for Muhammad Fazil Tirtana, built with Next.js 16, React 19, TypeScript 7, Tailwind CSS v4, Motion, and Lenis.

## Stack

- **Runtime:** Node.js 26 LTS
- **Framework:** Next.js 16.5 (App Router, Turbopack, React Compiler, Typed Routes)
- **Language:** TypeScript 7 (`strict`, `verbatimModuleSyntax`)
- **UI & Motion:** React 19.3, Tailwind CSS 4.3, Motion 15, Lenis
- **Quality:** Biome 2.6 (linting, formatting, import sorting)
- **CI/CD:** GitHub Actions + Vercel CLI

## Scripts

```bash
npm run dev        # Start development server
npm run lint       # Run Biome lint & format checks
npm run typecheck  # Generate route types and run tsc --noEmit
npm run build      # Create production build
npm run verify     # Run lint, typecheck, and build
```

## Deployment

- `CI` workflow validates formatting, linting, typechecking, and production build on pushes and PRs to `main`.
- `Deploy Preview` creates a Vercel preview deployment on pull requests and comments the preview URL.
- `Deploy Production` deploys to Vercel after `CI` succeeds on `main` (or via manual `workflow_dispatch`).

Required repository secrets: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.
