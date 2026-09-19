import Link from "next/link";
import { brandContact, brandPrograms } from "@harmony/content";
import { LegalModalProvider, SiteFooter } from "@harmony/ui";
import { ProgramDetailCard } from "../../../components/program-detail-card";
import { ProgramSubnav } from "../../../components/program-subnav";
import { SubpageHeader } from "../../../components/subpage-header";

const assessmentSlugs = [
  "intelligence",
  "development",
  "psychology",
  "full-battery",
  "language-assessment"
];

const assessmentImages: Record<string, string> = {
  intelligence: "/programs/intelligence.webp",
  development: "/centers/gangnam-space-2.webp",
  psychology: "/centers/daejeon-space-1.webp",
  "full-battery": "/centers/gangnam-space-2.webp",
  "language-assessment": "/programs/language.webp"
};

export default function AssessmentProgramsPage() {
  const programs = assessmentSlugs.flatMap((slug) => {
    const program = brandPrograms.find((item) => item.slug === slug);
    return program ? [program] : [];
  });

  return (
    <LegalModalProvider>
      <main className="programSubpage">
        <SubpageHeader label="PROGRAM" />
        <ProgramSubnav active="assessment" />

        <section className="programDetailHero programAssessmentHero sectionShell">
          <div className="programDetailHeroCopy">
            <p className="eyebrow">ASSESSMENT</p>
            <h1>검사 프로그램</h1>
            <p>현재의 강점과 어려움을 구체적으로 확인하고 치료·상담 계획을 세우기 위해 목적과 연령에 맞는 검사를 선택합니다.</p>
          </div>
          <div className="programDetailHeroVisual">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/programs/intelligence.webp" alt="" />
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/centers/gangnam-space-2.webp" alt="" />
            </div>
          </div>
        </section>

        <nav className="programCategoryNav programAssessmentNav sectionShell" aria-label="검사 프로그램 분류">
          <a href="#intelligence"><span>01</span><b>INTELLIGENCE</b></a>
          <a href="#development"><span>02</span><b>DEVELOPMENT</b></a>
          <a href="#psychology"><span>03</span><b>PSYCHOLOGY</b></a>
          <a href="#full-battery"><span>04</span><b>FULL BATTERY</b></a>
          <a href="#language-assessment"><span>05</span><b>LANGUAGE</b></a>
        </nav>

        <section className="programCollection sectionShell">
          <header className="programCollectionHeading">
            <div>
              <p className="eyebrow">ASSESSMENT GUIDE</p>
              <h2>검사별 상세 안내</h2>
            </div>
            <p>각 항목을 펼치면 검사 대상, 소요시간, 세부 검사와 평가 내용을 확인할 수 있습니다.</p>
          </header>

          <div className="programInfoGrid programInfoGridAssessment">
            {programs.map((program, index) => (
              <ProgramDetailCard
                key={program.slug}
                program={program}
                image={assessmentImages[program.slug]}
                index={index}
                featured={index === 0 || index === programs.length - 1}
              />
            ))}
          </div>
        </section>

        <section className="programAssessmentNote">
          <div className="sectionShell">
            <div>
              <p className="eyebrow">BEFORE ASSESSMENT</p>
              <h2>검사 선택이 어렵다면 먼저 상담해 주세요.</h2>
            </div>
            <p>연령, 현재의 어려움, 기존 검사 이력에 따라 필요한 검사가 달라질 수 있습니다. 1:1 문의에서 현재 상황을 남겨주시면 확인 후 안내드립니다.</p>
            <Link href="/inquiry">검사 상담 문의 <span>→</span></Link>
          </div>
        </section>

        <section className="programContactBand programContactBandLight">
          <div>
            <p>ASSESSMENT INQUIRY</p>
            <strong>검사 전 궁금한 점을 편하게 문의해 주세요.</strong>
          </div>
          <div className="programContactActions">
            <Link href="/inquiry">1:1 문의 <span>→</span></Link>
            <a href={"mailto:" + brandContact.email}>{brandContact.email} <span>→</span></a>
          </div>
        </section>

        <SiteFooter />
      </main>
    </LegalModalProvider>
  );
}
