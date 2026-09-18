import { brandContact } from "@harmony/content";
import { SiteHeader } from "./site-header";
import { SiteFooter, type FooterBusinessInfo } from "./site-footer";
import { LegalModalProvider } from "./legal-modal";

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
  businessInfo?: FooterBusinessInfo | null;
};

export function BranchHome({ config }: { config: BranchSiteConfig }) {
  const programs = config.programs ?? [];
  const therapists = config.therapists ?? [];
  const events = config.events ?? [];
  const gallery = config.gallery ?? [];
  const spaceHighlights = config.spaceHighlights ?? [];
  const visitDetails = config.visitDetails ?? [];
  const hours = config.hours ?? [];
  const hasSpace = gallery.length > 0 || spaceHighlights.length > 0;
  const hasVisit = Boolean(config.address || config.phone || hours.length || visitDetails.length || config.mapLinks?.naver || config.mapLinks?.kakao);

  const nav = [
    { label: "ABOUT", href: "#about" },
    ...(programs.length ? [{ label: "PROGRAMS", href: "#programs" }] : []),
    ...(hasSpace ? [{ label: "SPACE", href: "#space" }] : []),
    ...(therapists.length ? [{ label: "TEAM", href: "#team" }] : []),
    ...(events.length ? [{ label: "EVENTS", href: "#events" }] : []),
    ...(hasVisit ? [{ label: "VISIT", href: "#visit" }] : []),
    { label: "CONTACT", href: "#contact" }
  ];

  return (
    <LegalModalProvider>
      <main className="branchSite">
        <section className="branchHero" data-header-theme="light" data-nav-key="#about">
          <SiteHeader items={nav} compact />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="branchHeroImage" src={config.heroImage} alt={`${config.name} 공간`} />
          <div className="branchHeroShade" />
          <div className="branchHeroCopy">
            <p className="eyebrow">{config.heroKicker}</p>
            <h1>{config.heroTitle}</h1>
            <p>{config.heroDescription}</p>
            <a className="primaryButton" href={`mailto:${brandContact.email}`}>상담 문의 <span>→</span></a>
          </div>
          <p className="branchHeroLabel">{config.englishName}</p>
        </section>

        <section className="branchPhilosophy contentShell" id="about" data-header-theme="light" data-nav-key="#about">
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
        </section>

        {programs.length ? (
          <section className="branchSection branchPrograms contentShell" id="programs" data-header-theme="light" data-nav-key="#programs">
            <div className="sectionHeading compact"><p className="eyebrow">OUR PROGRAM</p><h2>이 지점에서 만나는 프로그램</h2></div>
            <div className="branchProgramGrid">{programs.map((program, i) => (
              <article key={program.title}><span>{String(i + 1).padStart(2,"0")}</span><h3>{program.title}</h3><p>{program.summary}</p></article>
            ))}</div>
          </section>
        ) : null}

        {hasSpace ? (
          <section className="branchSection branchSpace contentShell" id="space" data-header-theme="light" data-nav-key="#space">
            <div className="sectionHeading compact"><p className="eyebrow">OUR SPACE</p><h2>아이를 위한 따뜻하고 편안한 공간</h2></div>
            {gallery.length ? <div className="spaceRail">{gallery.map((src, i) => <img key={src} src={src} alt={`${config.name} 공간 ${i+1}`} />)}</div> : null}
            {spaceHighlights.length ? <ul className="spaceHighlights">{spaceHighlights.map((item) => <li key={item}>{item}</li>)}</ul> : null}
          </section>
        ) : null}

        {therapists.length ? (
          <section className="branchSection branchTeam contentShell" id="team" data-header-theme="light" data-nav-key="#team">
            <div className="sectionHeading compact"><p className="eyebrow">OUR TEAM</p><h2>함께하는 치료사</h2></div>
            <div className="therapistGrid">{therapists.map((therapist) => (
              <article key={therapist.name}>
                <div className="therapistImage">{therapist.image ? <img src={therapist.image} alt={therapist.name} /> : <span>{therapist.name.slice(0,1)}</span>}</div>
                <p className="eyebrow">{therapist.role}</p><h3>{therapist.name}</h3><p>{therapist.specialties.join(" · ")}</p>
              </article>
            ))}</div>
          </section>
        ) : null}

        {events.length ? (
          <section className="branchSection contentShell" id="events" data-header-theme="light" data-nav-key="#events">
            <div className="sectionHeading compact"><p className="eyebrow">EVENT & NEWS</p><h2>{config.name}의 새로운 소식</h2></div>
            <div className="eventList">{events.map((event) => (
              <article key={event.title}><span>{event.label}</span><div><h3>{event.title}</h3><p>{event.summary}</p></div><time>{event.period}</time></article>
            ))}</div>
          </section>
        ) : null}

        {hasVisit ? (
          <section className="branchVisit contentShell" id="visit" data-header-theme="light" data-nav-key="#visit">
            <div className="branchVisitIdentity">
              <p className="eyebrow">LOCATION</p>
              <h2>{config.name}</h2>
              {config.address ? <p>{config.address}</p> : null}
            </div>
            <div className="branchVisitContact">
              {config.phone ? <p className="branchPhone">{config.phone}</p> : null}
              {hours.map((line) => <p key={line}>{line}</p>)}
            </div>
            <div className="branchVisitDetails">
              {visitDetails.slice(0, 2).map((detail) => (
                <div className="visitDetail" key={detail.label}>
                  <span>{detail.label}</span>
                  {detail.lines.map((line) => <p key={line}>{line}</p>)}
                </div>
              ))}
            </div>
            <div className="mapButtons">
              {config.mapLinks?.naver ? <a href={config.mapLinks.naver} target="_blank" rel="noreferrer">네이버 지도 ↗</a> : null}
              {config.mapLinks?.kakao ? <a href={config.mapLinks.kakao} target="_blank" rel="noreferrer">카카오맵 ↗</a> : null}
            </div>
          </section>
        ) : null}

        <section className="branchCta compact" id="contact" data-header-theme="dark" data-nav-key="#contact">
          <div><p className="eyebrow">CONTACT</p><h2>상담이 필요하시면 문의해주세요.</h2></div>
          <a className="primaryButton light" href={`mailto:${brandContact.email}`}>상담 문의 <span>→</span></a>
        </section>
        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}