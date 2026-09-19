import Link from "next/link";
import { LegalModalProvider } from "./legal-modal";
import { SiteFooter } from "./site-footer";
import { BranchHeader, type BranchSiteConfig } from "./branch-site-shared";

function withLocation(href: string, location: string) {
  return href.includes("?") ? `${href}&location=${location}` : `${href}?location=${location}`;
}

export function BranchHome({ config }: { config: BranchSiteConfig }) {
  const base = `/${config.code}`;
  const programs = config.programs ?? [];
  const therapists = config.therapists ?? [];
  const notices = config.notices ?? [];
  const events = config.events ?? [];
  const fallbackGallery = config.gallery ?? [];
  const fallbackHighlights = config.spaceHighlights ?? [];
  const spaces = config.spaces ?? fallbackGallery.map((image, index) => ({
    image,
    title: `공간 ${String(index + 1).padStart(2, "0")}`,
    description: fallbackHighlights[index] ?? "지점 공간을 소개합니다."
  }));
  const noticeHref = `/notices?location=${config.code}`;
  const eventHref = `/events?location=${config.code}`;
  const inquiryHref = `/inquiry?location=${config.code}`;
  const communityHref = `/community?location=${config.code}`;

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
            <Link className="primaryButton" href={inquiryHref}>상담 문의 <span>→</span></Link>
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

        <section className="branchSection branchPrograms contentShell">
          <div className="sectionHeading compact"><p className="eyebrow">OUR PROGRAM</p><h2>이 지점에서 만나는 프로그램</h2></div>
          {programs.length ? (
            <div className="branchProgramGrid overview">
              {programs.slice(0, 8).map((program, i) => (
                <article key={program.title}><span>{String(i + 1).padStart(2,"0")}</span><h3>{program.title}</h3><p>{program.summary}</p></article>
              ))}
            </div>
          ) : <p className="branchEmptyState">지점 프로그램 정보를 준비 중입니다.</p>}
          <Link className="branchSectionMore" href={`${base}/programs`}>프로그램 전체 보기 →</Link>
        </section>

        <section className="branchSection branchSpace contentShell">
          <div className="sectionHeading compact"><p className="eyebrow">OUR SPACE</p><h2>편안하게 머물고 치료에 집중할 수 있는 공간</h2></div>
          {spaces.length ? (
            <div className="branchSpaceCards overview">
              {spaces.slice(0, 4).map((space, index) => (
                <article className="branchSpaceCard" key={`${space.image}-${index}`}>
                  <img src={space.image} alt={`${config.name} ${space.title}`} />
                  <div className="branchSpaceCardCopy">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h3>{space.title}</h3>
                    <p>{space.description}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : <p className="branchEmptyState">공간 정보를 준비 중입니다.</p>}
          <Link className="branchSectionMore" href={`${base}/space`}>공간 자세히 보기 →</Link>
        </section>

        <section className="branchSection branchTeam contentShell">
          <div className="sectionHeading compact"><p className="eyebrow">OUR TEAM</p><h2>함께하는 치료사</h2></div>
          {therapists.some((therapist) => therapist.isPlaceholder) ? <p className="therapistSampleNotice">현재 프로필은 화면 구성 확인용 샘플입니다. 실제 치료사 정보로 교체될 예정입니다.</p> : null}
          {therapists.length ? (
            <div className="therapistGrid">{therapists.slice(0, 4).map((therapist) => (
              <article key={therapist.name}>
                <div className="therapistImage">{therapist.image ? <img src={therapist.image} alt={therapist.name} /> : <span>{therapist.isPlaceholder ? therapist.name.slice(-1) : therapist.name.slice(0,1)}</span>}</div>
                <div className="therapistRoleLine"><p className="eyebrow">{therapist.role}</p>{therapist.isPlaceholder ? <span className="therapistSampleBadge">SAMPLE</span> : null}</div>
                <h3>{therapist.name}</h3><p>{therapist.specialties.join(" · ")}</p>
              </article>
            ))}</div>
          ) : <p className="branchEmptyState">치료사 정보를 준비 중입니다.</p>}
          <Link className="branchSectionMore" href={`${base}/therapists`}>치료사 전체 보기 →</Link>
        </section>

        <section className="branchSection branchNews contentShell">
          <div className="sectionHeading compact branchCommunityHeading">
            <div><p className="eyebrow">COMMUNITY</p><h2>{config.name}의 새로운 소식</h2></div>
            <div className="branchCommunityLinks">
              <Link href={noticeHref}>공지사항</Link>
              <Link href={eventHref}>이벤트</Link>
              <Link href={inquiryHref}>1:1 문의</Link>
            </div>
          </div>
          <div className="branchNewsGrid">
            <div className="branchNewsPanel">
              <div className="branchNewsPanelHeader"><div><span>NOTICE</span><h3>공지사항</h3></div><Link href={noticeHref}>전체 보기 →</Link></div>
              <div className="branchNewsList">
                {notices.length ? notices.slice(0, 3).map((notice) => (
                  <Link className="branchNewsRow" href={withLocation(notice.href ?? "/notices", config.code)} key={notice.title}>
                    <span>{notice.label}</span>
                    <div><h4>{notice.title}</h4><p>{notice.summary}</p></div>
                    <time>{notice.date}</time>
                  </Link>
                )) : <p className="branchNewsEmpty">등록된 공지사항이 없습니다.</p>}
              </div>
            </div>
            <div className="branchNewsPanel">
              <div className="branchNewsPanelHeader"><div><span>EVENT</span><h3>이벤트</h3></div><Link href={eventHref}>전체 보기 →</Link></div>
              <div className="branchNewsList">
                {events.length ? events.slice(0, 3).map((event) => {
                  const row = (
                    <>
                      <span>{event.label}</span>
                      <div><h4>{event.title}</h4><p>{event.summary}</p></div>
                      <time>{event.period}</time>
                    </>
                  );
                  return event.href
                    ? <Link className="branchNewsRow" href={withLocation(event.href, config.code)} key={event.title}>{row}</Link>
                    : <div className="branchNewsRow" key={event.title}>{row}</div>;
                }) : <p className="branchNewsEmpty">현재 등록된 이벤트가 없습니다.</p>}
              </div>
            </div>
          </div>
          <Link className="branchSectionMore" href={communityHref}>커뮤니티 전체 보기 →</Link>
        </section>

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
