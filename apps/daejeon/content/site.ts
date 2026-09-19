import type { BranchSiteConfig } from "@harmony/ui";

export const daejeonSite: BranchSiteConfig = {
  code: "daejeon",
  name: "대전 유성점",
  englishName: "DAEJEON YUSEONG",
  heroImage: "/branch/hero.webp",
  heroKicker: "HARMONY DAEJEON YUSEONG",
  heroTitle: "가까운 곳에서,\n더 특별한 만남.",
  heroDescription: "하모니 대전 유성점입니다.",
  introTitle: "대전 유성점의 내용은\n지점별로 독립 관리합니다.",
  introBody: "대전 유성점은 하모니의 공통 치료 철학과 디자인 체계를 공유하면서 프로그램, 치료사, 이벤트와 방문 정보를 지점별로 독립 운영합니다.",
  phone: "0502-5554-3652",
  address: "대전 유성구 덕명로97번길 6-20 수호빌딩 1층, 102호",
  programs: [],
  therapists: [
    {
      name: "샘플 치료사 A",
      role: "음악치료사",
      specialties: ["음악치료", "발달 지원", "사회성 그룹"],
      credentials: ["음악치료 관련 전공 (샘플)", "임상 수련 과정 이수 (샘플)", "개별·그룹 세션 경험 (샘플)"],
      isPlaceholder: true
    },
    {
      name: "샘플 치료사 B",
      role: "인지학습치료사",
      specialties: ["인지학습", "주의집중", "학습전략"],
      credentials: ["인지·교육 관련 전공 (샘플)", "학습지원 프로그램 운영 (샘플)", "아동 인지훈련 경험 (샘플)"],
      isPlaceholder: true
    },
    {
      name: "샘플 치료사 C",
      role: "미술·놀이치료사",
      specialties: ["미술치료", "놀이치료", "정서 지원"],
      credentials: ["미술·상담 관련 전공 (샘플)", "아동 놀이치료 수련 (샘플)", "정서지원 프로그램 경험 (샘플)"],
      isPlaceholder: true
    }
  ],
  notices: [],
  events: [],
  spaces: [
    {
      image: "/branch/hero.webp",
      title: "상담·안내 공간",
      description: "초기 상담과 치료 계획을 안내하고 보호자와 충분히 대화할 수 있는 공간입니다."
    },
    {
      image: "/branch/space-1.webp",
      title: "개별 치료실",
      description: "주변 자극을 줄이고 개별 세션에 집중할 수 있도록 독립적으로 구성했습니다."
    },
    {
      image: "/branch/space-2.webp",
      title: "활동 치료실",
      description: "음악·미술·놀이 등 다양한 치료 활동을 유연하게 진행할 수 있는 공간입니다."
    },
    {
      image: "/branch/space-3.webp",
      title: "대기 공간",
      description: "아동과 보호자가 세션 전후 편안하게 머물 수 있도록 준비한 공용 공간입니다."
    }
  ],
  mapPreviewImage: "/branch/map-preview.webp",
  mapLinks: {
    kakao: "https://map.kakao.com/link/map/36.3565961903524,127.310066866308"
  },
  businessInfo: null
};
