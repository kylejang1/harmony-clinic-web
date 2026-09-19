import type { BrandProgram } from "@harmony/content";
import { brandContact, brandPrograms, therapyProcess } from "@harmony/content";
import { LegalModalProvider, SiteFooter } from "@harmony/ui";
import { SubpageHeader } from "../../components/subpage-header";

type ProgramSection = {
  id: string;
  title: string;
  english: string;
  description: string;
  slugs: string[];
};

type ProgramGroup = {
  id: "therapy" | "assessment";
  eyebrow: string;
  title: string;
  description: string;
  sections: ProgramSection[];
};

const programGroups: ProgramGroup[] = [
  {
    id: "therapy",
    eyebrow: "THERAPY & COUNSELING",
    title: "치료·상담 프로그램",
    description: "치료·상담 프로그램을 개별·그룹·영어·온라인 프로그램으로 구분해 필요한 서비스를 쉽게 찾을 수 있습니다.",
    sections: [
      {
        id: "individual",
        title: "개별 프로그램",
        english: "1:1 Session",
        description: "인지학습, 감각통합·작업, 음악, 미술, 언어, 놀이치료와 아동·청소년·부모·성인 상담을 개별 목표에 맞춰 진행합니다.",
        slugs: [
          "cognitive",
          "sensory",
          "music",
          "art",
          "language",
          "play",
          "child-counseling",
          "adolescent-counseling",
          "parent-counseling",
          "adult-counseling"
        ]
      },
      {
        id: "group-program",
        title: "그룹 프로그램",
        english: "Group Session",
        description: "짝 또는 소그룹 활동을 통해 사회적 상호작용과 의사소통을 경험하고 연습합니다.",
        slugs: ["group"]
      },
      {
        id: "english-program",
        title: "영어 프로그램",
        english: "In English",
        description: "외국인과 외국인학교 재학생 등 영어 사용이 편한 내담자를 위한 영어 세션입니다.",
        slugs: ["english"]
      },
      {
        id: "online-program",
        title: "온라인 프로그램",
        english: "Telehealth",
        description: "거리·시간·건강상의 이유로 직접 내원이 어려운 경우 온라인으로 진행합니다.",
        slugs: ["online"]
      }
    ]
  },
  {
    id: "assessment",
    eyebrow: "ASSESSMENT",
    title: "검사 프로그램",
    description: "지능·발달·심리·풀배터리·언어발달 진단 검사를 각각의 하위 메뉴로 나누고 실제 검사 항목까지 확인할 수 있습니다.",
    sections: [
      {
        id: "intelligence-assessment",
        title: "지능검사",
        english: "Intelligence Assessment",
        description: "연령과 필요에 맞는 지능검사를 통해 인지영역별 강점과 약점을 평가합니다.",
        slugs: ["intelligence"]
      },
      {
        id: "development-assessment",
        title: "발달검사",
        english: "Development Assessment",
        description: "언어·인지·사회성·운동·감각 등 전반적인 발달 수준과 특성을 살펴봅니다.",
        slugs: ["development"]
      },
      {
        id: "psychology-assessment",
        title: "심리검사",
        english: "Psychological Assessment",
        description: "성격·기질·정서·적응 수준과 양육 특성을 다양한 검사로 확인합니다.",
        slugs: ["psychology"]
      },
      {
        id: "full-battery-assessment",
        title: "풀배터리검사",
        english: "Full Battery Assessment",
        description: "지능·정서·성격·행동·학습태도와 부모 양육태도 등을 종합적으로 살펴봅니다.",
        slugs: ["full-battery"]
      },
      {
        id: "language-assessment-menu",
        title: "언어발달 진단 검사",
        english: "Language Assessment",
        description: "수용·표현언어, 발음, 유창성, 의사소통과 언어발달 수준을 평가합니다.",
        slugs: ["language-assessment"]
      }
    ]
  }
];

function getPrograms(slugs: string[]) {
  return slugs.flatMap((slug) => {
    const program = brandPrograms.find((item) => item.slug === slug);
    return program ? [program] : [];
  });
}

function ProgramRow({
  program,
  index,
  defaultOpen = false
}: {
  program: BrandProgram;
  index: number;
  defaultOpen?: boolean;
}) {
  return (
    <details className="programDirectoryRow" id={program.slug} open={defaultOpen}>
      <summary>
        <span className="programDirectoryIndex">{String(index + 1).padStart(2, "0")}</span>
        <div className="programDirectoryName">
          <h3>{program.title}</h3>
          <p>{program.english}</p>
        </div>
        <p className="programDirectorySummary">{program.summary}</p>
        <i aria-hidden="true">+</i>
      </summary>
      <div className="programDirectoryBody">
        {program.detail?.map((section) => (
          <section key={section.title}>
            <h4>{section.title}</h4>
            <div className="programDirectorySectionCopy">
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.items ? <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul> : null}
            </div>
          </section>
        ))}
        {program.source ? <p className="programSource">출처: {program.source}</p> : null}
      </div>
    </details>
  );
}

export default function ProgramsPage() {
  return (
    <LegalModalProvider>
      <main className="programDirectoryPage">
        <SubpageHeader label="PROGRAM" />

        <section className="programDirectoryHero sectionShell">
          <div>
            <p className="eyebrow">PROGRAM DIRECTORY</p>
            <h1>치료·상담부터 검사까지<br />필요한 프로그램을 자세히 확인하세요.</h1>
          </div>
          <p>치료·상담 프로그램과 검사 프로그램을 먼저 구분하고, 각 하위 메뉴에서 세부 치료와 검사 내용을 확인할 수 있습니다.</p>
        </section>

        <nav className="programDirectoryTabs sectionShell" aria-label="프로그램 주요 메뉴">
          <a href="#therapy"><span>치료·상담 프로그램</span><small>04 MENU</small></a>
          <a href="#assessment"><span>검사 프로그램</span><small>05 MENU</small></a>
          <a href="#process"><span>치료 과정 안내</span><small>06 STEP</small></a>
        </nav>

        <div className="programDirectory sectionShell" id="directory">
          <aside className="programDirectoryAside">
            <p className="eyebrow">PROGRAM MENU</p>
            <h2>메뉴 구조대로<br />필요한 내용을 찾으세요.</h2>
            <div className="programDirectoryAsideLinks">
              {programGroups.map((group) => (
                <div className="programDirectoryAsideGroup" key={group.id}>
                  <a className="programDirectoryAsideParent" href={`#${group.id}`}>{group.title}</a>
                  {group.sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}
                </div>
              ))}
              <div className="programDirectoryAsideGroup">
                <a className="programDirectoryAsideParent" href="#process">치료 과정 안내</a>
              </div>
            </div>
          </aside>

          <div className="programDirectoryContent">
            {programGroups.map((group) => (
              <section className="programDirectorySection programMenuGroup" id={group.id} key={group.id}>
                <header>
                  <div>
                    <p className="eyebrow">{group.eyebrow}</p>
                    <h2>{group.title}</h2>
                  </div>
                  <p>{group.description}</p>
                </header>

                <div className="programSubmenuList">
                  {group.sections.map((section) => {
                    const programs = getPrograms(section.slugs);
                    return (
                      <section className="programSubmenuSection" id={section.id} key={section.id}>
                        <div className="programSubmenuHeader">
                          <div>
                            <span>{section.english}</span>
                            <h3>{section.title}</h3>
                          </div>
                          <p>{section.description}</p>
                        </div>
                        <div className="programDirectoryList">
                          {programs.map((program, index) => (
                            <ProgramRow
                              key={program.slug}
                              program={program}
                              index={index}
                              defaultOpen={programs.length === 1}
                            />
                          ))}
                        </div>
                      </section>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>

        <section className="programProcessBand" id="process">
          <div className="sectionShell">
            <div className="programProcessIntro">
              <p className="eyebrow">PROCESS</p>
              <h2>치료 과정 안내</h2>
              <p>상담 문의부터 종결까지 실제 진행 흐름을 6단계로 안내합니다.</p>
            </div>
            <ol>
              {therapyProcess.map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <b>{step.title}</b>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="programContactBand">
          <div>
            <p>PROGRAM INQUIRY</p>
            <strong>어떤 프로그램이 필요한지 상담이 필요하신가요?</strong>
          </div>
          <div className="programContactActions">
            <a href="/inquiry">1:1 문의 <span>→</span></a>
            <a href={`mailto:${brandContact.email}`}>{brandContact.email} <span>→</span></a>
          </div>
        </section>
        <SiteFooter />
      </main>
    </LegalModalProvider>
  );
}
