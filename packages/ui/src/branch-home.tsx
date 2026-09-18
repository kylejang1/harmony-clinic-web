import Link from "next/link";
import { brandContact } from "@harmony/content";
import { SiteHeader } from "./site-header";
import { SiteFooter, type FooterBusinessInfo } from "./site-footer";
import { LegalModalProvider } from "./legal-modal";
import { KakaoRoughMap } from "./kakao-rough-map";

export type BranchTherapist = { name: string; role: string; specialties: string[]; image?: string };
export type BranchEvent = { title: string; label: string; period: string; summary: string };
export type BranchProgram = { title: string; summary: string };
export type BranchVisitDetail = { label: string; lines: string[] };
export type BranchSiteConfig = {
  code: string;
  name: string;
  englishName: string;
  heroImage: string;
  heroKicker: string;
  heroTitle: string;
  heroDescription: string;
  introTitle: string;
  introBody: string;
  phone?: string;
  address?: string;
  hours?: string[];
  programs?: BranchProgram[];
  therapists?: BranchTherapist[];
  events?: BranchEvent[];
  gallery?: string[];
  spaceHighlights?: string[];
  visitDetails?: BranchVisitDetail[];
  mapLinks?: { naver?: string; kakao?: string };
  mapEmbed?: { timestamp: string; key: string };
  businessInfo?: FooterBusinessInfo | null;
};

function getBranchNav(config: BranchSiteConfig) {
  const base = `/${config.code}`;
  return [
    { label: "센터 소개", href: `${base}/about` },
    { label: "프로그램", href: `${base}/programs` },
    { label: "치료사", href: `${base}/therapists` },
    { label: "이벤트", href: `${base}/events` },
    { label: "공간", href: `${base}/space` },
    { label: "상담문의", href: `${base}/contact` }
  ];
}

function BranchHeader({ config, overlay = false }: { config: BranchSiteConfig; overlay?: boolean }) {
  const base = `/${config.code}`;
  return (
    <div className={overlay ? "branchOverlayHeader" : "branchSubHeader"}>
      <SiteHeader items={getBranchNav(config)} compact homeHref={base} />
    </div>
  );
}

function BranchPageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="branchPageIntro contentShell">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}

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
              <article key={event.title}><span>{event.label}</span><div><h3>{event.title}</h3><p>{event.summary}</p></div><time>{event.period}</time></article>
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

export function BranchAboutPage({ config }: { config: BranchSiteConfig }) {
  return (
    <LegalModalProvider>
      <main className="branchSite branchSubpage">
        <BranchHeader config={config} />
        <BranchPageIntro eyebrow={`ABOUT ${config.englishName}`} title={config.introTitle} description={config.introBody} />
        <section className="branchAboutBody contentShell">
          <div>
            <p className="eyebrow">HARMONY CLINIC</p>
            <h2>아이와 보호자의 이야기를 함께 듣습니다.</h2>
          </div>
          <div>
            <p>초기 상담과 필요한 진단평가를 통해 현재의 강점과 어려움을 구체적으로 확인하고, 개개인의 필요에 맞는 치료·상담 방향을 안내합니다.</p>
            <p>지점마다 실제 운영 프로그램과 치료사, 이벤트는 독립적으로 관리되며 같은 하모니의 치료 철학과 디자인 체계를 공유합니다.</p>
          </div>
        </section>
        <section className="branchPhilosophy contentShell subpage">
          <div className="branchPhilosophyGrid">
            <article><span>♡</span><h3>이해</h3><p>마음과 현재의 어려움을 깊이 들여다봅니다.</p></article>
            <article><span>◎</span><h3>연결</h3><p>아이와 일상, 보호자를 자연스럽게 이어갑니다.</p></article>
            <article><span>⌁</span><h3>성장</h3><p>오늘의 작은 변화를 더 큰 내일로 이어갑니다.</p></article>
          </div>
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}

export function BranchProgramsPage({ config }: { config: BranchSiteConfig }) {
  const programs = config.programs ?? [];
  return (
    <LegalModalProvider>
      <main className="branchSite branchSubpage">
        <BranchHeader config={config} />
        <BranchPageIntro eyebrow="PROGRAMS" title="이 지점에서 운영하는 프로그램" description="지점에서 실제 운영하는 치료·상담·검사 프로그램을 안내합니다." />
        <section className="branchProgramsPage contentShell">
          {programs.length ? <div className="branchProgramGrid detail">{programs.map((program, index) => (
            <article key={program.title}><span>{String(index + 1).padStart(2,"0")}</span><h3>{program.title}</h3><p>{program.summary}</p></article>
          ))}</div> : <p className="branchEmptyState">지점별 프로그램 정보를 준비 중입니다.</p>}
          <Link className="branchTextLink" href="/programs">하모니 전체 프로그램 상세 보기 →</Link>
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}

export function BranchTherapistsPage({ config }: { config: BranchSiteConfig }) {
  const therapists = config.therapists ?? [];
  return (
    <LegalModalProvider>
      <main className="branchSite branchSubpage">
        <BranchHeader config={config} />
        <BranchPageIntro eyebrow="OUR TEAM" title="함께하는 치료사" description="치료사 구성과 전문 분야는 지점별로 독립적으로 안내합니다." />
        <section className="branchTeamPage contentShell">
          {therapists.length ? <div className="therapistGrid">{therapists.map((therapist) => (
            <article key={therapist.name}>
              <div className="therapistImage">{therapist.image ? <img src={therapist.image} alt={therapist.name} /> : <span>{therapist.name.slice(0,1)}</span>}</div>
              <p className="eyebrow">{therapist.role}</p><h3>{therapist.name}</h3><p>{therapist.specialties.join(" · ")}</p>
            </article>
          ))}</div> : <p className="branchEmptyState">지점 치료사 정보를 준비 중입니다.</p>}
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}

export function BranchEventsPage({ config }: { config: BranchSiteConfig }) {
  const events = config.events ?? [];
  return (
    <LegalModalProvider>
      <main className="branchSite branchSubpage">
        <BranchHeader config={config} />
        <BranchPageIntro eyebrow="EVENT & NEWS" title={`${config.name}의 새로운 소식`} description="모집 프로그램, 행사와 지점 소식을 이 지점에서 독립적으로 관리합니다." />
        <section className="branchEventsPage contentShell">
          {events.length ? <div className="eventList">{events.map((event) => (
            <article key={event.title}><span>{event.label}</span><div><h3>{event.title}</h3><p>{event.summary}</p></div><time>{event.period}</time></article>
          ))}</div> : <p className="branchEmptyState">현재 등록된 이벤트가 없습니다.</p>}
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}

export function BranchSpacePage({ config }: { config: BranchSiteConfig }) {
  const gallery = config.gallery ?? [];
  const highlights = config.spaceHighlights ?? [];
  return (
    <LegalModalProvider>
      <main className="branchSite branchSubpage">
        <BranchHeader config={config} />
        <BranchPageIntro eyebrow="OUR SPACE" title="치료와 상담이 이루어지는 공간" description="아이와 보호자가 편안하게 머물 수 있도록 준비한 지점 공간을 소개합니다." />
        <section className="branchSpacePage contentShell">
          {gallery.length ? <div className="branchSpaceGallery">{gallery.map((src, i) => <img key={`${src}-${i}`} src={src} alt={`${config.name} 공간 ${i+1}`} />)}</div> : null}
          {highlights.length ? <ul className="spaceHighlights detail">{highlights.map((item) => <li key={item}>{item}</li>)}</ul> : null}
          {!gallery.length && !highlights.length ? <p className="branchEmptyState">공간 정보를 준비 중입니다.</p> : null}
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}

export function BranchContactPage({ config }: { config: BranchSiteConfig }) {
  const visitDetails = config.visitDetails ?? [];
  const hours = config.hours ?? [];
  const kakaoSearchUrl = config.address ? `https://map.kakao.com/link/search/${encodeURIComponent(config.address)}` : undefined;

  return (
    <LegalModalProvider>
      <main className="branchSite branchSubpage">
        <BranchHeader config={config} />
        <BranchPageIntro eyebrow={`CONTACT · ${config.englishName}`} title="오시는 길 · 상담문의" description="주소, 교통편과 상담 연락처를 지점별로 안내합니다." />
        <section className="branchContactPage contentShell">
          {config.address ? (
            <div className="branchContactMap">
              <KakaoRoughMap address={config.address} roughMap={config.mapEmbed} />
            </div>
          ) : <div className="branchContactMap empty"><p>지점 지도 정보를 준비 중입니다.</p></div>}

          <div className="branchContactInfo">
            <h2>{config.name}</h2>
            {config.address ? <p className="branchContactAddress">{config.address}</p> : null}
            <dl className="branchContactList">
              {config.phone ? <div><dt>전화</dt><dd>{config.phone}</dd></div> : null}
              {hours.length ? <div><dt>운영</dt><dd>{hours.map((line) => <span key={line}>{line}</span>)}</dd></div> : null}
              {visitDetails.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.lines.map((line) => <span key={line}>{line}</span>)}</dd></div>)}
              <div><dt>이메일</dt><dd>{brandContact.email}</dd></div>
            </dl>
            <div className="branchContactActions">
              <a className="primaryButton" href={`mailto:${brandContact.email}`}>이메일 상담 <span>→</span></a>
              {(config.mapLinks?.kakao || kakaoSearchUrl) ? <a className="branchMapLink" href={config.mapLinks?.kakao ?? kakaoSearchUrl} target="_blank" rel="noreferrer">카카오맵에서 보기 ↗</a> : null}
            </div>
          </div>
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}
