# Harmony Clinic Web

하모니 브랜드 사이트와 지점별 독립 사이트를 하나의 monorepo에서 관리합니다.

## Apps

- `apps/main` — 브랜드/네트워크 메인
- `apps/gangnam` — 강남 본점
- `apps/daejeon` — 대전 유성점

메인은 브랜드 철학, 공통 프로그램 정의, 지점 탐색을 담당합니다. 강남/대전은 공통 UI를 공유하지만 치료사, 이벤트, 실제 제공 프로그램, 운영시간, 공간, 상담 정보를 독립적으로 관리합니다.

## Shared packages

- `packages/ui` — Header, Footer, legal modal, center slider, branch-site section UI
- `packages/content` — 브랜드 공통 프로그램 정의와 센터 디렉터리

지점별 콘텐츠는 각 app의 `content/`에서 관리합니다. 지점 운영 정보를 shared package로 합치지 않습니다.

## Current production baseline

기존 Vercel direct-file 사이트에서 사용하던 hero 영상, 로고, 프로그램 이미지와 지점 이미지는 각 app의 `public/` 아래에 source asset으로 이관했습니다. 앞으로 GitHub가 소스와 배포 자산의 source of truth입니다.

## Local development

Node.js 20.11+가 필요합니다.

```bash
npm install
npm run dev:main
npm run dev:gangnam
npm run dev:daejeon
```

전체 검증:

```bash
npm run verify
```

## Deployment

GitHub `main` push가 source of truth입니다. 같은 repository를 Vercel project 3개가 바라보도록 구성합니다.

| Vercel project | Root Directory | Role |
| --- | --- | --- |
| `harmony-child-clinic` | `apps/main` | 브랜드 메인 |
| `harmony-clinic-gangnam` | `apps/gangnam` | 강남 본점 |
| `harmony-clinic-daejeon` | `apps/daejeon` | 대전 유성점 |

GitHub Actions는 사용하지 않습니다. Vercel Native Git Integration만 사용합니다.
