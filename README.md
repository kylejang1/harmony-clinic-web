# Harmony Clinic Web

하모니 브랜드 사이트와 지점별 독립 콘텐츠를 하나의 monorepo에서 관리합니다.

## Apps

- `apps/main` — 현재 production 브랜드 사이트. 강남/대전은 당분간 `/gangnam`, `/daejeon` subfolder로 제공
- `apps/gangnam` — 강남 본점 전용 콘텐츠와 향후 독립 subdomain app
- `apps/daejeon` — 대전 유성점 전용 콘텐츠와 향후 독립 subdomain app

메인은 브랜드 철학, 공통 프로그램, 치료 과정, 지점 탐색을 담당합니다. 강남/대전의 치료사, 이벤트, 실제 제공 프로그램, 운영시간과 지점 소식은 각 지점 app의 `content/`에서 독립적으로 관리합니다. 현재 메인의 subfolder 지점 페이지도 이 지점별 content를 그대로 참조합니다.

## Shared packages

- `packages/ui` — Header, Footer, legal modal, scroll-driven program showcase, center slider, branch-site UI
- `packages/content` — 브랜드 공통 프로그램 정의, 기존 홈페이지 공통 사업자/SNS 정보, 센터 디렉터리

지점별 운영 콘텐츠는 shared package로 합치지 않습니다.

## Current production

기존 Vercel direct-file 사이트에서 사용하던 hero 영상, 로고, 프로그램 이미지와 지점 이미지는 source asset으로 GitHub에 이관했습니다. GitHub `main`이 소스의 source of truth이고 Vercel Native Git Integration이 production 배포를 담당합니다.

현재 지점 URL:

- `/gangnam`
- `/daejeon`

향후 지점별 운영 준비가 완료되면 같은 content/UI 구조를 사용해 `gangnam.harmonyclinic.kr`, `daejeon.harmonyclinic.kr` 등 별도 subdomain으로 전환할 수 있습니다.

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

현재 production:

| Vercel project | Root Directory | Role |
| --- | --- | --- |
| `harmony-child-clinic` | `apps/main` | 브랜드 메인 + `/gangnam` + `/daejeon` |

향후 지점별 subdomain 분리 시 `apps/gangnam`, `apps/daejeon`을 같은 Git repository에 연결한 별도 Vercel project로 승격합니다.

GitHub Actions는 사용하지 않습니다. Vercel Native Git Integration만 사용합니다.
