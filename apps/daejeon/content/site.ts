import type { BranchSiteConfig } from "@harmony/ui";

export const daejeonSite: BranchSiteConfig = {
  code: "daejeon",
  name: "대전 유성점",
  englishName: "DAEJEON YUSEONG",
  heroImage: "/branch/hero.webp",
  heroKicker: "HARMONY DAEJEON YUSEONG",
  heroTitle: "강남 본점의 임상 경험을\n대전에서도 이어갑니다.",
  heroDescription: "2026년 6월 문을 연 대전 유성점은 평가와 치료, 보호자 상담을 한 흐름으로 연결해 개개인에게 맞는 치료를 제공합니다.",
  introTitle: "편안한 공간에서\n체계적인 치료를 이어갑니다.",
  introBody: "강남 본점에서 쌓아온 치료 경험과 프로그램을 바탕으로 음악·언어·미술·인지치료와 사회성 프로그램, 언어발달·웩슬러·심리검사를 운영합니다. 석·박사급 전문 치료진이 평가 결과와 임상 경험을 토대로 치료 방향을 세우고 보호자와 발달 과정을 공유합니다.",
  phone: "0502-5554-3652",
  address: "대전 유성구 덕명로97번길 6-20 수호빌딩 1층, 102호",
  programs: [
    { title: "음악치료", summary: "음악 활동을 통해 신체·인지·언어·사회성 기능의 발달을 촉진합니다." },
    { title: "언어치료", summary: "언어 이해와 표현, 의사소통 능력의 발달을 평가하고 중재합니다." },
    { title: "미술치료", summary: "미술 활동을 통해 정서와 경험을 표현하고 심리적 안정과 성장을 돕습니다." },
    { title: "인지치료", summary: "주의집중·기억·사고와 학습전략을 바탕으로 인지 및 학습 기능을 지원합니다." },
    { title: "피어스 사회성 프로그램", summary: "또래 관계와 사회적 상호작용에 필요한 기술을 실제적인 활동을 통해 연습합니다." },
    { title: "언어발달검사", summary: "현재 언어 발달 수준과 강점·어려움을 구체적으로 확인합니다." },
    { title: "웩슬러 지능검사", summary: "연령에 맞는 웩슬러 검사를 통해 인지영역별 강점과 특성을 평가합니다." },
    { title: "심리검사", summary: "정서·성격·적응 수준을 살펴 상담과 치료 계획 수립에 활용합니다." }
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
      name: "김은정",
      role: "언어재활사",
      specialties: ["언어치료", "문해력", "언어발달검사", "청능"],
      credentials: [
        "대구대학교 일반대학원 재활과학과 언어치료 석사",
        "대구대학교 일반대학원 재활과학과 언어치료 박사",
        "전 구미대학교 출강",
        "언어재활사 1급 · 보건복지부",
        "청능사 · 특수아동지도사"
      ]
    },
    {
      name: "송주현",
      role: "임상심리사",
      specialties: ["풀배터리검사", "웩슬러 지능검사", "심리·발달검사"],
      credentials: [
        "대구대학교 재활심리학 학사",
        "대구대학교 대학원 재활심리학 석사",
        "정신건강임상심리사 2급 · 보건복지부",
        "임상심리사 1급",
        "청소년상담사 3급"
      ]
    },
    {
      name: "정보배",
      role: "임상심리사",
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
      name: "이은봉",
      role: "미술치료사",
      specialties: ["미술치료", "예술심리상담", "학습 클리닉"],
      credentials: [
        "대전대학교 보건의료대학원 예술치료학과 미술치료 석사",
        "대전대학교 대학원 뷰티건강관리학과 대체의학 박사",
        "전 대전대학교 보건의료대학원 교수",
        "통합예술심리상담전문가",
        "미술재활심리상담전문가 · 학습 클리닉 전문가"
      ]
    },
    {
      name: "송현정",
      role: "놀이치료사",
      specialties: ["놀이치료", "심리상담", "아동·청소년 지원"],
      credentials: [
        "대전대학교 아동교육상담학과 놀이심리재활전공 학사",
        "놀이심리재활사 · 보건복지부",
        "사회복지사 2급 · 보건복지부",
        "심리상담사 1급",
        "학교폭력예방상담사"
      ]
    }
  ],
  notices: [],
  events: [],
  spaces: [
    {
      image: "/branch/space-1.webp",
      title: "상담실",
      description: "어려움과 강점을 함께 살펴보고 앞으로의 치료 방향을 계획하는 공간입니다."
    },
    {
      image: "/branch/space-2.webp",
      title: "검사실",
      description: "독립된 공간에서 집중도 높고 정확한 평가가 이루어질 수 있도록 구성했습니다."
    },
    {
      image: "/branch/space-3.webp",
      title: "치료실",
      description: "각 치료의 목적과 특성에 맞게 구성해 안정적으로 치료에 참여할 수 있도록 준비했습니다."
    },
    {
      image: "/branch/hero.webp",
      title: "센터 전경",
      description: "대전 유성점의 실제 공간을 함께 확인할 수 있습니다."
    }
  ],
  mapPreviewImage: "/branch/map-preview.webp",
  mapLinks: {
    kakao: "https://map.kakao.com/link/map/36.3565961903524,127.310066866308"
  },
  businessInfo: null
};
