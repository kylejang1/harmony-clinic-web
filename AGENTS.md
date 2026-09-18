# Harmony Clinic Web

- Work in the current checkout. Do not create or switch branches/worktrees unless explicitly requested.
- `apps/main` owns the network/brand site. It must not own branch-specific therapists, events, opening hours, or local notices.
- `apps/gangnam` and `apps/daejeon` own branch-specific content under each app's `content/` directory.
- Shared brand concepts and program definitions belong in `packages/content`; shared presentational components belong in `packages/ui`.
- Do not duplicate branch-specific content into shared packages merely for convenience.
- Do not use GitHub Actions, Dependabot workflows, or custom CI workflows. Vercel Native Git Integration is the deployment path.
- Validate the touched app locally before push. Commit and push the scoped session changes once, at the end of the session.
- Production deployment is triggered by the authorized Git push. Do not manually deploy to Vercel unless explicitly requested.
