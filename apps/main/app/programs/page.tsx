import Link from "next/link";
import { brandPrograms } from "@harmony/content";
import { LegalModalProvider, SiteFooter, SiteHeader } from "@harmony/ui";

const groups = [
  { key: "therapy", label: "치료 · 상담", description: "언어, 음악, 미술, 인지, 감각통합, 놀이·심리상담 등 일상과 연결되는 전문 프로그램" },
  { key: "assessment", label: "검사", description: "현재의 강점과 어려움을 객관적으로 이해하고 앞으로의 방향을 찾기 위한 평가" },
  { key: "special", label: "특화 프로그램", description: "그룹, 영어, 온라인 등 상황과 목표에 맞춘 확장 프로그램" }
] as const;

export default function ProgramsPage() {
  return (
    <LegalModalProvider>
      <main>
        <div className="subHeader"><SiteHeader items={[
          { label: "HOME", href: "/" }, { label: "PROGRAM", href: "#program-list" }, { label: "PROCESS", href: "#process" }, { label: "CONTACT", href: "/#contact" }
        ]} /></div>
        <section className="programHero sectionShell"><p className="eyebrow">OUR PROGRAM</p><h1>한 사람의 속도에 맞춘<br />전문적인 치료와 상담</h1><p>공통 프로그램의 개념과 목적을 안내합니다. 실제 제공 프로그램과 치료사는 각 지점 사이트에서 확인할 수 있습니다.</p></section>
        <nav className="programTabs sectionShell">{groups.map((group) => <a key={group.key} href={`#${group.key}`}>{group.label}</a>)}</nav>
        <div id="program-list">
          {groups.map((group) => (
            <section className="programGroup sectionShell" id={group.key} key={group.key}>
              <div className="programGroupIntro"><p className="eyebrow">{group.label}</p><h2>{group.description}</h2></div>
              <div className="programListGrid">
                {brandPrograms.filter((program) => program.category === group.key).map((program, i) => (
                  <article id={program.slug} key={program.slug}><span>{String(i+1).padStart(2,"0")}</span><p className="programEnglish">{program.english}</p><h3>{program.title}</h3><p>{program.summary}</p></article>
                ))}
              </div>
            </section>
          ))}
        </div>
        <section className="process sectionShell" id="process"><div className="sectionTitle split"><div><p className="eyebrow">PROCESS</p><h2>상담부터 경과 공유까지</h2></div><p>각 지점의 실제 절차는 프로그램과 상황에 따라 달라질 수 있습니다.</p></div><ol>{["상담 및 문의", "초기 평가", "프로그램 제안", "치료 · 상담", "경과 공유 및 조정"].map((step, i) => <li key={step}><span>{String(i+1).padStart(2,"0")}</span><b>{step}</b></li>)}</ol></section>
        <section className="contactStrip"><div><p className="eyebrow">CENTERS</p><h2>프로그램 이용은 가까운 지점에서 안내받으세요.</h2></div><Link className="primaryButton light" href="/#locations">지점 보기 <span>→</span></Link></section>
        <SiteFooter />
      </main>
    </LegalModalProvider>
  );
}
