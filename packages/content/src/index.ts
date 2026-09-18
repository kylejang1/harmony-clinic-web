export type BrandProgram = {
  slug: string;
  title: string;
  english: string;
  summary: string;
  category: "therapy" | "assessment" | "special";
};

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
  address: "서울 강남구 역삼로 310, 한솔필리아 2층9호",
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
  body: "하모니클리닉은, 아동이 지닌 강점과 약점을 파악하는 지능검사, 발달검사, 심리검사를 실시하고 있으며, 아이들의 균형적인 발달을 도와주는 음악치료, 언어치료, 미술치료, 인지치료, 감각통합, 심리상담의 치료프로그램을 제공합니다. 아이들과 부모님에게 행복과 기쁨을 드리는 하모니 아동·청소년 발달클리닉입니다!"
};

export const legacyProgramGroups = [
  {
    slug: "therapy",
    title: "치료/상담 프로그램",
    description: "하모니 클리닉은 최고의 교구와 교재를 사용합니다!",
    items: [
      "개별 프로그램 (1:1 Session)",
      "그룹 프로그램 (Group Session)",
      "영어 프로그램 (In English)",
      "온라인 프로그램 (Telehealth)"
    ]
  },
  {
    slug: "assessment",
    title: "검사 프로그램",
    description: "아동이 지닌 강점과 약점을 파악하고 현재의 발달과 심리 상태를 이해하기 위한 검사 프로그램입니다.",
    items: ["지능검사", "발달검사", "심리검사", "풀배터리검사", "언어발달 진단 검사"]
  }
] as const;

export const therapyProcess = [
  "상담 및 문의",
  "초기 상담·평가",
  "검사 결과 및 현재 상태 확인",
  "치료·상담 프로그램 진행",
  "경과 공유 및 부모 상담"
] as const;

export const brandPrograms: BrandProgram[] = [
  { slug: "language", title: "언어치료", english: "Communication", summary: "언어 이해와 표현, 의사소통 발달을 돕는 치료 프로그램입니다.", category: "therapy" },
  { slug: "music", title: "음악치료", english: "Music", summary: "음악을 매개로 정서, 표현, 상호작용과 발달을 지원합니다.", category: "therapy" },
  { slug: "art", title: "미술치료", english: "Art", summary: "미술 매체를 활용해 정서 표현과 관계 형성을 돕습니다.", category: "therapy" },
  { slug: "cognitive", title: "인지치료", english: "Cognitive", summary: "인지 기능과 학습에 필요한 기초 능력의 발달을 지원합니다.", category: "therapy" },
  { slug: "sensory", title: "감각통합", english: "Sensory Integration", summary: "감각 처리와 일상 적응을 돕는 치료 프로그램입니다.", category: "therapy" },
  { slug: "play", title: "심리상담·놀이치료", english: "Counseling & Play", summary: "상담과 놀이를 통해 정서와 관계의 어려움을 함께 살펴봅니다.", category: "therapy" },
  { slug: "intelligence", title: "지능검사", english: "Intelligence Assessment", summary: "인지적 강점과 도움이 필요한 영역을 객관적으로 살펴봅니다.", category: "assessment" },
  { slug: "development", title: "발달검사", english: "Development Assessment", summary: "현재 발달 수준과 영역별 특성을 확인합니다.", category: "assessment" },
  { slug: "psychology", title: "심리검사", english: "Psychological Assessment", summary: "정서와 행동, 적응 상태를 종합적으로 평가합니다.", category: "assessment" },
  { slug: "full-battery", title: "풀배터리검사", english: "Full Battery", summary: "여러 평가 도구를 통해 아동·청소년을 종합적으로 이해합니다.", category: "assessment" },
  { slug: "language-assessment", title: "언어발달 진단 검사", english: "Language Assessment", summary: "언어 이해·표현과 의사소통 발달을 세부적으로 평가합니다.", category: "assessment" },
  { slug: "group", title: "그룹 프로그램", english: "Group Session", summary: "또래와 함께하는 그룹 세션을 운영합니다.", category: "special" },
  { slug: "english", title: "영어 프로그램", english: "In English", summary: "영어로 진행하는 치료·상담 프로그램을 제공합니다.", category: "special" },
  { slug: "online", title: "온라인 프로그램", english: "Telehealth", summary: "상황에 따라 온라인으로 진행하는 프로그램을 제공합니다.", category: "special" }
];

export const centers: CenterSummary[] = [
  {
    slug: "gangnam",
    name: "강남 본점",
    englishName: "GANGNAM",
    description: "아이의 가능성이 더 넓어지는 곳",
    href: "/gangnam",
    image: "/centers/gangnam.webp"
  },
  {
    slug: "daejeon",
    name: "대전 유성점",
    englishName: "DAEJEON YUSEONG",
    description: "아이의 오늘이 더 밝아지는 곳",
    href: "/daejeon",
    image: "/centers/daejeon.webp"
  }
];
