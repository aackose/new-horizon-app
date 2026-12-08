# Contributing

## Workflow

1. Branch from `main`: `feat/…`, `fix/…`, `chore/…` or `docs/…`.
2. Commit with [Conventional Commits](https://www.conventionalcommits.org/): `feat(map): add floor filter`.
3. Run `npm run check` before pushing.
4. Open a pull request, fill in the template and wait for CI and the Vercel preview.
5. Squash-merge after review. `main` deploys to production.

## Conventions

- Server components by default. Add `"use client"` only where a component needs state or browser APIs.
- Domain logic goes in `src/lib/` with a test beside it. Components stay thin.
- Content and numbers go in `src/data/`, not in components.
- Every public page uses `pageMeta()` and is added to `src/app/sitemap.ts`.
- Interactive elements are real `<button>`s and `<a>`s with accessible names. Respect `prefers-reduced-motion`.
- No secrets in the repo. New environment variables are documented in `.env.example`.
