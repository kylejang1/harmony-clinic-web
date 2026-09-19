# Design System

## 방향

Harmony Clinic 공개 사이트는 **warm, restrained, premium**을 기본 방향으로 합니다.

기존 하모니 로고는 유지하되 로고의 다색 컬러를 전체 UI primary color로 확장하지 않습니다. UI는 차분한 웜 뉴트럴을 사용하고 로고가 브랜드 포인트 역할을 합니다.

## Core palette

| Token | Value | 역할 |
| --- | --- | --- |
| Ink | `#33302c` | 주요 글자, CTA, navigation |
| Ink Soft | `#4a4641` | 보조 진한 텍스트 |
| Paper | `#faf8f4` | 기본 배경 |
| Warm | `#f2ede6` | 보조 배경 |
| Line | `rgba(51,48,44,.12)` | border/divider |
| Muted | `#77736d` | 설명·metadata |
| White | `#fff` | 카드·floating surface |

### 색상 사용 규칙

- primary action은 Ink 계열
- status용 색을 장식 목적으로 사용하지 않음
- 로고의 노랑/주황/초록/파랑은 로고 자체에 유지
- gradient는 hero overlay처럼 기능적 가독성이 필요한 경우에만 사용

## Typography

Font stack:

```css
"Pretendard Variable",
"Pretendard",
"SUIT",
"Noto Sans KR",
"Apple SD Gothic Neo",
system-ui,
sans-serif
```

### Korean wrapping

전역 원칙:

```css
word-break: keep-all;
overflow-wrap: break-word;
```

- `목 / 적`처럼 단어 내부에서 자르지 않음
- 큰 제목은 가능한 폭에서 한 줄을 우선
- 두 줄이 필요하면 `text-wrap: balance`
- URL/긴 영문 문자열만 overflow 보호를 위해 break 허용
- 콘텐츠에서 의도적으로 넣은 `<br />` 또는 newline만 강제 줄바꿈으로 취급

## Layout

### Main shell

- `.sectionShell`: 최대 약 1320px
- `.contentShell`: 최대 약 1260px
- desktop side whitespace를 충분히 유지
- mobile은 기본 20px 좌우 여백

### Section density

- 메인 landing section: 넉넉한 vertical spacing
- branch overview: 더 compact
- detail page: intro → content의 명확한 hierarchy
- 같은 기능의 card는 padding/radius를 통일

## Radius

| 요소 | 권장 |
| --- | --- |
| 큰 feature image/card | 22–24px |
| 일반 card | 18–22px |
| compact panel | 16–18px |
| small control | 10–14px |
| social icon / true circular control | 50% |

모든 버튼과 컨테이너를 무조건 pill로 만들지 않습니다.

## Image rules

- Space cards: 4:3
- Therapist detail: 4:5 on responsive grid
- Program cards: component-defined ratio 유지
- Hero: cover crop
- 같은 row의 이미지는 같은 ratio와 radius 사용
- below-the-fold 이미지는 lazy loading을 기본값으로 고려

## Header

### Desktop

- fixed header
- content 위에 overlay될 때 명도에 따라 foreground 전환
- nav label은 영어 대문자 사용

### Mobile

- nav는 full-screen menu로 전환
- menu open 중 body scroll lock
- Escape로 닫기 지원
- safe-area inset 고려
- 로고와 menu button이 320px viewport에서도 충돌하지 않아야 함

## Main page section navigation

Desktop:

- fine pointer의 wheel section paging
- Arrow Up/Down, Page Up/Down, Space keyboard paging
- Program section 안에서는 program step 단위 이동

Mobile/tablet touch:

- touch event를 강제로 가로채지 않음
- native vertical scrolling 유지
- Program showcase 자체의 scroll-driven state만 유지

## Responsive breakpoints

이 프로젝트의 주 breakpoint는 다음과 같습니다.

| 범위 | 용도 |
| --- | --- |
| `>1100px` | wide desktop |
| `901–1100px` | small desktop / tablet landscape |
| `<=900px` | tablet/mobile layout 전환 |
| `<=700px` | compact card/footer 조정 |
| `<=560px` | narrow mobile typography/1-column 보정 |

새 breakpoint를 임의로 추가하기보다 위 체계를 재사용합니다.

## Responsive component rules

### Main Hero

- desktop: copy left, media full viewport
- mobile: copy bottom aligned
- 긴 제목은 mobile font clamp 적용

### Program showcase

- desktop: sticky 3-column composition
- mobile: 1-column sticky composition
- mobile page itself는 native scroll
- program navigation은 5개 item이 좁은 화면에서 겹치지 않도록 compact typography 사용

### Center slider

- desktop: 2 centers
- <=900px: 1 center
- image/copy stacked on mobile

### Community

- desktop: 2-column preview / 3-column hub cards
- <=900px: 1-column
- generic explanatory hero copy를 반복하지 않고 정보 hierarchy를 간결하게 유지

### Branch pages

- overview: compact content-first layout
- Space cards: <=900px 1-column
- Program detail: <=900px 2-column, <=560px 1-column
- Therapist detail: <=900px 2-column, <=560px 1-column
- Contact: <=900px map/info 1-column

### Forms

- desktop에서 관련 필드를 2열로 사용할 수 있음
- <=900px 모든 primary form row는 1열
- input/button은 `width:100%` 또는 viewport-safe width 사용

### Footer

- desktop: business info + brand/social row
- <=900px: stacked main layout
- <=560px: logo와 SNS도 별도 행으로 분리하여 overflow 방지

### Event popup

- 동시에 노출하는 popup은 최대 2개
- priority가 높은 popup부터 선택
- desktop: 2개면 좌우 2-column, 1개면 중앙 단일 card
- <=760px: 1-column stack
- 각 popup의 닫기와 일정 기간 보지 않기는 독립적으로 동작
- popup이 열려 있는 동안 background page scroll을 잠금
- backdrop click 또는 Escape는 현재 보이는 popup 전체를 닫음
- 3개 이상이 활성화되어도 한 번에 2개까지만 노출

## Motion

- motion은 navigation/state 이해와 premium editorial feeling을 강화하되 콘텐츠보다 앞서지 않음
- Hero: copy stagger reveal + desktop에서만 미세한 media/copy parallax
- Section/card: IntersectionObserver 기반 1회 reveal, 짧은 stagger 사용
- Image: Space/Program/Process/Center 이미지에 mask reveal과 2~3% hover zoom 허용
- Community: row 이동과 divider sweep 정도의 micro-interaction만 사용
- Header: main hero 스크롤 후 compact translucent + blur 상태로 전환
- animation은 `transform`, `opacity`, `clip-path` 중심으로 구현하고 frame 단위 layout property 변경을 피함
- mobile에서는 parallax를 사용하지 않고 reveal/hover 효과를 축소
- `prefers-reduced-motion: reduce`에서는 scroll effect, smooth scroll, animation, transition을 최소화
- internal route change: 첫 로드에는 표시하지 않고 실제 pathname 변경 시에만 짧은 warm curtain reveal 사용
- fine-pointer desktop: card surface에 pointer spotlight depth 허용, 콘텐츠 위치 자체는 변경하지 않음
- visible card media: object-position 기반의 미세한 내부 parallax 허용, mobile/coarse pointer에서는 비활성화
- section/subnav divider: 1회 line-draw reveal 사용 가능
- explicit `<br>`/newline이 있는 대형 제목은 line-by-line mask typography 사용 가능; 자동 줄바꿈을 재분할하지 않음
- desktop에서는 section tone을 viewport 중심 기준으로 부드럽게 보간하고, paired text/media는 반대 방향의 10~12px 이내 scroll choreography 허용
- global scroll progress line은 2px 이하로 유지
- desktop fine-pointer에서 Hero pointer drift는 media 6px / copy 2.5px 이내로 제한
- 카드 light sweep은 hover당 1회만 실행하고 layout geometry는 변경하지 않음
- ambient grain은 3% 미만 opacity로 유지하며 mobile에서는 animation 비활성화
- program image change는 blur→focus, detail open은 짧은 opacity/translate reveal 사용 가능
- hover-only 정보 전달 금지

## 검수 체크리스트

1. 1440 / 1024 / 768 / 430 / 375 / 320px에서 horizontal overflow 확인
2. Korean heading 단어 중간 줄바꿈 확인
3. mobile menu scroll lock / close 확인
4. 1:1 inquiry form 1-column 확인
5. branch therapist 2→1 column 확인
6. footer logo + SNS overflow 확인
7. program mobile sticky 영역에서 내용 clipping 확인
8. touch scroll이 section snap에 의해 막히지 않는지 확인
9. reduced motion 환경에서 페이지 이동 가능 여부 확인


### Motion Lab

- `/motion-lab` is a noindex, unlinked experimental route for comparing advanced visual effects.
- It may demonstrate CSS mask/slice transitions, SVG displacement, and WebGL shader distortion.
- Experimental effects must not be added to production navigation or core flows until explicitly selected.
- Custom cursor effects are not part of the design direction.
