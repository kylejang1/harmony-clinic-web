export type ProgramCategory = "therapy" | "assessment" | "special";

export type ProgramDetailSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

export type BrandProgram = {
  slug: string;
  title: string;
  english: string;
  summary: string;
  category: ProgramCategory;
  detail?: ProgramDetailSection[];
  source?: string;
};

export type TherapyProcessStep = {
  title: string;
  description: string;
};

export const brandPrograms: BrandProgram[] = [
  {
    slug: "cognitive",
    title: "인지학습치료",
    english: "Cognition-Learning Therapy",
    summary: "집중력·기억력·사고력과 다양한 학습전략을 통해 전반적인 학습능력을 촉진합니다.",
    category: "therapy",
    detail: [
      { title: "프로그램 안내", paragraphs: ["발달지연이나 환경적인 결함으로 인해 경험이 부족한 아동을 대상으로 학습이 수월할 수 있도록 인지발달을 촉진하는 프로그램입니다. 집중력 및 기억력, 사고력, 언어적 표현력과 다양한 학습전략 습득을 통해 전반적인 학습능력을 촉진합니다."] },
      { title: "효과", items: ["시각적·청각적 주의 집중력", "기억 전략", "효과적인 읽기 및 필기 전략", "어휘 유창성 향상", "문장력 향상", "언어적 사고력 및 표현력 향상", "수학적 사고력 향상(유아)"] },
      { title: "대상", items: ["경계선 지능 및 발달지연·장애로 전반적인 학업능력 향상이 필요한 아동", "평균 또는 그 이상의 지능이지만 학습전략이 부족하고 학업성취가 떨어지는 아동", "집중력이 부족하거나 과제 처리 속도가 저하되는 아동"] }
    ]
  },
  {
    slug: "sensory",
    title: "감각통합치료·작업치료",
    english: "Occupational Therapy",
    summary: "대근육·소근육·감각·지각·인지기능을 향상시키고 적응반응을 이끌어냅니다.",
    category: "therapy",
    detail: [
      { title: "프로그램 안내", paragraphs: ["대근육, 소근육, 감각, 지각, 인지기능을 향상시키고 다양한 감각의 조직화를 촉진하여 적응반응을 이끌어내는 치료입니다."] },
      { title: "효과", items: ["자기조절 능력 증진", "일상생활 및 학습 능력 향상", "실행 능력 증진"] },
      { title: "대상", items: ["필압이 약하고 필체가 불안정한 아동", "소근육 힘이 부족한 아동", "글씨를 쓸 때 좌우 또는 상하 반전을 혼동하는 아동", "읽기 학습에 어려움이 있는 아동", "옷 입기, 밥 먹기, 세수하기 등 일상 활동의 가정지도가 어려운 아동"] }
    ]
  },
  {
    slug: "music",
    title: "음악치료",
    english: "Music Therapy",
    summary: "음악 활동을 통해 신체적·인지적·언어적·사회성 기능의 발달을 촉진합니다.",
    category: "therapy",
    detail: [
      { title: "프로그램 안내", paragraphs: ["아동이 음악 활동에 적극적으로 참여함으로써 신체적, 인지적, 언어적, 사회성 기능의 향상을 촉진시키는 프로그램입니다."] },
      { title: "효과", items: ["악기 연주를 통한 소근육·대근육 발달", "즉흥연주를 통한 내면 표현", "합주를 통한 사회성 향상", "노래 부르기를 통한 언어적·정서적 발달 촉진", "음악에 맞춰 움직이며 인지기능·신체기능 향상"] },
      { title: "대상", items: ["주의력 결핍 과다행동장애(ADHD) 아동", "자폐성 아동(ASD)", "전반적인 향상이 필요하고 특히 음악에 반응하는 아동", "말로 감정이나 경험을 표현하기 어려운 아동"] }
    ]
  },
  {
    slug: "art",
    title: "미술치료",
    english: "Art Therapy",
    summary: "미술 활동으로 내적 문제를 표현하고 심리적 어려움과 불안을 완화하도록 돕습니다.",
    category: "therapy",
    detail: [
      { title: "프로그램 안내", paragraphs: ["미술 활동을 통해 아동의 내적 문제를 표현하고 심리적인 어려움을 완화시키는 프로그램입니다.", "언어로 표현하기 힘든 느낌, 경험, 생각을 다양한 미술 활동으로 전달하도록 하며 불안 감소와 감정 정화를 돕습니다."] },
      { title: "효과", items: ["이미지를 사용하여 무의식적 갈등을 객관적으로 이해", "비언어적·감각적 재료를 통한 신체적·인지적·정서적 발달 촉진", "긴장·불안 감소 및 안도감 향상", "자아 성장 촉진", "손 기능 향상", "결과물을 통해 치료와 변화의 순간 보존"] },
      { title: "대상", items: ["말로 감정이나 경험을 표현하기 어려운 아동", "스트레스 증후군, 불안, 적응의 어려움을 겪는 아동", "분리불안 아동", "ADHD 아동", "ASD 아동"] }
    ],
    source: "서울대학교병원 의학정보"
  },
  {
    slug: "language",
    title: "언어치료",
    english: "Speech Therapy",
    summary: "수용언어·표현언어의 원인과 증상을 진단하고 언어기능과 의사소통 능력을 증진합니다.",
    category: "therapy",
    detail: [
      { title: "프로그램 안내", paragraphs: ["여러 요인으로 인해 의사소통에 불편함이 있는 아동의 수용언어·표현언어 원인과 증상을 진단하고 언어기능을 증진하는 치료 프로그램입니다."] },
      { title: "효과", items: ["언어 이해 능력 향상", "의사전달력 향상", "발음 및 말더듬 증상 호전", "조기치료 효과 향상"] },
      { title: "대상", items: ["발음이 부정확한 아동", "말더듬이 있는 아동", "실어증이 있는 아동", "언어발달 지체 아동(이해 및 표현)", "ASD 아동", "또래보다 말이 6개월~1년 정도 늦은 아동", "언어 이해·표현에 어려움이 있고 가정·학교 도움만으로 충분하지 않은 아동"] }
    ],
    source: "상담학사전"
  },
  {
    slug: "play",
    title: "놀이치료",
    english: "Play Therapy",
    summary: "다양한 놀이 활동을 통해 아동이 스스로 문제를 극복하고 잠재된 가능성을 넓히도록 돕습니다.",
    category: "therapy",
    detail: [
      { title: "프로그램 안내", paragraphs: ["다양한 놀이 활동을 통해 아동이 스스로 자신의 문제를 극복하고 잠재된 가능성을 극대화하도록 돕는 프로그램입니다."] },
      { title: "효과", items: ["놀이를 통한 내적 긴장·불안·두려움 등 정서적 갈등 해소", "안정감·신뢰감 습득", "문제행동의 성장 및 해결"] },
      { title: "대상", items: ["정서적·행동적 어려움이 있는 아동", "발달장애 아동", "말로 감정이나 경험을 표현하기 어려운 아동"] }
    ],
    source: "심리학용어사전"
  },
  {
    slug: "child-counseling",
    title: "아동 상담",
    english: "Child Counseling",
    summary: "아동의 상황과 성격, 배경, 욕구와 가치관에 따라 상담 목표를 세우고 단계적으로 진행합니다.",
    category: "therapy",
    detail: [{ title: "상담 과정", paragraphs: ["관계 형성 및 상담 목표 합의의 초기 단계, 탐색·분석·제안·해석의 중기 단계, 목표를 성취하는 말기 단계로 구성됩니다.", "내적 감정이나 갈등을 더 잘 표현하도록 놀이치료·미술치료·음악치료와 병행할 수 있습니다."] }]
  },
  {
    slug: "adolescent-counseling",
    title: "청소년 상담",
    english: "Adolescent Counseling",
    summary: "청소년의 발달과 주변 환경을 함께 살펴 행동·학업·진로·대인관계와 상황 대처를 돕습니다.",
    category: "therapy",
    detail: [
      { title: "상담 안내", paragraphs: ["아동 후기부터 청년 후기까지의 과도기에 있는 청소년과 주변 환경을 대상으로 합니다. 발달과정뿐 아니라 주변 환경이 문제를 유발할 수 있어 주변 사람과 환경도 상담에 포함할 수 있습니다."] },
      { title: "상담 목표", items: ["행동", "습관", "성격", "학업", "진로", "대인관계", "문제 발생 시 상황 대처 능력"] }
    ]
  },
  {
    slug: "parent-counseling",
    title: "부모 상담",
    english: "Parent Counseling",
    summary: "아이와의 어려움을 찾고 부모코칭을 통해 대화법·훈육·대처 방법 등 양육기술을 함께 익힙니다.",
    category: "therapy",
    detail: [
      { title: "상담 안내", paragraphs: ["아이와의 어려움과 문제를 찾아내고 해결 방법을 이끌어내는 프로그램입니다. 부모코칭을 통해 대화법, 훈육 방법, 대처 방법 등 전문적인 양육기술을 배울 수 있습니다."] },
      { title: "대상", items: ["육아와 삶에서 갈등이나 어려움을 경험하는 부모", "자녀와의 관계에서 어려움을 겪는 부모", "자녀를 더 깊이 이해하고 신뢰감·안정감을 주고 싶은 부모", "훈육 방법과 대화법 코칭이 필요한 부모"] }
    ]
  },
  {
    slug: "adult-counseling",
    title: "성인상담",
    english: "Adult Counseling",
    summary: "일반 성인, 예비부부·커플, 직장인, 가족 및 특정 문제에 대한 상담을 제공합니다.",
    category: "therapy",
    detail: [{ title: "상담 분야", items: ["일반 성인 상담 — 스트레스, 불안, 우울, 정서 관리, 대인관계, 자아 탐색", "예비부부 상담 — 기대와 현실 조율, 의사소통, 갈등 관리, 결혼생활 준비", "커플 상담 — 관계 회복, 신뢰 구축, 의사소통 개선, 갈등 해결", "직장인 상담 — 업무 스트레스, 직장 내 대인관계, 경력 개발, 일과 삶의 균형", "가족 상담 — 부모·자녀 관계, 세대 간 갈등, 가족 내 역할 재조정", "특정 문제 상담 — 중독, 트라우마, 상실 등 문제의 원인 탐색과 회복 전략"] }]
  },
  {
    slug: "group",
    title: "그룹 프로그램",
    english: "Group Session",
    summary: "짝과 함께 다양한 활동을 경험하며 사회성과 의사소통, 차례 지키기와 상호작용을 연습합니다.",
    category: "special",
    detail: [
      { title: "프로그램 안내", paragraphs: ["아이들의 사회성 향상을 목표로 짝과 함께 다양한 액티비티를 경험하는 프로그램입니다."] },
      { title: "그룹 음악치료", paragraphs: ["짝과 함께 즉흥연주를 하며 서로 다른 악기를 경험하고, 악기를 주고받거나 자신의 차례를 기다리면서 사회적 상호작용을 경험합니다."] },
      { title: "그룹 미술치료", paragraphs: ["짝과 함께 다양한 미술활동과 놀이 상황을 경험하면서 사회적 상호작용을 이해하고 관련 기술을 향상시킵니다."] },
      { title: "그룹 언어치료", paragraphs: ["짝과 상황극을 하며 상황에 맞는 화용 언어를 배우고, 다양한 언어놀이를 통해 수용언어와 표현언어를 경험하고 습득합니다."] }
    ]
  },
  {
    slug: "english",
    title: "영어 프로그램",
    english: "In English",
    summary: "외국인과 외국인학교 재학생을 위해 영어로 세션을 진행합니다.",
    category: "special",
    detail: [{ title: "프로그램 안내", paragraphs: ["Harmony Child Development Clinic provides therapy services in English for children who speak English.", "외국인과 외국인학교에 재학 중인 학생을 위해 영어로 세션이 진행됩니다. 기존 홈페이지는 미국에서 학위를 받고 임상경험을 가진 치료사가 세션을 진행한다고 안내하고 있습니다."] }]
  },
  {
    slug: "online",
    title: "온라인 프로그램",
    english: "Telehealth",
    summary: "거리·시간·건강상의 이유로 직접 내원하기 어려운 경우 온라인 플랫폼을 통해 세션을 진행합니다.",
    category: "special",
    detail: [{ title: "프로그램 안내", paragraphs: ["거리가 멀거나 시간적 여유가 없거나 건강상의 이유로 직접 클리닉에 내원하지 못하는 아동을 위해 온라인 세션을 제공합니다.", "온라인 플랫폼을 통해 세션이 진행됩니다."] }]
  },
  {
    slug: "intelligence",
    title: "지능검사",
    english: "Intelligence Assessment",
    summary: "연령과 필요에 맞는 지능검사를 통해 인지영역별 강점과 약점, 지적 발달을 평가합니다.",
    category: "assessment",
    detail: [
      { title: "영어 검사 안내", paragraphs: ["영어가 편한 아동(외국인, 국제학교 학생, 유학생)은 검사 의뢰 시 미리 말씀해 주시면 영어로 검사를 진행할 수 있다고 기존 홈페이지에서 안내하고 있습니다."] },
      { title: "K-WPPSI-IV · 웩슬러 유아 지능검사", paragraphs: ["대상: 만 3세~만 7세, 검사시간 약 60~90분.", "아동의 인지영역별 강점과 약점을 상세히 평가하고 추가 지표를 제공합니다."], items: ["토막 짜기", "상식", "행렬 추리", "동형 찾기", "그림 기억", "공통성", "공통 그림 찾기", "선택하기", "위치 찾기", "모양 맞추기", "어휘", "동물 짝짓기", "이해", "수용 어휘", "그림 명명"] },
      { title: "K-WISC-V · 웩슬러 아동 지능검사", paragraphs: ["대상: 만 6세~만 16세 11개월, 검사시간 약 60분.", "전체 IQ와 언어이해, 시공간, 유동추론, 작업기억, 처리속도, 양적추론, 청각 작업기억, 비언어, 일반능력, 인지 효율 등을 평가합니다."] },
      { title: "K-CTONI-2 · 한국 비언어 지능검사 2판", paragraphs: ["대상: 만 5세~60세, 검사시간 약 40분.", "일반 아동과 성인뿐 아니라 다문화가정, 의사소통장애, 청각장애, 뇌 손상, ADHD, 학습장애 등의 지적 능력과 기억력·주의력을 측정할 수 있는 비언어적 지능검사입니다."], items: ["유추(analogical reasoning)", "범주(categorical classification)", "순서(sequential reasoning)"] }
    ]
  },
  {
    slug: "development",
    title: "발달검사",
    english: "Development Assessment",
    summary: "언어·인지·사회성·운동·감각 등 전반적인 발달 수준과 영역별 특성을 확인합니다.",
    category: "assessment",
    detail: [
      { title: "K-CARS 2 · 한국판 아동기 자폐 평정 척도2", paragraphs: ["자폐 범주성 장애를 지닌 사람을 판별하고 다른 장애로부터 구별하기 위한 검사입니다. 만 2세 이상 표준형, 만 6세 이상 고기능형으로 구분됩니다."] },
      { title: "K-DTVP-3 · 한국판 시지각 발달검사", paragraphs: ["대상: 만 4세~12세."], items: ["눈-손협응", "따라 그리기", "도형-배경", "시각 통합", "형태 항상성"] },
      { title: "K-DDST · 덴버발달선별검사", paragraphs: ["대상: 0~6세, 검사시간 약 30분, 총 110문항."], items: ["개인 사회성 발달", "미세 운동 및 적응 발달", "언어 발달", "운동 발달", "전반적 행동"] },
      { title: "K-Bayley-3 · 베일리 영유아 발달검사 3판", paragraphs: ["대상: 1~42개월."], items: ["인지 발달", "운동 발달", "언어 발달", "사회 정서 발달", "적응 행동 발달"] },
      { title: "기타 발달·학습 검사", items: ["K-SP-2 한국판 감각프로파일 2판", "EDPA 발달적 쥐기 평가", "SMS 사회성숙도검사", "U&I 학습성격유형검사", "MCI 다면적진로탐색검사"] }
    ]
  },
  {
    slug: "psychology",
    title: "심리검사",
    english: "Psychological Assessment",
    summary: "아동과 부모의 성격·기질·정서·적응 수준과 양육 특성을 함께 살펴봅니다.",
    category: "assessment",
    detail: [
      { title: "구성", items: ["아동 심리검사: TCI + SCT + HTP", "청소년 심리검사: MMPI-A + TCI + SCT", "부모 심리검사: MMPI-2 + TCI + SCT"] },
      { title: "HTP 그림검사", paragraphs: ["집·나무·사람 그림을 통해 성격 발달, 정서적 측면과 역동을 파악하는 검사입니다."] },
      { title: "TCI 기질 및 성격검사", paragraphs: ["대상: 만 3세~성인, 검사시간 약 15~20분. 타고난 기질과 성격을 구분하여 사고방식, 감정 양식, 행동 패턴과 대인관계 양상을 종합적으로 살펴봅니다."] },
      { title: "SCT 문장완성검사", paragraphs: ["미완성 문장을 완성하게 하여 감정, 태도와 심리적 역동을 파악합니다."] },
      { title: "MMPI-2 · MMPI-A", paragraphs: ["개인의 성격, 정서, 적응 수준 등을 다차원적으로 평가하는 자기보고형 성향 검사입니다."] },
      { title: "PAT 부모양육태도검사", items: ["지지 표현", "성취 압력", "처벌", "합리적 설명", "간섭", "감독", "비일관성"] },
      { title: "Golden 성격유형검사", paragraphs: ["대상: 고등학생~성인. 기존 MBTI의 4가지 지표에 스트레스 대처 반응을 추가하여 스스로를 폭넓게 이해하도록 돕는다고 기존 홈페이지에서 안내하고 있습니다."] }
    ]
  },
  {
    slug: "full-battery",
    title: "풀배터리검사",
    english: "Full Battery Assessment",
    summary: "지능·정서·성격·행동·학습태도와 부모 양육태도 등을 종합적으로 파악하는 검사입니다.",
    category: "assessment",
    detail: [
      { title: "검사 안내", paragraphs: ["크게 지능검사, 정서검사, 부모검사로 나누어 지능, 성격, 인성, 대인관계, 정서, 행동, 학습태도, 부모 양육태도 등을 전반적으로 파악합니다.", "대상: 30개월~청소년. 검사시간 약 2시간~2시간 30분, 해석상담 약 40~50분이며 검사 후 해석상담을 위해 다시 내원합니다."] },
      { title: "검사 종류", items: ["웩슬러 지능검사", "SCT 문장완성검사", "RORSCHACH 로샤 투사검사", "HTP / KFD 그림검사", "BGT 벤더 게슈탈트 투사검사", "MMPI 다면적 인성검사", "TCI 기질 및 성격검사", "CBCL 아동행동평가척도", "행동 관찰"] },
      { title: "기존 홈페이지 안내", items: ["임상심리전문가가 진행", "해석상담 비용을 별도로 받지 않는다고 안내", "진행 검사는 대상자의 연령에 따라 조정될 수 있음", "영어가 편한 아동은 영어 검사 가능"] }
    ]
  },
  {
    slug: "language-assessment",
    title: "언어발달 진단 검사",
    english: "Language Assessment",
    summary: "영유아부터 청소년까지 수용언어·표현언어·발음·유창성·의사소통 능력과 언어발달 수준을 평가합니다.",
    category: "assessment",
    detail: [
      { title: "진행 방식", paragraphs: ["총 2회 내원하며 1회차 초기상담+진단검사는 약 1시간 30분, 2회차 결과상담은 약 30분 소요된다고 기존 홈페이지에서 안내하고 있습니다.", "아동에 따라 간접검사 또는 직접검사를 시행하며 공식검사 2~3개와 비공식검사 1~2개, 총 3~5개 검사를 개별적으로 선택해 진행합니다."] },
      { title: "주요 검사", items: ["SELSI — 5~36개월 또는 무발화아동, 수용·표현언어 발달연령 확인", "PRES — 만 2세~취학 전, 수용·표현언어 능력 평가", "REVT — 30개월~성인, 어휘 능력과 발달 수준", "LSSC — 학령기 아동의 전반적인 언어평가", "U-TAP2 — 30개월~만 7세, 말소리 산출 능력", "P-FA2 — 취학 전~성인, 유창성(말더듬) 평가", "KOSECT — 구문의미 이해력", "TOPS — 만 5~12세, 언어 문제해결력과 상위 언어기술"] }
    ]
  }
];

export const therapyProcess: TherapyProcessStep[] = [
  { title: "상담 예약", description: "현재 운영 방향에 따라 이메일로 상담 및 예약 문의를 접수합니다." },
  { title: "초기 상담", description: "예약된 시간에 아동과 함께 방문하면 초기 상담이 진행됩니다." },
  { title: "검사 및 진단", description: "병원이나 다른 센터에서 받은 검사 결과 또는 하모니에서 진행한 검사 결과를 토대로 진단이 진행됩니다." },
  { title: "결과 면담 및 치료 계획 안내", description: "부모님과 결과를 면담하고 아동에게 필요한 치료 프로그램의 방향과 계획을 안내합니다." },
  { title: "치료 프로그램 진행 및 상담", description: "기존 홈페이지는 매 회 40분 세션과 10분 부모상담으로 진행된다고 안내하고 있습니다." },
  { title: "종결", description: "교육·치료 목표를 달성하면 상호 동의하에 종결하고, 달성한 목표를 유지하며 계속 발전할 수 있도록 종결 이후 교육 방법을 안내합니다." }
];