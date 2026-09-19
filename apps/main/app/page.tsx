import Link from "next/link";
import { brandPrograms, brandStory, centers } from "@harmony/content";
import { CenterSlider, LegalModalProvider, MainSectionPaging, ProgramShowcase, SiteFooter, SiteHeader } from "@harmony/ui";
import { fetchPublicBoards, getEventMetadata, getLocationLabel } from "../lib/boards";
import { formatEventPeriod } from "../lib/events";

const showcaseSlugs = ["language", "music", "art", "cognitive", "intelligence"];
const showcasePrograms = showcaseSlugs.flatMap((slug) => {
  const program = brandPrograms.find((item) => item.slug === slug);
  return program ? [{ ...program, image: `/programs/${slug}.webp` }] : [];
});

function formatNoticeDate(value: string | null, fallback: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date(value ?? fallback));
}

export default async function HomePage() {
  const [noticeRows, eventRows] = await Promise.all([
    fetchPublicBoards("NOTICE"),
    fetchPublicBoards("EVENT")
  ]);
  const notices = noticeRows.slice(0, 10);
  const events = eventRows.slice(0, 4);

  return (
    <LegalModalProvider>
      <main>
        <MainSectionPaging />
        <section className="hero" id="top" data-header-theme="light" data-nav-key="#top">
          <SiteHeader items={[
            { label: "HOME", href: "#top" },
            { label: "ABOUT", href: "#about" },
            {
              label: "PROGRAM",
              href: "#program",
              children: [
                {
                  label: "치료·상담 프로그램",
                  href: "/programs#therapy",
                  children: [
                    { label: "개별 프로그램", href: "/programs#individual" },
                    { label: "그룹 프로그램", href: "/programs#group-program" },
                    { label: "영어 프로그램", href: "/programs#english-program" },
                    { label: "온라인 프로그램", href: "/programs#online-program" }
                  ]
                },
                {
                  label: "검사 프로그램",
                  href: "/programs#assessment",
                  children: [
                    { label: "지능검사", href: "/programs#intelligence-assessment" },
                    { label: "발달검사", href: "/programs#development-assessment" },
                    { label: "심리검사", href: "/programs#psychology-assessment" },
                    { label: "풀배터리검사", href: "/programs#full-battery-assessment" },
                    { label: "언어발달 진단 검사", href: "/programs#language-assessment-menu" }
                  ]
                },
                { label: "치료 과정 안내", href: "/programs#process" }
              ]
            },
            {
              label: "COMMUNITY",
              href: "#community",
              children: [
                { label: "공지사항", href: "/notices" },
                { label: "이벤트", href: "/events" },
                { label: "1:1 문의", href: "/inquiry" }
              ]
            },
            {
              label: "CENTERS",
              href: "#centers",
              children: [
                { label: "강남 본점", href: "/gangnam" },
                { label: "대전 유성점", href: "/daejeon" }
              ]
            }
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

        <section className="homeCommunity sectionShell" id="community" data-header-theme="light" data-nav-key="#community">
          <div className="homeCommunityHeading">
            <p className="eyebrow">COMMUNITY</p>
          </div>

          <div className="homeCommunityGrid">
            <div className="homeCommunityNotices">
              <div className="homeCommunityPanelHeader">
                <div>
                  <span>NOTICE</span>
                  <h3>공지사항</h3>
                </div>
                <Link href="/notices">전체 보기 <span>→</span></Link>
              </div>

              <div className="homeNoticeList">
                {notices.length ? notices.map((notice) => (
                  <Link className="homeNoticeRow" href={`/notices/${notice.id}`} key={notice.id}>
                    <div className="homeNoticeMeta">
                      {notice.is_pinned ? <span>중요</span> : null}
                      <b>{getLocationLabel(notice.location_id)}</b>
                      <time>{formatNoticeDate(notice.published_at, notice.created_at)}</time>
                    </div>
                    <h3>{notice.title}</h3>
                    <i aria-hidden="true">→</i>
                  </Link>
                )) : (
                  <div className="homeNoticeEmpty"><p>등록된 공지사항이 없습니다.</p></div>
                )}
              </div>
            </div>

            <div className="homeCommunitySide">
              <div className="homeCommunityEvents">
                <div className="homeCommunityPanelHeader">
                  <div>
                    <span>EVENT</span>
                    <h3>이벤트</h3>
                  </div>
                  <Link href="/events">전체 보기 <span>→</span></Link>
                </div>

                <div className="homeEventList">
                  {events.length ? events.map((event) => {
                    const metadata = getEventMetadata(event);
                    return (
                      <Link className="homeEventRow" href={`/events/${event.id}`} key={event.id}>
                        <div className="homeEventThumb">
                          {metadata.imageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={metadata.imageUrl} alt="" />
                          ) : <span>EVENT</span>}
                        </div>
                        <div className="homeEventRowCopy">
                          <div className="homeEventMeta">
                            <b>{getLocationLabel(event.location_id)}</b>
                            <time>{formatEventPeriod(event)}</time>
                          </div>
                          <h3>{event.title}</h3>
                        </div>
                        <i aria-hidden="true">→</i>
                      </Link>
                    );
                  }) : (
                    <div className="homeNoticeEmpty"><p>현재 등록된 이벤트가 없습니다.</p></div>
                  )}
                </div>
              </div>

              <Link className="homeInquiryCard" href="/inquiry">
                <div>
                  <span>1:1 INQUIRY</span>
                  <h3>상담 문의</h3>
                  <p>문의 내용을 남기면 확인 후 입력하신 이메일로 회신합니다.</p>
                </div>
                <b>문의 작성 <span>→</span></b>
              </Link>
            </div>
          </div>
        </section>

        <section className="locations sectionShell" id="centers" data-header-theme="light" data-nav-key="#centers">
          <div className="sectionTitle split">
            <div><p className="eyebrow">OUR CENTERS</p><h2>가까운 지점을 선택해<br />상담과 방문 정보를 확인하세요.</h2></div>
            <p>각 지점의 프로그램, 치료사, 이벤트, 주소와 교통 정보는 지점 페이지에서 독립적으로 안내합니다.</p>
          </div>
          <CenterSlider centers={centers} />
        </section>

        <SiteFooter />
      </main>
    </LegalModalProvider>
  );
}
