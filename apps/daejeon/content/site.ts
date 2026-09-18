import type { BranchSiteConfig } from "@harmony/ui";

export const daejeonSite: BranchSiteConfig = {
  code: "daejeon",
  name: "대전 유성점",
  englishName: "DAEJEON YUSEONG",
  heroImage: "/branch/hero.webp",
  heroKicker: "HARMONY DAEJEON YUSEONG",
  heroTitle: "가까운 곳에서,\n더 특별한 만남.",
  heroDescription: "대전 유성점의 프로그램, 치료사, 이벤트와 방문 정보를 지점 단위로 운영합니다.",
  introTitle: "지역과 연결되는\n하모니 대전 유성점",
  introBody: "대전 유성점은 지역의 가족과 기관에 가까운 치료·상담 환경을 제공합니다. 강남 본점과 UI 체계는 공유하되 이벤트, 치료사, 프로그램, 운영시간과 공간 정보는 완전히 별도로 관리합니다.",
  phone: "지점 전화번호 확인 필요",
  address: "대전 유성점 주소 확인 필요",
  hours: ["운영시간 · 대전 유성점 정보로 교체", "상담시간 · 대전 유성점 정보로 교체"],
  programs: [
    { title: "언어치료", summary: "대전 유성점에서 운영하는 언어치료 프로그램입니다." },
    { title: "음악치료", summary: "대전 유성점의 음악치료 운영 정보를 관리합니다." },
    { title: "인지치료", summary: "지점별 운영 여부와 상세 설명을 독립적으로 수정할 수 있습니다." },
    { title: "검사 프로그램", summary: "대전에서 제공하는 검사 항목만 선택해 노출합니다." }
  ],
  therapists: [
    { name: "치료사 정보 준비 중", role: "DAEJEON TEAM", specialties: ["실제 대전 유성점 치료사 정보로 교체"] }
  ],
  events: [
    { title: "대전 유성점 이벤트", label: "DAEJEON", period: "지점별 관리", summary: "대전 지역의 모집, 협약, 행사 소식을 강남과 독립적으로 관리합니다." }
  ],
  gallery: ["/branch/space-1.webp", "/branch/space-2.webp", "/branch/space-3.webp", "/branch/space-4.webp"],
  mapLinks: {}
};
