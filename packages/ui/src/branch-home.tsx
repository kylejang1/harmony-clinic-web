import { brandContact } from "@harmony/content";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { LegalModalProvider } from "./legal-modal";

export type BranchTherapist = { name: string; role: string; specialties: string[]; image?: string };
export type BranchEvent = { title: string; label: string; period: string; summary: string };
export type BranchProgram = { title: string; summary: string };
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
  phone: string;
  address: string;
  hours: string[];
  programs: BranchProgram[];
  therapists: BranchTherapist[];
  events: BranchEvent[];
  gallery: string[];
  mapLinks?: { naver?: string; kakao?: string };
};

export function BranchHome({ config }: { config: BranchSiteConfig }) {
  const nav = [
    { label: "ABOUT", href: "#about" },
    { label: "PROGRAMS", href: "#programs" },
    { label: "TEAM", href: "#team" },
    { label: "EVENTS", href: "#events" },
    { label: "VISIT", href: "#visit" }
  ];

  return (
    <LegalModalProvider>
      <main className="branchSite">
        <section className="branchHero">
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

        <section className="branchIntro contentShell" id="about">
          <p className="eyebrow">ABOUT {config.englishName}</p>
          <h2>{config.introTitle}</h2>
          <p>{config.introBody}</p>
        </section>

        <section className="branchSection contentShell" id="programs">
          <div className="sectionHeading"><p className="eyebrow">PROGRAMS</p><h2>이 지점에서 만나는 프로그램</h2></div>
          <div className="branchProgramGrid">{config.programs.map((program, i) => (
            <article key={program.title}><span>{String(i + 1).padStart(2,"0")}</span><h3>{program.title}</h3><p>{program.summary}</p></article>
          ))}</div>
        </section>

        <section className="branchSection branchTeam contentShell" id="team">
          <div className="sectionHeading"><p className="eyebrow">OUR TEAM</p><h2>함께하는 치료사</h2></div>
          <div className="therapistGrid">{config.therapists.map((therapist) => (
            <article key={therapist.name}>
              <div className="therapistImage">{therapist.image ? <img src={therapist.image} alt={therapist.name} /> : <span>{therapist.name.slice(0,1)}</span>}</div>
              <p className="eyebrow">{therapist.role}</p><h3>{therapist.name}</h3><p>{therapist.specialties.join(" · ")}</p>
            </article>
          ))}</div>
        </section>

        <section className="branchSection contentShell" id="events">
          <div className="sectionHeading"><p className="eyebrow">EVENT & NEWS</p><h2>{config.name}의 새로운 소식</h2></div>
          <div className="eventList">{config.events.map((event) => (
            <article key={event.title}><span>{event.label}</span><div><h3>{event.title}</h3><p>{event.summary}</p></div><time>{event.period}</time></article>
          ))}</div>
        </section>

        <section className="branchSection contentShell">
          <div className="sectionHeading"><p className="eyebrow">SPACE</p><h2>치료와 상담이 이루어지는 공간</h2></div>
          <div className="spaceRail">{config.gallery.map((src, i) => <img key={src} src={src} alt={`${config.name} 공간 ${i+1}`} />)}</div>
        </section>

        <section className="branchVisit contentShell" id="visit">
          <div><p className="eyebrow">VISIT</p><h2>{config.name}</h2><p>{config.address}</p><p className="branchPhone">{config.phone}</p></div>
          <div className="hoursList">{config.hours.map((line) => <p key={line}>{line}</p>)}</div>
          <div className="mapButtons">
            {config.mapLinks?.naver ? <a href={config.mapLinks.naver} target="_blank" rel="noreferrer">네이버 지도 ↗</a> : null}
            {config.mapLinks?.kakao ? <a href={config.mapLinks.kakao} target="_blank" rel="noreferrer">카카오맵 ↗</a> : null}
          </div>
        </section>

        <section className="branchCta"><p className="eyebrow">CONTACT</p><h2>이 지점에 상담을 문의해보세요.</h2><a className="primaryButton light" href={`mailto:${brandContact.email}`}>상담 문의 <span>→</span></a></section>
        <SiteFooter businessLine={`${config.name} · ${config.address} · ${config.phone}`} />
      </main>
    </LegalModalProvider>
  );
}
