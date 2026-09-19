import type { BranchSiteConfig } from "@harmony/ui";

export const gangnamSite: BranchSiteConfig = {
  code: "gangnam",
  name: "강남 본점",
  englishName: "GANGNAM",
  heroImage: "/branch/hero.webp",
  heroKicker: "HARMONY GANGNAM",
  heroTitle: "15년의 임상 경험으로\n각자의 강점과 가능성을 봅니다.",
  heroDescription: "미국과 한국에서 쌓은 임상 경험을 바탕으로 정확한 평가부터 개별 치료 계획까지 통합적으로 설계합니다.",
  introTitle: "진단명이 아닌\n한 사람의 고유함에서 시작합니다.",
  introBody: "언어·놀이·음악·미술·인지·정서·사회성을 함께 살펴 개개인의 특성과 목표에 맞는 치료 계획을 세웁니다. 어려움의 개선뿐 아니라 강점과 가능성을 발견해 가정·학교·사회와 일상에서 조화롭게 성장하도록 돕습니다.",
  phone: "02-2088-1582",
  address: "서울 강남구 역삼로 310, 한솔필리아 2층 9호",
  programs: [
    { title: "인지학습치료", summary: "집중력·기억력·사고력과 학습전략을 통해 전반적인 학습능력 향상을 돕습니다." },
    { title: "감각통합치료·작업치료", summary: "대근육·소근육·감각·지각·인지기능을 향상시키고 적응반응을 이끌어냅니다." },
    { title: "음악치료", summary: "음악 활동을 통해 신체·인지·언어·사회성 기능의 발달을 촉진합니다." },
    { title: "미술치료", summary: "미술 활동으로 내적 경험을 표현하고 심리적 어려움과 불안을 완화하도록 돕습니다." },
    { title: "언어치료", summary: "수용언어·표현언어를 평가하고 언어기능과 의사소통 능력의 발달을 돕습니다." },
    { title: "놀이치료", summary: "놀이 활동을 통해 정서적 갈등을 표현하고 스스로 문제를 극복하도록 돕습니다." },
    { title: "심리상담", summary: "아동·청소년·부모·성인 상담을 상황과 목표에 맞춰 진행합니다." },
    { title: "검사 프로그램", summary: "지능·발달·심리·풀배터리·언어발달 검사를 통해 현재 상태를 구체적으로 살펴봅니다." }
  ],
  therapists: [
    {
      name: "김지현",
      role: "언어재활사",
      specialties: ["언어치료", "문해력", "언어발달검사"],
      credentials: [
        "서울대학교병원 언어재활사",
        "건국대학교병원 재활의학과 언어재활사",
        "제주대학교병원 재활의학과 언어재활사",
        "언어재활사 1급 · 보건복지부",
        "보육교사 3급 · 보건복지부"
      ]
    },
    {
      name: "박은화",
      role: "언어재활사",
      specialties: ["언어치료", "청능재활", "언어발달검사"],
      credentials: [
        "한림국제대학대학원 청각언어치료학 석사",
        "언어재활사 · 보건복지부",
        "청각언어센터 청각언어치료사",
        "아동심리상담센터 청각언어치료사"
      ]
    },
    {
      name: "이정민",
      role: "상담·미술치료사",
      specialties: ["아동·청소년 심리상담", "부모 상담·양육코칭", "심리·적성검사", "미술치료"],
      credentials: [
        "이화여자대학교 대학원 상담심리학 박사과정",
        "이화여자대학교 대학원 심리학 석사",
        "치유상담대학원 상담학 석사",
        "청소년상담사 1급 · 여성가족부",
        "하남시청소년상담복지센터 외래강사"
      ]
    },
    {
      name: "송은희",
      role: "상담·임상심리",
      specialties: ["청소년·성인 심리상담", "심리검사", "웩슬러 지능검사", "풀배터리검사"],
      credentials: [
        "동국대학교 상담심리학 석사",
        "동국대학교 교육심리학 박사과정",
        "임상심리사 2급",
        "청소년상담사 2급",
        "상담심리사 2급"
      ]
    },
    {
      name: "김예은",
      role: "심리상담·검사",
      specialties: ["심리·정서검사", "진로검사", "학습검사", "심리상담"],
      credentials: [
        "건국대학교 교육학과 상담심리 석사",
        "상명대학교 학생상담센터 상담원",
        "임상심리사 2급",
        "청소년상담사 2급",
        "U&I 학습검사 · MCI 진로탐색검사 · MBTI 검사"
      ]
    },
    {
      name: "김수연",
      role: "작업치료사",
      specialties: ["작업치료", "감각통합", "인지치료", "섭식 지원"],
      credentials: [
        "University of South Australia 작업치료학과",
        "University of Tasmania 헬스사이언스학과",
        "호주 작업치료사 면허 · AHPRA",
        "한국 작업치료사 면허 · 보건복지부",
        "호주 아동·청소년 작업치료 임상 경력"
      ]
    },
    {
      name: "승지담",
      role: "미술심리치료사",
      specialties: ["미술치료", "미술심리치료", "정서 지원"],
      credentials: [
        "Chelsea College of Art London, BA Fine Art",
        "Goldsmiths University of London, MA Art Psychotherapy",
        "영국 HCPC 등록 미술심리치료사",
        "British Art Therapy Association 정회원"
      ]
    },
    {
      name: "권규원",
      role: "미술치료사",
      specialties: ["아동·청소년 미술치료", "집단미술치료", "예술심리상담"],
      credentials: [
        "건국대학교 대학원 문학·예술치료학 석사",
        "건국대학교 대학원 문학·예술치료학 박사과정",
        "반포잠원교육지원센터 중학생 집단미술치료",
        "신촌세브란스 재활심리실 아동 미술치료",
        "예술심리상담사 2급 · 미술심리상담사 2급"
      ]
    },
    {
      name: "김미희",
      role: "임상심리·검사",
      specialties: ["풀배터리검사", "웩슬러 지능검사", "심리·발달검사"],
      credentials: [
        "명지대학교 사회교육대학원 아동심리학과 석사",
        "임상심리사 1급",
        "사회복지사 1급",
        "놀이치료사 · 명지대학교 총장 인증",
        "청소년상담사 2급"
      ]
    },
    {
      name: "정보배",
      role: "임상심리·검사",
      specialties: ["풀배터리검사", "웩슬러 지능검사", "심리·발달검사", "인지학습"],
      credentials: [
        "연세대학교 교육학 석박사통합과정",
        "연세대학교 문헌정보학 학사 · 교육학 전공",
        "청소년상담사 2급",
        "임상심리사 2급",
        "인지학습심리상담사"
      ]
    },
    {
      name: "김윤옥",
      role: "임상심리·검사",
      specialties: ["풀배터리검사", "웩슬러 지능검사", "심리·발달검사"],
      credentials: [
        "명지대학교 사회교육대학원 아동심리치료학 석사",
        "임상심리사 1급",
        "청소년상담사 2급"
      ]
    },
    {
      name: "김인율",
      role: "임상심리·검사",
      specialties: ["풀배터리검사", "웩슬러 지능검사", "심리·발달검사"],
      credentials: [
        "성균관대학교 대학원 교육학 석사",
        "임상심리사 2급",
        "청소년상담사 2급",
        "컬러리스트"
      ]
    }
  ],
  notices: [],
  events: [],
  spaces: [
    {
      image: "/branch/space-1.webp",
      title: "미술치료실",
      description: "다양한 미술 매체를 활용한 개별 미술치료가 진행되는 공간입니다."
    },
    {
      image: "/branch/space-2.webp",
      title: "검사실",
      description: "웩슬러 지능검사, 학습·진로검사, 언어발달검사, 심리검사 등이 진행됩니다."
    },
    {
      image: "/branch/space-3.webp",
      title: "음악치료실",
      description: "악기와 음악 활동을 활용한 음악치료 세션이 진행되는 공간입니다."
    },
    {
      image: "/branch/hero.webp",
      title: "센터 전경",
      description: "강남 본점의 실제 공간을 함께 확인할 수 있습니다."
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
