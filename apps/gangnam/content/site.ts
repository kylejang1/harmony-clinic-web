import type { BranchSiteConfig } from "@harmony/ui";

export const gangnamSite: BranchSiteConfig = {
  code: "gangnam",
  name: "강남 본점",
  englishName: "GANGNAM",
  heroImage: "/branch/hero.webp",
  heroKicker: "HARMONY GANGNAM",
  heroTitle: "아이의 가능성에\n더 가까이 다가갑니다.",
  heroDescription: "강남 본점의 프로그램, 치료사, 이벤트와 방문 정보를 한곳에서 안내합니다.",
  introTitle: "한 사람의 속도를 이해하는\n하모니 강남 본점",
  introBody: "강남 본점은 하모니의 치료 철학을 바탕으로 상담, 치료, 검사 프로그램을 운영합니다. 지점별 프로그램과 치료사 구성은 실제 운영 정보에 맞춰 이 파일에서 독립적으로 관리합니다.",
  phone: "02-2088-1582",
  address: "서울 강남구 역삼로 310, 한솔필리아 2층 9호",
  hours: ["평일 운영시간 · 지점 확인 필요", "주말 운영시간 · 지점 확인 필요", "상담 및 예약은 전화 문의"],
  programs: [
    { title: "언어치료", summary: "언어 이해와 표현, 의사소통 능력 발달을 지원합니다." },
    { title: "음악치료", summary: "음악적 상호작용을 통해 정서와 표현을 확장합니다." },
    { title: "미술치료", summary: "미술 매체를 활용해 마음과 관계를 이해합니다." },
    { title: "인지치료", summary: "인지 기능과 문제 해결 경험을 단계적으로 넓힙니다." },
    { title: "검사 프로그램", summary: "지능·발달·심리 등 필요한 평가를 안내합니다." },
    { title: "상담 프로그램", summary: "보호자 상담과 양육 코칭을 포함한 상담을 제공합니다." }
  ],
  therapists: [
    { name: "치료사 정보 준비 중", role: "GANGNAM TEAM", specialties: ["실제 강남 본점 치료사 정보로 교체"] }
  ],
  events: [
    { title: "강남 본점 이벤트", label: "GANGNAM", period: "지점별 관리", summary: "모집 프로그램과 지점 소식을 이 영역에서 독립적으로 운영합니다." }
  ],
  gallery: ["/branch/space-1.webp", "/branch/space-2.webp", "/branch/space-3.webp"],
  mapLinks: {}
};
