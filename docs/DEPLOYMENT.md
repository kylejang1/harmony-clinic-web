# Deployment

## Source of truth

- GitHub repository: `kylejang1/harmony-clinic-web`
- Production changes are made through one reviewed commit/push to `main`.
- GitHub Actions and custom CI workflows are not used.
- Vercel Native Git Integration is the deployment path.

## Current target model

현재는 한 개의 production Vercel project가 브랜드 메인과 두 지점 subfolder를 함께 제공합니다.

| Surface | Source | Production path |
| --- | --- | --- |
| Main | `apps/main` | `/` |
| Gangnam | `apps/gangnam/content/site.ts` + shared branch UI | `/gangnam` |
| Daejeon Yuseong | `apps/daejeon/content/site.ts` + shared branch UI | `/daejeon` |

Vercel project:

| Vercel project | Root Directory |
| --- | --- |
| `harmony-child-clinic` | `apps/main` |

`apps/main`이 지점 content를 monorepo root 밖에서 import하므로 Vercel build가 repository의 외부 source files와 workspace packages를 포함하도록 설정합니다.

## Future subdomain model

지점별 사이트 운영이 본격화되면 코드나 콘텐츠를 복사하지 않고 같은 monorepo에서 별도 Vercel project로 승격합니다.

```text
apps/gangnam  -> gangnam.harmonyclinic.kr
apps/daejeon  -> daejeon.harmonyclinic.kr
```

그 전까지 public navigation은 `/gangnam`, `/daejeon`을 사용합니다.

## Deployment flow

```text
edit -> local verify -> one commit -> push main -> Vercel Native Git deploy
```

## Preserved production assets

기존 direct-file Vercel 사이트의 hero 영상, 로고, 프로그램 이미지와 지점 이미지는 GitHub source asset으로 관리합니다. 빌드 과정에서 과거 self-contained HTML을 다시 해석하거나 binary asset을 재생성하지 않습니다.
