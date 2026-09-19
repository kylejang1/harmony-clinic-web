import Link from "next/link";
import { LegalModalProvider, SiteFooter } from "@harmony/ui";
import { ProgramSubnav } from "../../components/program-subnav";
import { SubpageHeader } from "../../components/subpage-header";

const categories = [
  {
    href: "/programs/therapy",
    eyebrow: "THERAPY & COUNSELING",
    title: "치료·상담 프로그램",
    description: "개별 치료부터 그룹, 영어, 온라인 프로그램까지 목적과 상황에 맞는 치료·상담 서비스를 확인합니다.",
    image: "/programs/music.webp",
    meta: "4 CATEGORY"
  },
  {
    href: "/programs/assessment",
    eyebrow: "ASSESSMENT",
    title: "검사 프로그램",
    description: "지능, 발달, 심리, 풀배터리, 언어발달 검사를 구분해 대상과 검사 내용을 확인합니다.",
    image: "/programs/intelligence.webp",
    meta: "5 CATEGORY"
  },
  {
    href: "/programs/process",
    eyebrow: "PROCESS",
    title: "치료 과정 안내",
    description: "상담 문의부터 초기 상담, 검사와 계획 수립, 치료 진행, 종결까지 전체 과정을 안내합니다.",
    image: "/centers/gangnam.webp",
    meta: "6 STEP"
  }
];

export default function ProgramsPage() {
  return (
    <LegalModalProvider>
      <main className="programSubpage programHubPage">
        <SubpageHeader label="PROGRAM" />
        <ProgramSubnav active="overview" />

        <section className="programHubHero sectionShell">
          <div className="programHubHeroCopy">
            <p className="eyebrow">PROGRAM</p>
            <h1>필요한 정보를<br />단계별로 나누어 살펴보세요.</h1>
            <p>치료·상담, 검사, 치료 과정 안내를 분리해 필요한 내용만 빠르게 확인할 수 있도록 구성했습니다.</p>
          </div>
          <div className="programHubHeroVisual">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/programs/language.webp" alt="" />
          </div>
        </section>

        <section className="programHubCategories sectionShell">
          <div className="programHubSectionHeading">
            <p className="eyebrow">PROGRAM GUIDE</p>
            <h2>먼저 확인하고 싶은 항목을 선택하세요.</h2>
          </div>

          <div className="programHubCardGrid">
            {categories.map((category, index) => (
              <Link className="programHubCard" href={category.href} key={category.href}>
                <div className="programHubCardMedia">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={category.image} alt="" />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="programHubCardCopy">
                  <div>
                    <p>{category.eyebrow}</p>
                    <small>{category.meta}</small>
                  </div>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                  <b>자세히 보기 <span>→</span></b>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="programHubInquiry">
          <div className="sectionShell">
            <div>
              <p className="eyebrow">1:1 INQUIRY</p>
              <h2>어떤 프로그램이 필요한지 결정하기 어렵다면</h2>
              <p>현재 고민과 필요한 지원 내용을 남겨주시면 확인 후 이메일로 안내드립니다.</p>
            </div>
            <Link href="/inquiry">상담 문의 <span>→</span></Link>
          </div>
        </section>

        <SiteFooter />
      </main>
    </LegalModalProvider>
  );
}
