# Deployment

## Source of truth

- GitHub: `kylejang1/harmony-clinic-web`
- production branch: `main`
- Vercel Native Git Integration 사용
- GitHub Actions / Dependabot / custom CI workflow 미사용

## 현재 production

| 항목 | 값 |
| --- | --- |
| Vercel project | `harmony-child-clinic` |
| Root Directory | `apps/main` |
| Main | `/` |
| Gangnam | `/gangnam` |
| Daejeon | `/daejeon` |

`apps/main`은 repository root의 workspace package와 branch content를 import하므로 Vercel build가 monorepo 외부 source file을 포함하도록 유지해야 합니다.

## 배포 흐름

```text
코드/문서 수정
→ 변경 범위 검증
→ 한 번 commit
→ main push
→ Vercel Native Git deployment
→ deployment status 확인
```

수동 Vercel deploy는 사용자가 명시적으로 요청한 경우에만 사용합니다.

## 검증 기준

### shared UI 또는 cross-app 변경

가능하면 root에서:

```bash
npm run verify
```

검증 내용:

- workspace TypeScript typecheck
- main build
- gangnam build
- daejeon build

### production 확인

Vercel deployment가 성공한 뒤 최소 다음 경로를 확인합니다.

- `/`
- `/programs`
- `/community`
- `/inquiry`
- `/gangnam`
- `/gangnam/space`
- `/daejeon`
- `/daejeon/contact`

Runtime error도 함께 확인합니다.

## 반응형 검증

UI 변경 시 [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md)의 breakpoint matrix를 기준으로 확인합니다.

최소 viewport:

- 1440px desktop
- 1024px small desktop/tablet landscape
- 768px tablet
- 430px large mobile
- 375px mobile
- 320px narrow mobile

검증 항목:

- horizontal page overflow 없음
- mobile menu에서 background page scroll 안 됨
- 제목이 한글 단어 중간에서 분리되지 않음
- grid가 mobile에서 1열 또는 의도한 2열로 축소
- footer logo/SNS가 좁은 화면에서 겹치지 않음
- form input/button이 viewport 밖으로 나가지 않음
- horizontal subnav는 명시된 영역에서만 사용
- touch device에서 메인 페이지 native vertical scrolling 가능

## 향후 subdomain

```text
apps/gangnam  -> gangnam.harmonyclinic.kr
apps/daejeon  -> daejeon.harmonyclinic.kr
```

subdomain 승격 전까지 production navigation은 `/gangnam`, `/daejeon`을 사용합니다.
