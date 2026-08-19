# Inequality Explained

A nonpartisan, source-everything site explaining income inequality research
to citizens, researchers, and educators. Next.js (App Router, TS strict),
Tailwind, MDX content, Observable Plot charts over static data snapshots,
Pagefind search. No accounts, no database, no live third-party calls.

Read `CLAUDE.md` (rules) and `BUILD_PLAN.md` (task backlog) first.

```bash
npm run dev        # local
npm run build      # production build (+ pagefind postbuild)
npm run lint && npm run typecheck && npm test && npm run test:e2e
npm run sync:data  # refresh WID + SWIID snapshots (monthly Action opens a PR)
npm run data:check # fails if any snapshot > 120 days old
```

Content: `content/research-works.json` (22 verified works — do not edit facts
without re-verifying; see /about/how-we-verify-citations), `content/explainers/*.mdx`,
`content/perspectives/*.mdx`, `content/resources/reading-lists.json`.
