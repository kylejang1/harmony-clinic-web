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

export const brandPrograms: BrandProgram[] = [
  { slug: "language", title: "언어치료", english: "Communication", summary: "언어 이해와 표현, 의사소통 능력의 발달을 돕습니다.", category: "therapy" },
  { slug: "music", title: "음악치료", english: "Music", summary: "소리와 리듬을 통해 감정과 표현의 가능성을 넓힙니다.", category: "therapy" },
  { slug: "art", title: "미술치료", english: "Art", summary: "자유로운 표현을 통해 마음을 이해하고 관계를 확장합니다.", category: "therapy" },
  { slug: "cognitive", title: "인지치료", english: "Cognitive", summary: "생각하고 해결하는 힘을 각자의 속도에 맞춰 키웁니다.", category: "therapy" },
  { slug: "sensory", title: "감각통합·작업치료", english: "Sensory & OT", summary: "일상 기능과 감각 조절, 신체 사용을 돕습니다.", category: "therapy" },
  { slug: "play", title: "놀이·심리상담", english: "Play & Counseling", summary: "놀이와 상담을 통해 정서와 관계의 어려움을 다룹니다.", category: "therapy" },
  { slug: "intelligence", title: "지능검사", english: "Intelligence Assessment", summary: "인지적 강점과 도움이 필요한 영역을 객관적으로 살펴봅니다.", category: "assessment" },
  { slug: "development", title: "발달검사", english: "Development Assessment", summary: "현재 발달 수준과 영역별 특성을 확인합니다.", category: "assessment" },
  { slug: "psychology", title: "심리검사", english: "Psychological Assessment", summary: "정서와 행동, 적응 상태를 종합적으로 평가합니다.", category: "assessment" },
  { slug: "full-battery", title: "풀배터리검사", english: "Full Battery", summary: "여러 평가 도구를 통해 아동·청소년을 종합적으로 이해합니다.", category: "assessment" },
  { slug: "language-assessment", title: "언어발달 진단검사", english: "Language Assessment", summary: "언어 이해·표현과 의사소통 발달을 세부적으로 평가합니다.", category: "assessment" },
  { slug: "group", title: "그룹 프로그램", english: "Group Program", summary: "또래와의 상호작용과 사회적 경험을 실제 상황에서 연습합니다.", category: "special" },
  { slug: "english", title: "영어 프로그램", english: "In English", summary: "영어 사용 환경에서 치료와 상담이 필요한 가족을 지원합니다.", category: "special" },
  { slug: "online", title: "온라인 프로그램", english: "Telehealth", summary: "상황에 따라 비대면 상담·코칭을 제공합니다.", category: "special" }
];

export const centers: CenterSummary[] = [
  {
    slug: "gangnam",
    name: "강남 본점",
    englishName: "GANGNAM",
    description: "아이의 가능성이 더 넓어지는 곳",
    href: "https://gangnam.harmonyclinic.kr",
    image: "/centers/gangnam.webp"
  },
  {
    slug: "daejeon",
    name: "대전 유성점",
    englishName: "DAEJEON YUSEONG",
    description: "아이의 오늘이 더 밝아지는 곳",
    href: "https://daejeon.harmonyclinic.kr",
    image: "/centers/daejeon.webp"
  }
];
