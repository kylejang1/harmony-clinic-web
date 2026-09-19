import Link from "next/link";
import { brandContact, brandPrograms } from "@harmony/content";
import { LegalModalProvider, SiteFooter } from "@harmony/ui";
import { ProgramDetailCard } from "../../../components/program-detail-card";
import { ProgramSubnav } from "../../../components/program-subnav";
import { SubpageHeader } from "../../../components/subpage-header";

const individualSlugs = [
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
];

const specialSlugs = ["group", "english", "online"];

const programImages: Record<string, string> = {
  cognitive: "/programs/cognitive.webp",
  sensory: "/centers/gangnam-space-1.webp",
  music: "/programs/music.webp",
  art: "/programs/art.webp",
  language: "/programs/language.webp",
  play: "/programs/art.webp",
  "child-counseling": "/centers/daejeon-space-1.webp",
  "adolescent-counseling": "/centers/gangnam.webp",
  "parent-counseling": "/centers/daejeon-space-1.webp",
  "adult-counseling": "/centers/gangnam.webp",
  group: "/programs/music.webp",
  english: "/programs/language.webp",
  online: "/centers/gangnam-space-3.webp"
};

function getProgram(slug: string) {
  return brandPrograms.find((program) => program.slug === slug);
}

export default function TherapyProgramsPage() {
  const individualPrograms = individualSlugs.flatMap((slug) => {
    const program = getProgram(slug);
    return program ? [program] : [];
  });

  const specialPrograms = specialSlugs.flatMap((slug) => {
    const program = getProgram(slug);
    return program ? [program] : [];
  });

  return (
    <LegalModalProvider>
      <main className="programSubpage">
        <SubpageHeader label="PROGRAM" />
        <ProgramSubnav active="therapy" />

        <section className="programDetailHero sectionShell">
          <div className="programDetailHeroCopy">
            <p className="eyebrow">THERAPY & COUNSELING</p>
            <h1>치료·상담 프로그램</h1>
            <p>개별적인 필요와 목표에 맞춰 치료와 상담을 계획하고, 상황에 따라 그룹·영어·온라인 프로그램을 함께 제공합니다.</p>
          </div>
          <div className="programDetailHeroVisual">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/programs/music.webp" alt="" />
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/programs/language.webp" alt="" />
            </div>
          </div>
        </section>

        <nav className="programCategoryNav sectionShell" aria-label="치료·상담 프로그램 분류">
          <a href="#individual"><span>01</span><b>개별 프로그램</b><small>10</small></a>
          <a href="#group"><span>02</span><b>그룹 프로그램</b><small>01</small></a>
          <a href="#english"><span>03</span><b>영어 프로그램</b><small>01</small></a>
          <a href="#online"><span>04</span><b>온라인 프로그램</b><small>01</small></a>
        </nav>

        <section className="programCollection sectionShell" id="individual">
          <header className="programCollectionHeading">
            <div>
              <p className="eyebrow">1:1 SESSION</p>
              <h2>개별 프로그램</h2>
            </div>
            <p>각 프로그램을 선택하면 레거시 홈페이지에서 운영하던 프로그램 안내, 효과, 대상과 상세 내용을 확인할 수 있습니다.</p>
          </header>

          <div className="programInfoGrid">
            {individualPrograms.map((program, index) => (
              <ProgramDetailCard
                key={program.slug}
                program={program}
                image={programImages[program.slug]}
                index={index}
              />
            ))}
          </div>
        </section>

        <section className="programSpecialBand">
          <div className="sectionShell">
            <header className="programCollectionHeading">
              <div>
                <p className="eyebrow">SPECIAL SESSION</p>
                <h2>상황에 맞춘 프로그램</h2>
              </div>
              <p>또래 상호작용, 영어 사용 환경, 비대면 상황 등 필요에 따라 다른 방식의 세션을 선택할 수 있습니다.</p>
            </header>

            <div className="programInfoGrid programInfoGridSpecial">
              {specialPrograms.map((program, index) => (
                <ProgramDetailCard
                  key={program.slug}
                  program={program}
                  image={programImages[program.slug]}
                  index={index}
                  featured
                />
              ))}
            </div>
          </div>
        </section>

        <section className="programContactBand programContactBandLight">
          <div>
            <p>THERAPY INQUIRY</p>
            <strong>현재 상황에 맞는 치료 프로그램을 함께 확인해보세요.</strong>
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
