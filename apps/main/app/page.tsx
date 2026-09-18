import Link from "next/link";
import { brandContact, brandPrograms, brandStory, centers, therapyProcess } from "@harmony/content";
import { CenterSlider, KakaoRoughMap, LegalModalProvider, MainSectionPaging, ProgramShowcase, SiteFooter, SiteHeader } from "@harmony/ui";
import { gangnamSite } from "../../gangnam/content/site";

const showcaseSlugs = ["language", "music", "art", "cognitive", "intelligence"];
const showcasePrograms = showcaseSlugs.flatMap((slug) => {
  const program = brandPrograms.find((item) => item.slug === slug);
  return program ? [{ ...program, image: `/programs/${slug}.webp` }] : [];
});

const gangnamVisitDetails = gangnamSite.visitDetails ?? [];
const kakaoMapUrl = `https://map.kakao.com/link/search/${encodeURIComponent(gangnamSite.address ?? "서울 강남구 역삼로 310 한솔필리아 209호")}`;

export default function HomePage() {
  return (
    <LegalModalProvider>
      <main>
        <MainSectionPaging />
        <section className="hero" id="top" data-header-theme="light" data-nav-key="#top">
          <SiteHeader items={[
            { label: "HOME", href: "#top" },
            { label: "ABOUT", href: "#about" },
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

        <section className="philosophy sectionShell" id="about" data-header-theme="light" data-nav-key="#about">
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

        <section className="processHome sectionShell processShowcase" id="process" data-header-theme="light" data-nav-key="#process">
          <div className="sectionTitle split">
            <div><p className="eyebrow">PHASES OF THERAPY</p><h2>치료 과정 안내</h2></div>
            <p>상담 예약부터 검사와 진단, 치료 계획, 프로그램 진행과 종결까지 한 흐름으로 이어집니다.</p>
          </div>

          <div className="processShowcaseGrid">
            <figure className="processShowcaseMedia">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/programs/art.webp" alt="하모니 치료 프로그램" />
              <div className="processShowcaseInset">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/programs/music.webp" alt="" aria-hidden="true" />
              </div>
              <figcaption>
                <span>01—06</span>
                <strong>아이와 보호자의 속도를 함께 봅니다.</strong>
                <p>초기 상담과 평가를 바탕으로 필요한 방향을 함께 정하고, 경과를 지속적으로 공유합니다.</p>
              </figcaption>
            </figure>

            <ol className="processShowcaseSteps">
              {therapyProcess.map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div><b>{step.title}</b><p>{step.description}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <Link className="processLink" href="/programs#process">치료 과정 자세히 보기 →</Link>
        </section>

        <section className="locations sectionShell" id="locations" data-header-theme="light">
          <div className="sectionTitle split">
            <div><p className="eyebrow">OUR CENTERS</p><h2>가까운 곳에서,<br />각자의 방식으로 함께합니다.</h2></div>
            <p>강남과 대전은 같은 디자인 체계를 공유하지만 프로그램, 치료사, 이벤트와 운영 정보는 지점별 콘텐츠로 분리해 관리합니다.</p>
          </div>
          <CenterSlider centers={centers} />
        </section>

        <section className="contactFull" id="contact" data-header-theme="dark" data-nav-key="#contact">
          <div className="contactFullInfo">
            <div className="contactFullHeading">
              <p className="eyebrow">CONTACT · GANGNAM</p>
              <h2>방문 전 위치와<br />교통 정보를 확인하세요.</h2>
            </div>

            <dl className="contactVisitList">
              <div><dt>주소</dt><dd>{gangnamSite.address}</dd></div>
              <div><dt>전화</dt><dd>{gangnamSite.phone}</dd></div>
              {gangnamVisitDetails.map((detail) => (
                <div key={detail.label}>
                  <dt>{detail.label}</dt>
                  <dd>{detail.lines.map((line) => <span key={line}>{line}</span>)}</dd>
                </div>
              ))}
              <div><dt>이메일</dt><dd>{brandContact.email}</dd></div>
            </dl>
          </div>

          <div className="contactFullMap">
            <KakaoRoughMap />
            <div className="contactMapActions">
              <a href={kakaoMapUrl} target="_blank" rel="noreferrer">카카오맵에서 크게 보기 ↗</a>
              <a href="https://pf.kakao.com/_Tajxfb" target="_blank" rel="noreferrer">카카오톡 채널 ↗</a>
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
    </LegalModalProvider>
  );
}
