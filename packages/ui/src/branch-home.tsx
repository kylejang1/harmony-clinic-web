import Link from "next/link";
import { LegalModalProvider } from "./legal-modal";
import { SiteFooter } from "./site-footer";
import { BranchHeader, type BranchSiteConfig } from "./branch-site-shared";

export function BranchHome({ config }: { config: BranchSiteConfig }) {
  const base = `/${config.code}`;
  const programs = config.programs ?? [];
  const therapists = config.therapists ?? [];
  const events = config.events ?? [];
  const gallery = config.gallery ?? [];
  const spaceHighlights = config.spaceHighlights ?? [];

  return (
    <LegalModalProvider>
      <main className="branchSite branchOverview">
        <section className="branchHero">
          <BranchHeader config={config} overlay />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="branchHeroImage" src={config.heroImage} alt={`${config.name} 공간`} />
          <div className="branchHeroShade" />
          <div className="branchHeroCopy">
            <p className="eyebrow">{config.heroKicker}</p>
            <h1>{config.heroTitle}</h1>
            <p>{config.heroDescription}</p>
            <Link className="primaryButton" href={`${base}/contact`}>상담 문의 <span>→</span></Link>
          </div>
          <p className="branchHeroLabel">{config.englishName}</p>
        </section>

        <section className="branchPhilosophy contentShell">
          <div className="branchPhilosophyIntro">
            <p className="eyebrow">OUR PHILOSOPHY</p>
            <h2>{config.introTitle}</h2>
            <p>{config.introBody}</p>
          </div>
          <div className="branchPhilosophyGrid">
            <article><span>♡</span><h3>이해</h3><p>마음과 현재의 어려움을 깊이 들여다봅니다.</p></article>
            <article><span>◎</span><h3>연결</h3><p>아이와 일상, 보호자를 자연스럽게 이어갑니다.</p></article>
            <article><span>⌁</span><h3>성장</h3><p>오늘의 작은 변화를 더 큰 내일로 이어갑니다.</p></article>
          </div>
          <Link className="branchSectionMore" href={`${base}/about`}>센터 소개 자세히 보기 →</Link>
        </section>

        {programs.length ? (
          <section className="branchSection branchPrograms contentShell">
            <div className="sectionHeading compact"><p className="eyebrow">OUR PROGRAM</p><h2>이 지점에서 만나는 프로그램</h2></div>
            <div className="branchProgramGrid overview">
              {programs.slice(0, 8).map((program, i) => (
                <article key={program.title}><span>{String(i + 1).padStart(2,"0")}</span><h3>{program.title}</h3><p>{program.summary}</p></article>
              ))}
            </div>
            <Link className="branchSectionMore" href={`${base}/programs`}>프로그램 전체 보기 →</Link>
          </section>
        ) : null}

        {(gallery.length || spaceHighlights.length) ? (
          <section className="branchSection branchSpace contentShell">
            <div className="sectionHeading compact"><p className="eyebrow">OUR SPACE</p><h2>아이를 위한 따뜻하고 편안한 공간</h2></div>
            {gallery.length ? <div className="spaceRail overview">{gallery.slice(0, 4).map((src, i) => <img key={`${src}-${i}`} src={src} alt={`${config.name} 공간 ${i+1}`} />)}</div> : null}
            {spaceHighlights.length ? <ul className="spaceHighlights">{spaceHighlights.slice(0, 4).map((item) => <li key={item}>{item}</li>)}</ul> : null}
            <Link className="branchSectionMore" href={`${base}/space`}>공간 자세히 보기 →</Link>
          </section>
        ) : null}

        {therapists.length ? (
          <section className="branchSection branchTeam contentShell">
            <div className="sectionHeading compact"><p className="eyebrow">OUR TEAM</p><h2>함께하는 치료사</h2></div>
            <div className="therapistGrid">{therapists.slice(0, 4).map((therapist) => (
              <article key={therapist.name}>
                <div className="therapistImage">{therapist.image ? <img src={therapist.image} alt={therapist.name} /> : <span>{therapist.name.slice(0,1)}</span>}</div>
                <p className="eyebrow">{therapist.role}</p><h3>{therapist.name}</h3><p>{therapist.specialties.join(" · ")}</p>
              </article>
            ))}</div>
            <Link className="branchSectionMore" href={`${base}/therapists`}>치료사 전체 보기 →</Link>
          </section>
        ) : null}

        {events.length ? (
          <section className="branchSection contentShell">
            <div className="sectionHeading compact"><p className="eyebrow">EVENT & NEWS</p><h2>{config.name}의 새로운 소식</h2></div>
            <div className="eventList">{events.slice(0, 3).map((event) => (
              <article key={event.title}><span>{event.label}</span><div>{event.href ? <Link href={event.href}><h3>{event.title}</h3></Link> : <h3>{event.title}</h3>}<p>{event.summary}</p></div><time>{event.period}</time></article>
            ))}</div>
            <Link className="branchSectionMore" href={`${base}/events`}>이벤트 전체 보기 →</Link>
          </section>
        ) : null}

        <section className="branchOverviewVisit contentShell">
          <div>
            <p className="eyebrow">LOCATION</p>
            <h2>{config.name}</h2>
            {config.address ? <p>{config.address}</p> : <p>지점 방문 정보는 확인되는 대로 안내합니다.</p>}
          </div>
          {config.phone ? <div className="branchOverviewPhone"><span>상담 문의</span><strong>{config.phone}</strong></div> : null}
          <Link className="primaryButton" href={`${base}/contact`}>오시는 길 · 상담 <span>→</span></Link>
        </section>

        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}
