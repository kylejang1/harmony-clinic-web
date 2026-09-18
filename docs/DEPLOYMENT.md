# Deployment

## Source of truth

- GitHub repository: `kylejang1/harmony-clinic-web`
- Production changes are made through one reviewed commit/push to `main`.
- GitHub Actions and custom CI workflows are not used.
- Vercel Native Git Integration is the deployment path.

## Target model

One GitHub repository, three Vercel projects.

| App | Vercel project | Root Directory | Intended production domain |
| --- | --- | --- | --- |
| Main | `harmony-child-clinic` | `apps/main` | `harmonyclinic.kr` (current Vercel alias during migration) |
| Gangnam | `harmony-clinic-gangnam` | `apps/gangnam` | `gangnam.harmonyclinic.kr` |
| Daejeon Yuseong | `harmony-clinic-daejeon` | `apps/daejeon` | `daejeon.harmonyclinic.kr` |

For each Vercel project, keep the same Git repository and select the matching Root Directory. Because the apps import packages from the monorepo root, Vercel must install the repository as an npm workspace. The first connected deployment should be checked before any production-domain move.

## Deployment flow

```text
edit -> local verify -> one commit -> push main -> Vercel Native Git deploy
```

## Preserved current production assets

기존 direct-file Vercel 사이트에서 사용하던 hero 영상, 로고, 프로그램 이미지와 지점 이미지는 각 app의 `public/` 디렉터리에 source asset으로 커밋합니다. 빌드 과정에서 과거 self-contained HTML을 다시 해석하거나 binary asset을 재생성하지 않습니다.

## Migration safety

1. Keep the current direct-file production deployment available.
2. Connect `harmony-child-clinic` to `kylejang1/harmony-clinic-web` with Root Directory `apps/main`.
3. Verify the Git-connected deployment on a Vercel preview/production deployment URL.
4. Only then move the public production domain/alias.
5. Create and connect the Gangnam/Daejeon Vercel projects after their local content is confirmed.
