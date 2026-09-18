# Content Model

## Brand programs

`packages/content/src/index.ts` contains common program definitions: what a therapy or assessment is and its brand-level description.

## Branch content

Each branch owns a `content/site.ts` file conforming to `BranchSiteConfig`.

It controls:

- local hero copy
- phone/address/hours
- offered programs
- therapists
- local events/news
- gallery
- map links

This is intentionally not centralized. A future CMS can replace the TypeScript content files without changing the UI package contract.
