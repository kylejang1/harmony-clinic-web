# Architecture

## 목적

`harmony-clinic-web`은 하모니 클리닉의 공개 웹사이트입니다. 내부 운영 기능은 `musical-therapy-clinic`에 두고, 이 저장소는 브랜드·지점·프로그램·공개 Community·문의 접수만 담당합니다.

## 현재 production 구조

현재 production Vercel project는 `apps/main`을 실행합니다.

```text
apps/main
├─ /                         브랜드 메인
├─ /programs/*               공통 프로그램
├─ /community                Community 허브
├─ /notices                  공지
├─ /events                   이벤트
├─ /inquiry                  1:1 문의
├─ /gangnam/*                강남 지점
└─ /daejeon/*                대전 지점
```

`apps/main`의 지점 route는 지점 콘텐츠를 복제하지 않고 다음 파일을 import합니다.

- `apps/gangnam/content/site.ts`
- `apps/daejeon/content/site.ts`

즉 **production route 소유자는 main app**, **지점 콘텐츠 소유자는 각 branch app**입니다.

## Monorepo 역할

| 경로 | 책임 |
| --- | --- |
| `apps/main` | production route, 공개 게시판, 문의, 메인 브랜드 화면 |
| `apps/gangnam` | 강남 지점 정적 콘텐츠, 향후 독립 앱 진입점 |
| `apps/daejeon` | 대전 지점 정적 콘텐츠, 향후 독립 앱 진입점 |
| `packages/content` | 브랜드 공통 프로그램·센터 정의 |
| `packages/ui` | 공통 Header/Footer/지점 페이지/Program/Community presentational UI |

`packages/ui`는 특정 지점 데이터를 hard-code하지 않습니다. 지점 UI는 `BranchSiteConfig`를 통해 데이터를 전달받습니다.

## 정적 콘텐츠와 동적 콘텐츠

### 정적 콘텐츠

Git source가 source of truth입니다.

- 브랜드 철학
- 공통 프로그램 설명
- 지점 hero copy
- 지점 주소·교통 정보
- 지점 치료사 공개 프로필
- 지점 프로그램 제공 여부
- 지점 공간 이미지

### 동적 콘텐츠

Supabase와 운영 앱이 source of truth입니다.

- 공지사항
- 이벤트
- 이벤트 popup 설정
- 1:1 문의

production main app은 `apps/main/lib/boards.ts`를 통해 공개 가능한 board만 읽습니다.

## 시스템 경계

공개 사이트가 소유하지 않는 데이터:

- 예약
- 고객 상세정보
- 접수면담
- 치료기록
- 세션노트
- 결제·환불
- 회차·잔여회차
- 직원 계정·권한

위 데이터는 `musical-therapy-clinic` 전용입니다.

## Interaction 경계

- Desktop 메인: wheel/keyboard section paging 지원
- Mobile 메인: native vertical scroll 유지
- Mobile menu: open 중 background scroll lock
- Program showcase: desktop/mobile 모두 scroll-driven active program 유지
- branch/detail 페이지: 일반 문서형 native scroll

## 향후 branch subdomain

지점이 독립 운영 단계로 올라가면 현재 콘텐츠와 shared UI를 그대로 사용하여 별도 Vercel project로 승격할 수 있습니다.

```text
apps/gangnam -> gangnam.harmonyclinic.kr
apps/daejeon -> daejeon.harmonyclinic.kr
```

production subfolder와 독립 app 간 콘텐츠를 복사하지 않습니다.

## 관련 문서

- [CONTENT-MODEL.md](./CONTENT-MODEL.md)
- [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md)
- [DEPLOYMENT.md](./DEPLOYMENT.md)
- [SITE-ARCHIVE.md](./SITE-ARCHIVE.md)
