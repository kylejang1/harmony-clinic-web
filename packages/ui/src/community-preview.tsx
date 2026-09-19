import Link from "next/link";
import type { BranchEvent, BranchNotice } from "./branch-site-shared";

function withLocation(href: string, location?: string) {
  if (!location) return href;
  return href.includes("?") ? `${href}&location=${location}` : `${href}?location=${location}`;
}

export function CommunityPreview({
  title,
  notices,
  events,
  noticeHref,
  eventHref,
  inquiryHref,
  communityHref,
  location,
  compact = false
}: {
  title: string;
  notices: BranchNotice[];
  events: BranchEvent[];
  noticeHref: string;
  eventHref: string;
  inquiryHref: string;
  communityHref?: string;
  location?: string;
  compact?: boolean;
}) {
  return (
    <>
      {!compact ? (
        <div className="sectionHeading compact branchCommunityHeading">
          <div>
            <p className="eyebrow">COMMUNITY</p>
            <h2>{title}</h2>
          </div>
          <div className="branchCommunityLinks">
            <Link href={noticeHref}>공지사항</Link>
            <Link href={eventHref}>이벤트</Link>
            <Link href={inquiryHref}>1:1 문의</Link>
          </div>
        </div>
      ) : null}

      <div className="branchNewsGrid">
        <div className="branchNewsPanel">
          <div className="branchNewsPanelHeader">
            <div><span>NOTICE</span><h3>공지사항</h3></div>
            <Link href={noticeHref}>전체 보기 →</Link>
          </div>
          <div className="branchNewsList">
            {notices.length ? notices.slice(0, 3).map((notice) => (
              <Link
                className="branchNewsRow"
                href={withLocation(notice.href ?? "/notices", location)}
                key={notice.title}
              >
                <span>{notice.label}</span>
                <div><h4>{notice.title}</h4><p>{notice.summary}</p></div>
                <time>{notice.date}</time>
              </Link>
            )) : <p className="branchNewsEmpty">등록된 공지사항이 없습니다.</p>}
          </div>
        </div>

        <div className="branchNewsPanel">
          <div className="branchNewsPanelHeader">
            <div><span>EVENT</span><h3>이벤트</h3></div>
            <Link href={eventHref}>전체 보기 →</Link>
          </div>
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
                ? <Link className="branchNewsRow" href={withLocation(event.href, location)} key={event.title}>{row}</Link>
                : <div className="branchNewsRow" key={event.title}>{row}</div>;
            }) : <p className="branchNewsEmpty">현재 등록된 이벤트가 없습니다.</p>}
          </div>
        </div>
      </div>

      {compact ? (
        <div className="branchCommunityFooterActions">
          <Link href={inquiryHref}>1:1 문의 →</Link>
          {communityHref ? <Link href={communityHref}>커뮤니티 전체 보기 →</Link> : null}
        </div>
      ) : communityHref ? (
        <Link className="branchSectionMore" href={communityHref}>커뮤니티 전체 보기 →</Link>
      ) : null}
    </>
  );
}
