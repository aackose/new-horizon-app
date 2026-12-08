---
name: ship-change
description: The branch, commit, pull request and deployment workflow for this repo. Use whenever making a change that will be committed or deployed.
---

# Ship a change

1. **Branch from `main`**: `feat/…`, `fix/…`, `chore/…` or `docs/…`. Never commit to `main` directly.
2. **Commit in small, working steps** using Conventional Commits
   (`feat(map): …`, `fix(visit): …`). The subject says what changed; the body says why.
3. **Run `npm run check`** (lint, typecheck, tests) before pushing.
4. **Open a pull request** and fill in the template. CI must pass.
5. **Check the Vercel preview** for the pull request: the changed pages on a phone-width and a
   desktop-width window, plus `/map` if anything near the 3D scene, data or CSP changed.
6. **Squash-merge** once it is approved. `main` deploys to production automatically.

Never commit secrets or `.env` files. New environment variables go in `.env.example` with a
comment and are set in Vercel. Changes to `next.config.ts` security headers need a note in the
pull request explaining what was loosened and why.
