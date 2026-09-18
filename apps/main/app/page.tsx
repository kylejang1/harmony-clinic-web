import Link from "next/link";
import { brandContact, brandPrograms, brandStory, centers, therapyProcess } from "@harmony/content";
import { CenterSlider, LegalModalProvider, ProgramShowcase, SiteFooter, SiteHeader } from "@harmony/ui";

const showcaseSlugs = ["language", "music", "art", "cognitive", "intelligence"];
const showcasePrograms = showcaseSlugs.flatMap((slug) => {
  const program = brandPrograms.find((item) => item.slug === slug);
  return program ? [{ ...program, image: `/programs/${slug}.webp` }] : [];
});

export default function HomePage() {
  return (
    <LegalModalProvider>
      <main>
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
            <p className="eyebrow">OUR PHILOSOPHY</p>
            <h2>마음을 이해하고,<br />더 넓은 세상과 연결하며 함께 성장합니다.</h2>
            <p className="brandStory">{brandStory.body}</p>
          </div>
          <div className="philosophyGrid">
            <article><span>01</span><div className="philosophyIcon">♡</div><h3>이해</h3><p>아이의 마음과 현재의 어려움을 깊이 들여다봅니다.</p></article>
            <article><span>02</span><div className="philosophyIcon">◎</div><h3>연결</h3><p>아이와 세상을 이어주고 변화가 일상으로 연결되도록 돕습니다.</p></article>
            <article><span>03</span><div className="philosophyIcon">⌁</div><h3>성장</h3><p>오늘의 작은 변화를 더 큰 내일로 이어갑니다.</p></article>
          </div>
        </section>

        <ProgramShowcase programs={showcasePrograms} />

        <section className="processHome sectionShell" id="process">
          <div className="sectionTitle split">
            <div><p className="eyebrow">PHASES OF THERAPY</p><h2>치료 과정 안내</h2></div>
            <p>병원이나 다른 센터에서 받은 검사 결과 또는 하모니 아동발달클리닉에서 받은 검사 결과를 토대로 상담과 치료 방향을 함께 확인합니다.</p>
          </div>
          <ol className="processSteps">
            {therapyProcess.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><b>{step}</b></li>)}
          </ol>
          <Link className="processLink" href="/programs#process">치료 과정 자세히 보기 →</Link>
        </section>

        <section className="locations sectionShell" id="locations">
          <div className="sectionTitle split">
            <div><p className="eyebrow">OUR CENTERS</p><h2>가까운 곳에서,<br />각자의 방식으로 함께합니다.</h2></div>
            <p>각 지점은 같은 하모니의 철학을 공유하면서 치료사, 프로그램, 이벤트와 운영 정보를 지점별로 관리합니다.</p>
          </div>
          <CenterSlider centers={centers} />
        </section>

        <section className="contactStrip" id="contact">
          <div><p className="eyebrow">CONTACT</p><h2>어떤 도움이 필요한지 먼저 들려주세요.</h2><p className="contactDetails">{brandContact.email} · {brandContact.phone}</p></div>
          <div className="contactActions">
            <a className="primaryButton light" href={`tel:${brandContact.phone.replace(/-/g, "")}`}>전화 상담 <span>→</span></a>
            <a className="contactMail" href={`mailto:${brandContact.email}`}>이메일 문의</a>
          </div>
        </section>

        <SiteFooter />
      </main>
    </LegalModalProvider>
  );
}
