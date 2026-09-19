# Content Model

## 원칙

콘텐츠는 **브랜드 공통**, **지점 정적**, **운영형 동적 콘텐츠**로 구분합니다. 같은 정보를 여러 위치에 복제하지 않습니다.

## 1. 브랜드 공통 콘텐츠

위치: `packages/content`

예:

- 치료·검사 프로그램 정의
- 브랜드 수준 설명
- 센터 directory에 필요한 공통 정보
- 공통 연락·SNS 정보

공통 프로그램의 정의와 특정 지점의 제공 여부는 별개입니다.

예:

```text
"음악치료란 무엇인가" -> packages/content
"강남에서 음악치료를 제공하는가" -> apps/gangnam/content/site.ts
```

## 2. 지점 정적 콘텐츠

각 지점의 `content/site.ts`가 source of truth입니다.

### 강남

`apps/gangnam/content/site.ts`

### 대전

`apps/daejeon/content/site.ts`

`BranchSiteConfig`가 표현하는 주요 데이터:

- 지점명 / 영문명
- hero image/copy
- 주소 / 전화 / 운영시간
- 제공 프로그램
- 치료사 공개 프로필
- 공간 이미지·설명
- 교통 안내
- 지도 링크
- 사업자 정보

지점 데이터를 `apps/main`이나 `packages/ui`에 복사하지 않습니다.

## 3. 공지·이벤트

source of truth:

```text
musical-therapy-clinic
→ Supabase boards
→ harmony-clinic-web 공개 read
```

NOTICE/EVENT의 `boards.content`는 **sanitized HTML**을 저장합니다.

- 운영 앱: rich HTML editor + HTML source mode
- 공개 사이트: allowlist sanitizing 후 HTML 렌더링
- 목록/Community/popup summary: HTML tag를 제거한 text summary 사용
- 기존 plain text 게시글: 렌더링 단계에서 paragraph HTML로 자동 호환
- `script`, `style`, `iframe`, form 계열 tag와 event handler/style attribute는 허용하지 않음


공개 사이트는 다음 조건에 맞는 NOTICE/EVENT만 노출합니다.

- 해당 Harmony tenant
- root 게시글
- PUBLIC
- ACTIVE
- publish window 안에 존재

이벤트 popup도 별도 popup record를 만들지 않고 같은 EVENT의 metadata를 사용합니다.

게시물 배치는 배타적으로 동작합니다.

- `location_id = null` → **메인**에만 노출
- 강남 location id → 강남 지점에만 노출
- 대전 location id → 대전 지점에만 노출
- 메인 게시물을 지점 페이지에 자동 상속하지 않음
- 이벤트 popup도 게시물 배치와 동일한 surface에서만 노출


## 4. 1:1 문의

현재 고객 UX:

```text
공개 문의 form
→ Supabase 문의 저장
→ 운영 앱에서 원장 확인·상태 관리
→ 고객이 입력한 이메일로 별도 회신
```

현재 공개 UI에서는 문의번호/접근코드 기반의 조회·reply thread를 제공하지 않습니다.

문의 form 필드:

- 지점
- 이름
- 이메일(필수)
- 전화번호(선택)
- 제목
- 문의 내용

## 5. 이미지

### source asset

브랜드 로고, hero, 프로그램, 지점 공간 등 고정 이미지는 Git source asset으로 관리합니다.

### 동적 이벤트 이미지

이벤트 게시글에서 관리되는 이미지는 board metadata의 공개 URL을 사용합니다.

### UI 원칙

- 같은 종류의 카드 이미지는 동일 aspect ratio를 사용합니다.
- 공간 이미지는 기본 4:3
- 치료사 detail 이미지는 모바일에서 4:5
- hero는 viewport crop을 허용하며 `object-fit: cover` 사용
- below-the-fold 정적 이미지는 가능하면 lazy load

## 6. 콘텐츠 변경 규칙

- 브랜드 정의 변경 → `packages/content`
- 강남 정보 변경 → `apps/gangnam/content/site.ts`
- 대전 정보 변경 → `apps/daejeon/content/site.ts`
- 공지·이벤트 변경 → 운영 앱
- 공개 문의 처리 → 운영 앱 상태 관리 + 이메일
- 공통 레이아웃 변경 → `packages/ui` 또는 main style layer

## 향후 CMS

지점 `site.ts`는 향후 CMS adapter로 교체할 수 있습니다. UI component contract인 `BranchSiteConfig`를 유지하면 화면 레이어를 다시 설계할 필요가 없습니다.
