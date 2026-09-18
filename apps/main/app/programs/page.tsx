import { brandPrograms, legacyProgramGroups, therapyProcess } from "@harmony/content";
import { LegalModalProvider, SiteFooter, SiteHeader } from "@harmony/ui";

export default function ProgramsPage() {
  const individualPrograms = brandPrograms.filter((program) => program.category === "therapy");
  const assessments = brandPrograms.filter((program) => program.category === "assessment");

  return (
    <LegalModalProvider>
      <main>
        <div className="subHeader"><SiteHeader items={[
          { label: "HOME", href: "/" }, { label: "PROGRAM", href: "#program-list" }, { label: "PROCESS", href: "#process" }, { label: "CONTACT", href: "/#contact" }
        ]} /></div>
        <section className="programHero sectionShell">
          <p className="eyebrow">THERAPY / PROGRAM</p>
          <h1>치료·상담 프로그램과<br />검사 프로그램</h1>
          <p>기존 하모니 홈페이지의 프로그램 구성을 기준으로 개별·그룹·영어·온라인 프로그램과 검사 프로그램을 한곳에서 안내합니다.</p>
        </section>

        <nav className="programTabs sectionShell">
          <a href="#therapy">치료·상담 프로그램</a><a href="#assessment">검사 프로그램</a><a href="#process">치료 과정 안내</a>
        </nav>

        <div id="program-list">
          <section className="programGroup sectionShell" id="therapy">
            <div className="programGroupIntro">
              <p className="eyebrow">{legacyProgramGroups[0].title}</p>
              <h2>{legacyProgramGroups[0].description}</h2>
              <ul className="legacyProgramNames">{legacyProgramGroups[0].items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="programListGrid">
              {individualPrograms.map((program, index) => (
                <article id={program.slug} key={program.slug}><span>{String(index + 1).padStart(2,"0")}</span><p className="programEnglish">{program.english}</p><h3>{program.title}</h3><p>{program.summary}</p></article>
              ))}
            </div>
          </section>

          <section className="programGroup sectionShell" id="assessment">
            <div className="programGroupIntro">
              <p className="eyebrow">{legacyProgramGroups[1].title}</p>
              <h2>{legacyProgramGroups[1].description}</h2>
              <ul className="legacyProgramNames">{legacyProgramGroups[1].items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div className="programListGrid">
              {assessments.map((program, index) => (
                <article id={program.slug} key={program.slug}><span>{String(index + 1).padStart(2,"0")}</span><p className="programEnglish">{program.english}</p><h3>{program.title}</h3><p>{program.summary}</p></article>
              ))}
            </div>
          </section>
        </div>

        <section className="process sectionShell" id="process">
          <div className="sectionTitle split"><div><p className="eyebrow">PHASES OF THERAPY</p><h2>치료 과정 안내</h2></div><p>하모니 클리닉은 부모님들과 함께 합니다.</p></div>
          <ol>{therapyProcess.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2,"0")}</span><b>{step}</b></li>)}</ol>
        </section>
        <section className="contactStrip"><div><p className="eyebrow">CONTACT</p><h2>상담과 프로그램 이용은 가까운 지점에서 안내받으세요.</h2></div><a className="primaryButton light" href="/#locations">지점 보기 <span>→</span></a></section>
        <SiteFooter />
      </main>
    </LegalModalProvider>
  );
}
