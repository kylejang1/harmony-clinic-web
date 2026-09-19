# 하모니 클리닉 공개 웹사이트

하모니 클리닉의 고객·보호자·방문자가 **클리닉을 이해하고, 프로그램과 지점을 확인하고, 공지·이벤트를 읽고, 1:1 상담 문의를 남기는 공개 웹사이트**입니다.

내부 예약, 고객 기록, 치료 기록, 결제·회차, 직원·권한, 홈페이지 게시판 관리는 별도 운영 시스템인 `musical-therapy-clinic`에서 처리합니다.

## 시스템 구분

| 시스템 | 사용자 | 역할 |
| --- | --- | --- |
| `harmony-clinic-web` | 고객, 보호자, 홈페이지 방문자 | 브랜드·프로그램·지점·치료사·공간·공지·이벤트·문의 |
| `musical-therapy-clinic` | 원장, 실장, 직원, 치료사, 플랫폼 관리자 | 예약·고객·세션노트·결제·회차·직원·권한·홈페이지 게시판 관리 |

공개 사이트는 **고객이 보는 화면**, 운영 앱은 **직원이 일하는 화면**입니다. 공개 사이트는 내부 고객 기록이나 치료 기록을 직접 노출하지 않습니다.

---

## 현재 사용자 흐름

### 처음 방문한 고객

```text
메인
→ About / Program 확인
→ 지점 선택
→ 지점의 Program / Therapists / Space / Contact 확인
→ 1:1 문의
```

### 공지·이벤트 확인

```text
메인 또는 지점
→ Community
→ 공지사항 또는 이벤트
→ 전체 공지 / 지점별 공지 확인
```

### 상담 문의

```text
1:1 문의
→ 지점 선택
→ 이름·이메일·연락처·제목·문의 내용 작성
→ 문의 등록
→ 운영자가 확인
→ 입력한 이메일 주소로 회신
```

현재 공개 사이트에는 문의번호/접근코드 기반의 문의 조회 화면을 제공하지 않습니다. 문의 상태는 운영 앱에서 관리하고 실제 답변은 이메일로 진행합니다.

---

## 사이트 구조

### 메인 사이트

메인 화면은 브랜드 전체를 설명하고 각 주요 영역으로 연결합니다.

- `HOME`: 브랜드 첫 인상과 핵심 메시지
- `ABOUT`: 하모니의 치료 철학
- `PROGRAM`: 대표 치료·검사 프로그램과 전체 프로그램 페이지 연결
- `COMMUNITY`: 공지·이벤트·1:1 문의
- `CENTERS`: 강남 본점·대전 유성점 선택

주요 경로:

| 경로 | 내용 |
| --- | --- |
| `/` | 브랜드 메인 |
| `/programs` | 프로그램 전체 |
| `/programs/therapy` | 치료 프로그램 |
| `/programs/assessment` | 검사 프로그램 |
| `/programs/process` | 치료·검사 진행 과정 |
| `/community` | Community 허브 |
| `/notices` | 공지사항 |
| `/events` | 이벤트 |
| `/inquiry` | 1:1 문의 |
| `/locations` | 지점 안내 |

### 지점 사이트

현재 production에서는 메인 사이트 안의 subfolder로 제공합니다.

- 강남 본점: `/gangnam`
- 대전 유성점: `/daejeon`

지점 홈은 과도한 소개 문구를 반복하지 않고 **Hero → Community → Space → Contact** 중심으로 간결하게 구성합니다.

지점 메뉴:

- `PROGRAM`
- `THERAPISTS`
- `COMMUNITY`
- `SPACE`
- `CONTACT`

지점별 치료사, 실제 제공 프로그램, 공간, 주소·교통 정보는 서로 독립적으로 관리합니다.

---

## Community와 운영 앱 연결

공지사항·이벤트·1:1 문의가 두 시스템이 직접 연결되는 공개 업무입니다.

| 업무 | 공개 웹사이트 | 운영 앱 |
| --- | --- | --- |
| 공지사항 | 공개 목록·상세 표시 | 원장이 작성·수정·공개 상태 관리 |
| 이벤트 | 목록·상세·선택적 팝업 표시 | 원장이 게시글과 팝업 노출 설정 관리 |
| 1:1 문의 | 고객이 작성 | 원장이 확인·상태 관리 후 이메일 회신 |
| 예약 | 직접 관리하지 않음 | 직원이 관리 |
| 고객 기록 | 접근하지 않음 | 권한 있는 사용자만 접근 |
| 세션 노트 | 접근하지 않음 | 치료사·권한 사용자만 접근 |
| 결제·회차 | 접근하지 않음 | 운영 앱에서 처리 |

---

## 콘텐츠 소유권

| 콘텐츠 | 소유 위치 |
| --- | --- |
| 브랜드 철학·공통 프로그램 정의 | `packages/content` |
| 강남 지점 정보 | `apps/gangnam/content/site.ts` |
| 대전 지점 정보 | `apps/daejeon/content/site.ts` |
| 공지·이벤트 | Supabase `boards` + 운영 앱 |
| 1:1 문의 | Supabase `boards` + 운영 앱 |
| 공통 UI | `packages/ui` |
| production route 조합 | `apps/main` |

자세한 기준은 [docs/CONTENT-MODEL.md](./docs/CONTENT-MODEL.md)를 참조합니다.

---

## 디자인과 반응형

공개 사이트의 디자인 기준은 [docs/DESIGN-SYSTEM.md](./docs/DESIGN-SYSTEM.md)가 source of truth입니다.

핵심 원칙:

- 기존 하모니 전체 로고를 유지합니다.
- 웜 차콜 + 아이보리 + 웜 베이지를 기본 UI 팔레트로 사용합니다.
- 한글은 단어 중간에서 끊지 않습니다.
- 충분한 폭이 있으면 큰 제목은 한 줄을 우선합니다.
- 이미지 카드의 비율과 radius를 같은 용도끼리 통일합니다.
- Desktop은 구조와 여백을 충분히 사용하고, Mobile은 자연스러운 세로 스크롤을 우선합니다.
- 메인 section paging은 desktop wheel/keyboard에 적용하고 mobile touch는 native scrolling을 유지합니다.

---

## 저장소 구조

```text
apps/
  main/       production 브랜드 사이트 및 /gangnam, /daejeon route
  gangnam/    강남 지점 콘텐츠 + 향후 독립 앱
  daejeon/    대전 지점 콘텐츠 + 향후 독립 앱

packages/
  content/    브랜드 공통 프로그램·센터 정의
  ui/         공통 Header/Footer/지점 UI/Program UI
```

자세한 구조는 [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)를 참조합니다.

---

## 개발

작업 전 [AGENTS.md](./AGENTS.md)를 확인합니다.

```bash
npm install
npm run dev:main
```

독립 지점 앱 확인:

```bash
npm run dev:gangnam
npm run dev:daejeon
```

전체 검증:

```bash
npm run verify
```

배포는 `main` push → Vercel Native Git Integration 경로만 사용합니다. GitHub Actions와 별도 CI workflow는 사용하지 않습니다.

---

## 기존 사이트 아카이브

구 사이트 콘텐츠는 2026-09-19 기준으로 별도 수집되어 있습니다.

- 일반 페이지 16개
- 게시글 109개
- 이미지 274개(중복 제거)
- 상세: [docs/SITE-ARCHIVE.md](./docs/SITE-ARCHIVE.md)

아카이브는 콘텐츠 복원 참고 자료이며 현재 사이트 구조의 source of truth는 아닙니다.
