export * from "./program-content";

export type CenterSummary = {
  slug: string;
  name: string;
  englishName: string;
  description: string;
  href: string;
  image: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export const brandContact = {
  businessName: "하모니아동발달클리닉",
  representative: "배지예",
  address: "서울 강남구 역삼로 310, 한솔필리아 2층 9호",
  phone: "02-2088-1582",
  email: "admin@harmonyclinic.kr",
  businessRegistrationNumber: "447-17-01512",
  socials: [
    { label: "NAVER BLOG", href: "https://blog.naver.com/harmonyclinic" },
    { label: "INSTAGRAM", href: "https://www.instagram.com/harmonyclinic2022" },
    { label: "YOUTUBE", href: "https://www.youtube.com/@HarmonyClinic1" },
    { label: "KAKAO", href: "https://pf.kakao.com/_Tajxfb" }
  ] satisfies SocialLink[]
};

export const brandStory = {
  title: "하모니 클리닉",
  body: "하모니 아동·청소년 발달클리닉은 아이들의 발달과 성장을 위한 전문치료 교육기관입니다. 지능검사·발달검사·심리검사 등의 진단 프로그램과 음악치료·언어치료·미술치료·인지학습치료·감각통합·심리상담 프로그램을 제공하며, 초기 상담과 진단평가 후 개개인의 필요에 맞춘 1:1 또는 그룹 세션을 진행합니다. 우리 아이들이 세상과 조화롭게 어울리며 살아갈 수 있도록 함께합니다."
};

export const legacyProgramGroups = [
  {
    slug: "therapy",
    title: "치료/상담 프로그램",
    description: "개별 프로그램을 중심으로 그룹·영어·온라인 프로그램까지 운영합니다.",
    items: ["개별 프로그램 (1:1 Session)", "그룹 프로그램 (Group Session)", "영어 프로그램 (In English)", "온라인 프로그램 (Telehealth)"]
  },
  {
    slug: "assessment",
    title: "검사 프로그램",
    description: "지능·발달·심리·풀배터리·언어발달 진단 검사를 통해 현재의 강점과 어려움을 구체적으로 살펴봅니다.",
    items: ["지능검사", "발달검사", "심리검사", "풀배터리검사", "언어발달 진단 검사"]
  }
] as const;

export const centers: CenterSummary[] = [
  {
    slug: "gangnam",
    name: "강남 본점",
    englishName: "GANGNAM",
    description: "하모니의 기존 프로그램과 방문 정보를 이어가는 본점",
    href: "/gangnam",
    image: "/centers/gangnam.webp"
  },
  {
    slug: "daejeon",
    name: "대전 유성점",
    englishName: "DAEJEON YUSEONG",
    description: "지점별 프로그램·치료사·이벤트를 독립적으로 운영하는 센터",
    href: "/daejeon",
    image: "/centers/daejeon.webp"
  }
];