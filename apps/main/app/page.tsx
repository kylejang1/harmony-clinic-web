import Link from "next/link";
import { brandContact, brandPrograms, brandStory, centers, therapyProcess } from "@harmony/content";
import { CenterSlider, LegalModalProvider, MainSectionPaging, ProgramShowcase, SiteFooter, SiteHeader } from "@harmony/ui";

const showcaseSlugs = ["language", "music", "art", "cognitive", "intelligence"];
const showcasePrograms = showcaseSlugs.flatMap((slug) => {
  const program = brandPrograms.find((item) => item.slug === slug);
  return program ? [{ ...program, image: `/programs/${slug}.webp` }] : [];
});

export default function HomePage() {
  return (
    <LegalModalProvider>
      <main>
        <MainSectionPaging />
        <section className="hero" id="top">
          <SiteHeader items={[
            { label: "HOME", href: "#top" },
            { label: "PROGRAM", href: "#program" },
            { label: "PROCESS", href: "#process" },
            { label: "CONTACT", href: "#contact" }
          ]} />
          <video className="heroVideo" autoPlay muted loop playsInline preload="metadata" poster="/hero/hero-fallback.webp">
            <source src="/hero/hero.mp4" type="video/mp4" />
          </video>
          <div className="heroOverlay" />
          <div className="heroCopy">
            <p className="eyebrow">FOR A BRIGHTER TOMORROW</p>
            <h1><span>오늘도,</span><span>더 나은 내일을 위해</span></h1>
            <p>아이부터 청소년, 성인까지<br />모든 성장의 여정을 함께합니다.</p>
            <a className="primaryButton" href="#program">프로그램 보기 <span>→</span></a>
          </div>
        </section>

        <section className="philosophy sectionShell" id="home">
          <div className="sectionTitle center">
            <p className="eyebrow">HARMONY CHILD DEVELOPMENT CLINIC</p>
            <h2>아이들의 발달과 성장을 위한<br />전문치료 교육기관입니다.</h2>
            <p className="brandStory">{brandStory.body}</p>
          </div>
          <div className="philosophyGrid">
            <article><span>01</span><div className="philosophyIcon">♡</div><h3>이해</h3><p>현재 지니고 있는 강점과 어려움을 진단과 상담을 통해 구체적으로 살펴봅니다.</p></article>
            <article><span>02</span><div className="philosophyIcon">◎</div><h3>맞춤</h3><p>초기 상담과 진단평가 후 개개인의 필요에 맞춘 1:1 또는 그룹 세션을 제공합니다.</p></article>
            <article><span>03</span><div className="philosophyIcon">⌁</div><h3>성장</h3><p>아이들이 세상과 조화롭게 어울리며 살아갈 수 있도록 함께합니다.</p></article>
          </div>
        </section>

        <ProgramShowcase programs={showcasePrograms} />

        <section className="processHome sectionShell" id="process">
          <div className="sectionTitle split">
            <div><p className="eyebrow">PHASES OF THERAPY</p><h2>치료 과정 안내</h2></div>
            <p>상담 예약부터 초기 상담, 검사 및 진단, 결과 면담과 치료 계획, 프로그램 진행, 종결까지 기존 하모니의 6단계 과정을 이어갑니다.</p>
          </div>
          <ol className="processSteps">
            {therapyProcess.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><b>{step.title}</b></li>)}
          </ol>
          <Link className="processLink" href="/programs#process">치료 과정 자세히 보기 →</Link>
        </section>

        <section className="locations sectionShell" id="locations">
          <div className="sectionTitle split">
            <div><p className="eyebrow">OUR CENTERS</p><h2>가까운 곳에서,<br />각자의 방식으로 함께합니다.</h2></div>
            <p>강남과 대전은 같은 디자인 체계를 공유하지만 프로그램, 치료사, 이벤트와 방문 정보는 지점별 콘텐츠로 분리해 관리합니다.</p>
          </div>
          <CenterSlider centers={centers} />
        </section>

        <section className="contactStrip" id="contact">
          <div><p className="eyebrow">CONTACT</p><h2>어떤 도움이 필요한지 먼저 들려주세요.</h2><p className="contactDetails">{brandContact.email}</p></div>
          <a className="primaryButton light" href={`mailto:${brandContact.email}`}>이메일 상담 <span>→</span></a>
        </section>

        <SiteFooter />
      </main>
    </LegalModalProvider>
  );
}