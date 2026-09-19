import Link from "next/link";
import { CommunityPreview } from "./community-preview";
import { LegalModalProvider } from "./legal-modal";
import { SiteFooter } from "./site-footer";
import { BranchHeader, type BranchSiteConfig } from "./branch-site-shared";

export function BranchHome({ config }: { config: BranchSiteConfig }) {
  const base = `/${config.code}`;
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

        <section className="branchSection branchNews contentShell">
          <CommunityPreview
            title={`${config.name}의 새로운 소식`}
            notices={notices}
            events={events}
            noticeHref={noticeHref}
            eventHref={eventHref}
            inquiryHref={inquiryHref}
            communityHref={communityHref}
            location={config.code}
          />
        </section>

        <section className="branchSection branchSpace contentShell">
          <div className="sectionHeading compact">
            <p className="eyebrow">OUR SPACE</p>
            <h2>편안하게 머물고 치료에 집중할 수 있는 공간</h2>
          </div>

          {spaces.length ? (
            <div className="branchSpaceCards overview">
              {spaces.slice(0, 4).map((space, index) => (
                <article className="branchSpaceCard" key={`${space.image}-${index}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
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

        <section className="branchOverviewVisit contentShell">
          <div>
            <p className="eyebrow">CONTACT</p>
            <h2>{config.name}</h2>
            {config.address ? <p>{config.address}</p> : <p>지점 방문 정보는 확인되는 대로 안내합니다.</p>}
          </div>

          {config.phone ? (
            <div className="branchOverviewPhone">
              <span>상담 문의</span>
              <strong>{config.phone}</strong>
            </div>
          ) : null}

          <Link className="primaryButton" href={`${base}/contact`}>오시는 길 · 상담 <span>→</span></Link>
        </section>

        <SiteFooter businessInfo={config.businessInfo ?? null} />
      </main>
    </LegalModalProvider>
  );
}
