# Harmony Clinic Web

하모니 클리닉의 **대외 공개 웹사이트**입니다. 브랜드·프로그램·지점 콘텐츠, 공지사항, 1:1 문의를 제공하며 예약·고객·치료사·세션 노트·회차권·장부 등 내부 운영 기능은 별도 관리 앱인 `musical-therapy-clinic`이 담당합니다.

## 두 시스템의 역할

| 영역 | `harmony-clinic-web` | `musical-therapy-clinic` |
| --- | --- | --- |
| 사용자 | 홈페이지 방문자, 고객/보호자 | 원장, 실장, 직원, 치료사, 플랫폼 관리자 |
| 역할 | 브랜드/프로그램/지점 소개, 공지, 1:1 문의 | 예약, 고객, 치료사, 세션, 회차권/장부, 권한, 운영 설정 |
| 공개 범위 | 인터넷 공개 | 인증된 운영 사용자 |
| 데이터 | 콘텐츠 중심 + 공개 게시판 | Supabase 기반 운영 데이터의 source of truth |
| 연결 | `boards` 공지/문의 읽기 및 공개 RPC | `/admin/website`에서 같은 `boards` 관리 |

관리 앱: [kylejang1/musical-therapy-clinic](https://github.com/kylejang1/musical-therapy-clinic)

## 전체 구조

```text
Website Visitor
      |
      v
harmony-clinic-web
  apps/main
  |- 브랜드 / 프로그램 / 지점
  |- /notices
  |- /inquiry
  '- /api/boards/*
      |
      | Supabase REST / public RPC
      v
Supabase
  |- boards
  |- tenants / locations
  '- clinic operational data
      ^
      | authenticated server access
      |
musical-therapy-clinic
  |- 예약 / 고객 / 치료사 / 세션 노트
  |- 회차권 / 장부 / 권한 / 설정
  '- OWNER /admin/website
       |- 공지 관리
       '- 1:1 문의/답변 관리
```

### 데이터 소유권

- 브랜드 공통 콘텐츠: `packages/content`
- 지점별 홈페이지 콘텐츠: `apps/gangnam/content`, `apps/daejeon/content`
- 공통 프레젠테이션 UI: `packages/ui`
- 클리닉 운영 데이터: `musical-therapy-clinic` + Supabase
- 홈페이지 공지/1:1 문의: Supabase `boards`

예약, 고객 상세, 세션 노트, 회차권, 장부 같은 내부 데이터를 공개 웹사이트로 복제하지 않습니다.

## Repository 구조

npm workspaces 기반 monorepo입니다.

```text
.
├── apps/
│   ├── main/                 # 현재 production 공개 사이트
│   │   ├── app/
│   │   │   ├── gangnam/     # 현재 /gangnam
│   │   │   ├── daejeon/     # 현재 /daejeon
│   │   │   ├── notices/     # 공개 공지
│   │   │   ├── inquiry/     # 공개 1:1 문의
│   │   │   └── api/boards/  # 문의 생성/조회/답글 API
│   │   ├── components/
│   │   ├── lib/boards.ts    # Supabase boards 연결
│   │   └── public/
│   ├── gangnam/              # 강남 본점 독립 app / 향후 subdomain 후보
│   │   ├── app/
│   │   ├── content/
│   │   └── public/
│   └── daejeon/              # 대전 유성점 독립 app / 향후 subdomain 후보
│       ├── app/
│       ├── content/
│       └── public/
├── packages/
│   ├── content/              # 브랜드 공통 프로그램/센터/연락처
│   └── ui/                   # 공통 Header/Footer/지점 UI
├── docs/
├── package.json
└── AGENTS.md
```

## 콘텐츠 소유 원칙

### `apps/main`

네트워크/브랜드 사이트를 소유합니다.

- 브랜드 소개
- 공통 프로그램
- 치료/상담 과정
- 지점 탐색
- 공개 공지
- 1:1 문의
- 현재 `/gangnam`, `/daejeon` subfolder 진입점

지점 고유 치료사, 이벤트, 운영시간, 로컬 소식 등의 source of truth를 `apps/main`에 중복 저장하지 않습니다.

### `apps/gangnam` / `apps/daejeon`

각 지점의 독립 콘텐츠를 소유합니다. 현재 메인 사이트의 지점 subfolder에서도 지점별 content 구조를 재사용하며, 향후 독립 Vercel project + subdomain으로 분리할 수 있도록 앱 경계를 유지합니다.

### `packages/content`

여러 앱이 공유하는 브랜드 수준 데이터만 둡니다.

- 공통 프로그램 정의
- 브랜드 연락처/SNS
- 센터 디렉터리

지점별 운영 콘텐츠를 편의상 shared package로 올리지 않습니다.

### `packages/ui`

브랜드 사이트와 지점 사이트가 함께 쓰는 프레젠테이션 컴포넌트를 둡니다.

## 관리 앱과의 연결

현재 두 시스템 사이의 런타임 통합은 **홈페이지 게시판 영역**에 한정합니다.

### 공지사항

1. OWNER가 관리 앱 `/admin/website`에서 공지를 작성합니다.
2. Supabase `boards`에 tenant/location scope와 함께 저장됩니다.
3. 공개 웹사이트는 `PUBLIC + ACTIVE + NOTICE` root post만 읽습니다.
4. 전체 지점 공지와 특정 지점 공지를 같은 모델로 처리합니다.

### 1:1 문의

1. 방문자가 `/inquiry`에서 지점과 문의 내용을 입력합니다.
2. `apps/main/app/api/boards/inquiry`가 `create_public_board_inquiry` RPC를 호출합니다.
3. DB가 문의 ID와 접근 토큰을 발급하고 토큰 hash를 저장합니다.
4. 방문자는 문의 ID/access token으로 자신의 thread만 조회합니다.
5. OWNER는 관리 앱 `/admin/website`에서 문의 상태와 답변을 관리합니다.
6. 답변은 동일한 `boards` thread에 저장되어 공개 사이트에서 다시 확인됩니다.

공개 웹사이트는 publishable key와 공개 RPC 계약만 사용하고 관리 앱의 privileged Supabase 자격증명은 공유하지 않습니다.

### 현재 결합 지점

`apps/main/lib/boards.ts`가 하모니 tenant/location binding을 소유합니다. 따라서 이 웹사이트는 하모니 브랜드에 특화되어 있고, 관리 앱이 향후 범용 클리닉 플랫폼으로 확장되더라도 공개 사이트와의 계약은 tenant/location 식별과 공개 콘텐츠 API 수준으로 제한합니다.

## Current Production

현재 production은 `apps/main`입니다.

| Vercel project | Root Directory | Role |
| --- | --- | --- |
| `harmony-child-clinic` | `apps/main` | 브랜드 메인 + `/gangnam` + `/daejeon` |

현재 지점 URL:

- `/gangnam`
- `/daejeon`

향후에는 같은 repository의 `apps/gangnam`, `apps/daejeon`을 별도 Vercel project로 연결해 독립 subdomain으로 전환할 수 있습니다.

## Local Development

Node.js 20.11+:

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

`npm run verify`는 workspace typecheck 후 세 앱의 production build를 수행합니다.

## Deployment

- GitHub `main`이 source of truth입니다.
- Vercel Native Git Integration을 사용합니다.
- GitHub Actions/Dependabot/custom CI workflow는 사용하지 않습니다.
- 변경한 앱을 로컬 검증한 뒤 승인된 Git push로 배포합니다.
- 명시적으로 요청하지 않는 한 Vercel 직접 배포는 수행하지 않습니다.
