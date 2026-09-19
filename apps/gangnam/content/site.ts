import type { BranchSiteConfig } from "@harmony/ui";

export const gangnamSite: BranchSiteConfig = {
  code: "gangnam",
  name: "강남 본점",
  englishName: "GANGNAM",
  heroImage: "/branch/hero.webp",
  heroKicker: "HARMONY GANGNAM",
  heroTitle: "아이의 가능성에\n더 가까이 다가갑니다.",
  heroDescription: "아이들의 발달과 성장을 위한 전문치료 교육기관으로, 초기 상담과 진단평가 후 개개인의 필요에 맞춘 세션을 제공합니다.",
  introTitle: "세상과 조화롭게\n어울리며 살아갈 수 있도록",
  introBody: "강남 본점은 지능검사·발달검사·심리검사 등의 진단 프로그램과 음악치료·언어치료·미술치료·인지학습치료·감각통합·심리상담 프로그램을 운영해 온 기존 하모니 클리닉의 프로그램과 방문 정보를 이어갑니다.",
  phone: "02-2088-1582",
  address: "서울 강남구 역삼로 310, 한솔필리아 2층 9호",
  programs: [
    { title: "인지학습치료", summary: "집중력·기억력·사고력과 다양한 학습전략 습득을 통해 전반적인 학습능력 향상을 돕습니다." },
    { title: "감각통합치료·작업치료", summary: "대근육·소근육·감각·지각·인지기능을 향상시키고 적응반응을 이끌어냅니다." },
    { title: "음악치료", summary: "음악 활동을 통해 신체적·인지적·언어적·사회성 기능의 발달을 촉진합니다." },
    { title: "미술치료", summary: "미술 활동으로 내적 문제를 표현하고 심리적 어려움과 불안을 완화하도록 돕습니다." },
    { title: "언어치료", summary: "수용언어·표현언어의 원인과 증상을 진단하고 의사소통 기능을 증진합니다." },
    { title: "놀이치료", summary: "놀이 활동을 통해 내적 갈등을 표현하고 문제를 극복하도록 돕습니다." },
    { title: "상담 프로그램", summary: "아동·청소년·부모·성인 상담을 상황과 목표에 맞춰 진행합니다." },
    { title: "검사 프로그램", summary: "지능·발달·심리·풀배터리·언어발달 진단검사를 안내합니다." }
  ],
  therapists: [],
  events: [],
  gallery: ["/branch/space-1.webp", "/branch/space-2.webp", "/branch/space-3.webp"],
  spaceHighlights: ["미술치료실", "음악치료실", "놀이치료실", "아이들 대기실 — 책, 장난감, 색칠공부 등이 준비되어 있습니다."],
  visitDetails: [
    { label: "자가용", lines: ["주차 가능 (2시간 무료주차 제공)", "역삼점 이마트 지하주차장 이용"] },
    { label: "지하철", lines: ["수인분당선 / 2호선 선릉역 3번 출구 670m", "한티역 8번 출구 700m"] },
    { label: "버스", lines: ["간선 147, 242, 333, 340, 420, 461, 472", "지선 3422, 3426, 4312, 6411", "마을 강남07"] }
  ],
  mapPreviewImage: "/branch/map-preview.webp",
  mapLinks: {
    kakao: "https://map.kakao.com/link/map/37.499478229238,127.04828790618"
  },
  businessInfo: {
    businessName: "하모니아동발달클리닉",
    representative: "배지예",
    address: "서울 강남구 역삼로 310, 한솔필리아 2층 9호",
    phone: "02-2088-1582",
    email: "admin@harmonyclinic.kr",
    businessRegistrationNumber: "447-17-01512"
  }
};