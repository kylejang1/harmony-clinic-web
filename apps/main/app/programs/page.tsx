import type { BrandProgram } from "@harmony/content";
import { brandContact, brandPrograms, legacyProgramGroups, therapyProcess } from "@harmony/content";
import { LegalModalProvider, SiteFooter, SiteHeader } from "@harmony/ui";

function ProgramCard({ program, index }: { program: BrandProgram; index: number }) {
  return (
    <details className="programDetailCard" id={program.slug}>
      <summary>
        <span className="programDetailIndex">{String(index + 1).padStart(2, "0")}</span>
        <div className="programDetailHeading">
          <p>{program.english}</p>
          <h3>{program.title}</h3>
          <span>{program.summary}</span>
        </div>
        <i aria-hidden="true">+</i>
      </summary>
      <div className="programDetailBody">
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

function ProgramGroup({ id, eyebrow, title, description, programs }: { id: string; eyebrow: string; title: string; description: string; programs: BrandProgram[] }) {
  return (
    <section className="programDetailGroup sectionShell" id={id}>
      <div className="programDetailIntro">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="programDetailList">
        {programs.map((program, index) => <ProgramCard key={program.slug} program={program} index={index} />)}
      </div>
    </section>
  );
}

export default function ProgramsPage() {
  const therapy = brandPrograms.filter((program) => program.category === "therapy");
  const special = brandPrograms.filter((program) => program.category === "special");
  const assessments = brandPrograms.filter((program) => program.category === "assessment");

  return (
    <LegalModalProvider>
      <main>
        <div className="subHeader">
          <SiteHeader items={[
            { label: "HOME", href: "/" },
            { label: "PROGRAM", href: "#therapy" },
            { label: "PROCESS", href: "#process" },
            { label: "CONTACT", href: "/#contact" }
          ]} />
        </div>

        <section className="programHero sectionShell">
          <p className="eyebrow">THERAPY / PROGRAM</p>
          <h1>기존 프로그램의 내용은 살리고,<br />더 읽기 쉬운 구조로.</h1>
          <p>기존 하모니 홈페이지의 개별·그룹·영어·온라인 프로그램과 검사 프로그램 원문을 현재 디자인 안에서 정리했습니다. 각 항목을 펼치면 설명, 효과, 대상 및 주요 검사 내용을 확인할 수 있습니다.</p>
        </section>

        <nav className="programTabs sectionShell">
          <a href="#therapy">개별 프로그램</a>
          <a href="#special">그룹 · 영어 · 온라인</a>
          <a href="#assessment">검사 프로그램</a>
          <a href="#process">치료 과정</a>
        </nav>

        <ProgramGroup id="therapy" eyebrow={legacyProgramGroups[0].title} title="개별 치료 · 상담 프로그램" description="인지학습, 감각통합·작업, 음악, 미술, 언어, 놀이치료와 아동·청소년·부모·성인 상담을 안내합니다." programs={therapy} />
        <ProgramGroup id="special" eyebrow="SPECIAL PROGRAM" title="그룹 · 영어 · 온라인 프로그램" description="기존 홈페이지의 별도 프로그램 구성을 그대로 유지하면서 상세 내용을 함께 제공합니다." programs={special} />
        <ProgramGroup id="assessment" eyebrow={legacyProgramGroups[1].title} title="검사 프로그램" description="검사별 대상과 목적, 기존 홈페이지에서 안내하던 주요 검사 도구를 정리했습니다." programs={assessments} />

        <section className="process processDetail sectionShell" id="process">
          <div className="sectionTitle split">
            <div><p className="eyebrow">PHASES OF THERAPY</p><h2>치료 과정 안내</h2></div>
            <p>기존 홈페이지의 6단계 흐름을 유지하되 상담 예약 채널은 현재 운영 방향에 맞춰 이메일로 연결합니다.</p>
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
        </section>

        <section className="contactStrip">
          <div><p className="eyebrow">CONTACT</p><h2>프로그램 상담은 이메일로 문의해주세요.</h2><p className="contactDetails">{brandContact.email}</p></div>
          <a className="primaryButton light" href={`mailto:${brandContact.email}`}>이메일 상담 <span>→</span></a>
        </section>
        <SiteFooter />
      </main>
    </LegalModalProvider>
  );
}