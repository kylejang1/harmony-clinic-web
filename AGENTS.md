# Harmony Clinic Web

This repository is the public Harmony Clinic website. Internal clinic operations belong to the separate `musical-therapy-clinic` system.

## Context routing

Read only what the task needs:

- `README.md`: public user flows and the boundary with the clinic operations app.
- `docs/ARCHITECTURE.md`: app/package ownership and system structure.
- `docs/CONTENT-MODEL.md`: shared vs branch-specific content ownership.
- `docs/DEPLOYMENT.md`: Vercel projects, domains, and release behavior.

## Ownership

- `apps/main` owns the network/brand site. It must not own branch-specific therapists, events, opening hours, or local notices.
- `apps/gangnam` and `apps/daejeon` own branch-specific content under each app's `content/` directory.
- Shared brand concepts and program definitions belong in `packages/content`; shared presentational components belong in `packages/ui`.
- Do not duplicate branch-specific content into shared packages merely for convenience.
- The public site must not expose internal client records, clinical notes, billing data, or staff-only workflows owned by `musical-therapy-clinic`.

## Validation and delivery

- For an app-local change, validate the touched workspace with its existing typecheck/build scripts.
- For shared-package or cross-app changes, run `npm run verify`.
- Documentation-only changes use focused document/link review rather than an unnecessary full build.
- Vercel Native Git Integration is the approved deployment path and is an explicit exception to the global provider-auto-deployment default.
- An authorized Git push may trigger the configured Vercel deployment. Do not run a manual Vercel deployment unless the user explicitly requests it.
- GitHub Actions, Dependabot workflows, and custom CI workflows are not part of this repository's delivery path.
