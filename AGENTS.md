# Harmony Clinic Web

This repository is the public Harmony Clinic website. Internal clinic operations belong to the separate `musical-therapy-clinic` system.

## Context routing

Read only what the task needs:

- `README.md`: public user flows and the boundary with the clinic operations app.
- `docs/ARCHITECTURE.md`: app/package ownership and system structure.
- `docs/CONTENT-MODEL.md`: shared, branch-specific, and dynamic content ownership.
- `docs/DESIGN-SYSTEM.md`: canonical visual, typography, responsive, and mobile interaction rules.
- `docs/DEPLOYMENT.md`: Vercel projects, validation, domains, and release behavior.

## Ownership

- `apps/main` owns production public routes and composes branch routes without duplicating branch data.
- `apps/gangnam` and `apps/daejeon` own branch-specific static content under each app's `content/` directory.
- Shared brand concepts and program definitions belong in `packages/content`; shared presentational components belong in `packages/ui`.
- Public notices, events, popup metadata, and 1:1 inquiry records are dynamic board data managed through the clinic operations system.
- Do not duplicate branch-specific content into shared packages merely for convenience.
- The public site must not expose internal client records, clinical notes, billing data, or staff-only workflows owned by `musical-therapy-clinic`.

## UI rules

- Follow `docs/DESIGN-SYSTEM.md` before introducing local visual rules.
- Korean copy must not split in the middle of a word.
- Prefer one line when the available width reasonably supports it; when wrapping is necessary, wrap at word boundaries.
- Keep mobile touch scrolling native. Desktop section paging must not block mobile content access.
- Reuse the existing breakpoint system instead of inventing one-off page breakpoints.

## Validation and delivery

- For an app-local change, validate the touched workspace with its existing typecheck/build scripts.
- For shared-package or cross-app changes, run `npm run verify`.
- Documentation-only changes use focused document/link review rather than an unnecessary full build.
- Vercel Native Git Integration is the approved deployment path and is an explicit exception to the global provider-auto-deployment default.
- An authorized Git push may trigger the configured Vercel deployment. Do not run a manual Vercel deployment unless the user explicitly requests it.
- GitHub Actions, Dependabot workflows, and custom CI workflows are not part of this repository's delivery path.
