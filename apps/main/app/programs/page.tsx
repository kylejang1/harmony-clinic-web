import type { BrandProgram } from "@harmony/content";
import { brandContact, brandPrograms, therapyProcess } from "@harmony/content";
import { LegalModalProvider, SiteFooter, SiteHeader } from "@harmony/ui";

const categories = [
  {
    id: "therapy",
    label: "개별 치료 · 상담",
    description: "인지학습, 감각통합·작업, 음악, 미술, 언어, 놀이치료와 아동·청소년·부모·성인 상담",
    category: "therapy" as const
  },
  {
    id: "special",
    label: "그룹 · 영어 · 온라인",
    description: "또래 상호작용, 영어 사용 환경, 비대면 상황에 맞춘 특화 프로그램",
    category: "special" as const
  },
  {
    id: "assessment",
    label: "검사 프로그램",
    description: "지능·발달·심리·풀배터리·언어발달 진단 검사",
    category: "assessment" as const
  }
];

function ProgramRow({ program, index }: { program: BrandProgram; index: number }) {
  return (
    <details className="programDirectoryRow" id={program.slug}>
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
            {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.items ? <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul> : null}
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
        <div className="subHeader">
          <SiteHeader items={[
            { label: "HOME", href: "/" },
            { label: "PROGRAM", href: "#directory" },
            { label: "PROCESS", href: "#process" },
            { label: "CONTACT", href: "/#contact" }
          ]} />
        </div>

        <section className="programDirectoryHero sectionShell">
          <div>
            <p className="eyebrow">PROGRAM DIRECTORY</p>
            <h1>필요한 프로그램을<br />빠르게 찾고, 자세히 확인합니다.</h1>
          </div>
          <p>메인 페이지는 대표 프로그램을 보여주는 공간이고, 이 페이지는 실제 치료·상담·검사 정보를 찾기 위한 디렉터리입니다. 항목을 펼치면 기존 홈페이지의 설명·효과·대상·검사 내용을 확인할 수 있습니다.</p>
        </section>

        <nav className="programDirectoryTabs sectionShell" aria-label="프로그램 카테고리">
          {categories.map((group) => {
            const count = brandPrograms.filter((program) => program.category === group.category).length;
            return (
              <a key={group.id} href={`#${group.id}`}>
                <span>{group.label}</span>
                <small>{String(count).padStart(2, "0")}</small>
              </a>
            );
          })}
        </nav>

        <div className="programDirectory sectionShell" id="directory">
          <aside className="programDirectoryAside">
            <p className="eyebrow">PROGRAM GUIDE</p>
            <h2>치료와 검사를<br />구분해서 살펴보세요.</h2>
            <p>카테고리를 먼저 선택한 뒤, 필요한 프로그램을 펼쳐 상세 내용을 확인하는 구조입니다.</p>
            <div className="programDirectoryAsideLinks">
              {categories.map((group) => <a key={group.id} href={`#${group.id}`}>{group.label}</a>)}
            </div>
          </aside>

          <div className="programDirectoryContent">
            {categories.map((group) => {
              const programs = brandPrograms.filter((program) => program.category === group.category);
              return (
                <section className="programDirectorySection" id={group.id} key={group.id}>
                  <header>
                    <div>
                      <p className="eyebrow">{group.id.toUpperCase()}</p>
                      <h2>{group.label}</h2>
                    </div>
                    <p>{group.description}</p>
                  </header>
                  <div className="programDirectoryList">
                    {programs.map((program, index) => <ProgramRow key={program.slug} program={program} index={index} />)}
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        <section className="programProcessBand" id="process">
          <div className="sectionShell">
            <div className="programProcessIntro">
              <p className="eyebrow">PROCESS</p>
              <h2>치료 과정 안내</h2>
              <p>상담 예약부터 종결까지 6단계로 진행됩니다.</p>
            </div>
            <ol>
              {therapyProcess.map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <b>{step.title}</b>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="programContactBand">
          <p>프로그램 상담</p>
          <a href={`mailto:${brandContact.email}`}>{brandContact.email} <span>→</span></a>
        </section>
        <SiteFooter />
      </main>
    </LegalModalProvider>
  );
}