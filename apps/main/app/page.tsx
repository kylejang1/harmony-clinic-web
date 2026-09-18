import Link from "next/link";
import { brandPrograms, centers } from "@harmony/content";
import { CenterSlider, LegalModalProvider, SiteFooter, SiteHeader } from "@harmony/ui";

const mainPrograms = ["language", "music", "art", "cognitive", "intelligence"]
  .map((slug) => brandPrograms.find((program) => program.slug === slug))
  .filter(Boolean);

export default function HomePage() {
  return (
    <LegalModalProvider>
      <main>
        <section className="hero" id="top">
          <SiteHeader items={[
            { label: "ABOUT", href: "#about" },
            { label: "PROGRAM", href: "/programs" },
            { label: "LOCATIONS", href: "#locations" },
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
            <Link className="primaryButton" href="/programs">프로그램 보기 <span>→</span></Link>
          </div>
        </section>

        <section className="philosophy sectionShell" id="about">
          <div className="sectionTitle center">
            <p className="eyebrow">OUR PHILOSOPHY</p>
            <h2>마음을 이해하고,<br />더 넓은 세상과 연결하며 함께 성장합니다.</h2>
          </div>
          <div className="philosophyGrid">
            <article><span>01</span><div className="philosophyIcon">♡</div><h3>이해</h3><p>마음과 현재의 어려움을 깊이 들여다봅니다.</p></article>
            <article><span>02</span><div className="philosophyIcon">◎</div><h3>연결</h3><p>치료실에서 시작된 변화가 일상으로 이어지게 합니다.</p></article>
            <article><span>03</span><div className="philosophyIcon">⌁</div><h3>성장</h3><p>오늘의 작은 변화를 더 큰 내일로 이어갑니다.</p></article>
          </div>
        </section>

        <section className="programPreview sectionShell">
          <div className="sectionTitle split">
            <div><p className="eyebrow">OUR PROGRAM</p><h2>다양한 가능성을 만나는<br />전문 프로그램</h2></div>
            <Link href="/programs">프로그램 전체 보기 →</Link>
          </div>
          <div className="programCards">
            {mainPrograms.map((program, i) => program ? (
              <Link href={`/programs#${program.slug}`} className="programCard" key={program.slug}>
                <div className="programPhoto"><img src={`/programs/${program.slug}.webp`} alt={program.title} /></div>
                <span>{String(i + 1).padStart(2, "0")}</span><h3>{program.title}</h3><p>{program.summary}</p>
              </Link>
            ) : null)}
          </div>
        </section>

        <section className="locations sectionShell" id="locations">
          <div className="sectionTitle split">
            <div><p className="eyebrow">OUR CENTERS</p><h2>가까운 곳에서,<br />각자의 방식으로 함께합니다.</h2></div>
            <p>지점마다 프로그램, 치료사, 이벤트와 운영 정보가 독립적으로 관리됩니다.</p>
          </div>
          <CenterSlider centers={centers} />
        </section>

        <section className="contactStrip" id="contact">
          <div><p className="eyebrow">CONTACT</p><h2>어떤 도움이 필요한지 먼저 들려주세요.</h2></div>
          <a className="primaryButton light" href="tel:0220881582">상담 문의 <span>→</span></a>
        </section>

        <SiteFooter businessLine="하모니 발달클리닉 · 대표자 배지예 · 대표번호 02-2088-1582" />
      </main>
    </LegalModalProvider>
  );
}
