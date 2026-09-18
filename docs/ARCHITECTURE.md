# Architecture

## Product shape

Harmony is a network brand with independently operated branch sites.

- Main: common brand philosophy, brand-level program explanations, center discovery.
- Gangnam: own therapists, events, program availability, hours, gallery, contact information.
- Daejeon Yuseong: same structural language as Gangnam but fully independent local content.

A future branch should be added as another app, not as another content record rendered by the main app.

## Monorepo boundary

```text
apps/main       network brand site
apps/gangnam    Gangnam branch site
apps/daejeon    Daejeon Yuseong branch site
packages/ui     shared visual system and reusable components
packages/content brand-level shared program definitions and center directory
```

`packages/ui` must remain branch-agnostic. Branch data is injected through `BranchSiteConfig`.

## Content ownership

| Content | Owner |
| --- | --- |
| Brand philosophy | main / shared content |
| Definition of language therapy | shared content |
| Whether Gangnam offers language therapy | Gangnam |
| Gangnam therapist roster | Gangnam |
| Daejeon event | Daejeon |
| Center directory card | shared center directory |
| Privacy / terms UI | shared UI |

This separation is intentional so branch teams can evolve independently while the brand stays visually coherent.
