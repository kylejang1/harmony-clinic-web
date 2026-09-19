import Link from "next/link";
import { SiteFooter } from "@harmony/ui";
import { BoardHeader, type CommunityLocation } from "../../components/board-header";
import { fetchPublicBoards, getLocationLabel, HARMONY_LOCATIONS } from "../../lib/boards";
import { websiteHtmlToText } from "../../lib/public-html";

function formatDate(value: string | null, fallback: string) {
  return new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(value ?? fallback));
}

function parseLocation(value?: string): CommunityLocation | undefined {
  return value === "gangnam" || value === "daejeon" ? value : undefined;
}

export default async function NoticesPage({ searchParams }: { searchParams: Promise<{ location?: string }> }) {
  const params = await searchParams;
  const locationKey = parseLocation(params.location);
  const locationId = locationKey ? HARMONY_LOCATIONS[locationKey].id : null;
  const query = locationKey ? `?location=${locationKey}` : "";

  const notices = await fetchPublicBoards("NOTICE", locationId);

  return (
    <main className="boardPage">
      <BoardHeader active="notice" location={locationKey} />
      <section className="boardHero sectionShell">
        <p className="eyebrow">NOTICE</p>
        <h1>공지사항</h1>
        <p>{locationKey ? `${HARMONY_LOCATIONS[locationKey].name} 공지사항입니다.` : "메인 홈페이지 공지사항입니다."}</p>
      </section>

      <nav className="boardFilters sectionShell" aria-label="공지 지점 필터">
        <Link className={!locationKey ? "isActive" : ""} href="/notices">메인</Link>
        <Link className={locationKey === "gangnam" ? "isActive" : ""} href="/notices?location=gangnam">강남 본점</Link>
        <Link className={locationKey === "daejeon" ? "isActive" : ""} href="/notices?location=daejeon">대전 유성점</Link>
      </nav>

      <section className="boardList sectionShell">
        {notices.length ? notices.map((notice) => {
          const summary = websiteHtmlToText(notice.content);
          return (
          <Link className="boardListRow" href={`/notices/${notice.id}${query}`} key={notice.id}>
            <div className="boardListMeta">
              {notice.is_pinned ? <span className="boardPinned">중요</span> : null}
              <span>{getLocationLabel(notice.location_id)}</span>
              <time>{formatDate(notice.published_at, notice.created_at)}</time>
            </div>
            <h2>{notice.title}</h2>
            <p>{summary.slice(0, 150)}{summary.length > 150 ? "…" : ""}</p>
            <span className="boardRowArrow">→</span>
          </Link>
          );
        }) : (
          <div className="boardEmpty">
            <strong>등록된 공지사항이 없습니다.</strong>
            <p>새 공지가 등록되면 이곳에 표시됩니다.</p>
          </div>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
