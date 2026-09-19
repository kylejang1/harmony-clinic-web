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
  body: "하모니 클리닉은 지능·발달·심리검사 등 평가와 언어·놀이·음악·미술·인지학습·감각통합·상담 프로그램을 함께 살펴 개개인에게 맞는 치료 계획을 세웁니다. 초기 상담과 진단평가 후 1:1 또는 그룹 세션을 진행하며, 어려움의 개선뿐 아니라 각자의 강점과 가능성을 발견해 일상에서 조화롭게 성장하도록 돕습니다."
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
    description: "미국과 한국에서 쌓은 15년의 임상 경험을 바탕으로 통합 평가와 맞춤 치료를 제공하는 강남 본점",
    href: "/gangnam",
    image: "/centers/gangnam.webp"
  },
  {
    slug: "daejeon",
    name: "대전 유성점",
    englishName: "DAEJEON YUSEONG",
    description: "강남 본점의 치료 경험과 프로그램을 바탕으로 2026년 6월 문을 연 대전 유성점",
    href: "/daejeon",
    image: "/centers/daejeon.webp"
  }
];
