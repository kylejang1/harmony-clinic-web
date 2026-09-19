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
  therapists: [
    {
      name: "샘플 치료사 A",
      role: "음악치료사",
      specialties: ["아동·청소년 음악치료", "사회성 그룹", "정서 지원"],
      credentials: ["음악치료 전공 석사 과정 (샘플)", "임상 음악치료 수련 (샘플)", "아동·청소년 세션 경험 (샘플)"],
      isPlaceholder: true
    },
    {
      name: "샘플 치료사 B",
      role: "언어재활사",
      specialties: ["언어발달", "조음·유창성", "부모 코칭"],
      credentials: ["언어재활 관련 전공 (샘플)", "언어발달 평가 및 중재 경험 (샘플)", "개별 언어치료 세션 운영 (샘플)"],
      isPlaceholder: true
    },
    {
      name: "샘플 치료사 C",
      role: "놀이·상담치료사",
      specialties: ["놀이치료", "정서·행동 지원", "부모 상담"],
      credentials: ["상담심리 관련 전공 (샘플)", "놀이치료 임상 수련 (샘플)", "아동·청소년 상담 경험 (샘플)"],
      isPlaceholder: true
    }
  ],
  notices: [],
  events: [],
  spaces: [
    {
      image: "/branch/hero.webp",
      title: "상담·안내 공간",
      description: "초기 상담과 보호자 상담을 편안하게 진행하고 치료 계획을 안내하는 공간입니다."
    },
    {
      image: "/branch/space-1.webp",
      title: "음악치료실",
      description: "악기와 음악 매체를 활용한 개별·그룹 세션을 진행할 수 있도록 구성했습니다."
    },
    {
      image: "/branch/space-2.webp",
      title: "놀이·미술치료실",
      description: "놀이와 미술 활동에 집중할 수 있도록 안정감 있는 개별 치료 환경을 제공합니다."
    },
    {
      image: "/branch/space-3.webp",
      title: "대기 공간",
      description: "아동과 보호자가 세션 전후 편안하게 머물 수 있도록 준비한 공용 공간입니다."
    }
  ],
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
