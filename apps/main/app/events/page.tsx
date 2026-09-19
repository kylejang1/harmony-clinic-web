import Link from "next/link";
import { SiteFooter } from "@harmony/ui";
import { BoardHeader, type CommunityLocation } from "../../components/board-header";
import {
  fetchPublicBoards,
  getEventMetadata,
  getLocationLabel,
  HARMONY_LOCATIONS,
} from "../../lib/boards";
import { formatEventPeriod } from "../../lib/events";
import { websiteHtmlToText } from "../../lib/public-html";

function parseLocation(value?: string): CommunityLocation | undefined {
  return value === "gangnam" || value === "daejeon" ? value : undefined;
}

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ location?: string }>;
}) {
  const params = await searchParams;
  const locationKey = parseLocation(params.location);
  const locationId = locationKey ? HARMONY_LOCATIONS[locationKey].id : null;
  const query = locationKey ? `?location=${locationKey}` : "";

  const events = await fetchPublicBoards("EVENT", locationId);

  return (
    <main className="boardPage">
      <BoardHeader active="event" location={locationKey} />
      <section className="boardHero sectionShell">
        <p className="eyebrow">EVENT</p>
        <h1>이벤트</h1>
        <p>{locationKey ? `${HARMONY_LOCATIONS[locationKey].name} 이벤트입니다.` : "메인 홈페이지 이벤트입니다."}</p>
      </section>

      <nav className="boardFilters sectionShell" aria-label="이벤트 지점 필터">
        <Link className={!locationKey ? "isActive" : ""} href="/events">메인</Link>
        <Link className={locationKey === "gangnam" ? "isActive" : ""} href="/events?location=gangnam">강남 본점</Link>
        <Link className={locationKey === "daejeon" ? "isActive" : ""} href="/events?location=daejeon">대전 유성점</Link>
      </nav>

      <section className="eventBoardGrid sectionShell">
        {events.length ? events.map((event) => {
          const metadata = getEventMetadata(event);
          const summary = websiteHtmlToText(event.content);
          return (
            <Link className="eventBoardCard" href={`/events/${event.id}${query}`} key={event.id}>
              <div className="eventBoardImage">
                {metadata.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={metadata.imageUrl} alt="" />
                ) : <span>HARMONY EVENT</span>}
              </div>
              <div className="eventBoardCopy">
                <div className="eventBoardMeta">
                  <span>{getLocationLabel(event.location_id)}</span>
                  <time>{formatEventPeriod(event)}</time>
                </div>
                <h2>{event.title}</h2>
                <p>{summary.slice(0, 150)}{summary.length > 150 ? "…" : ""}</p>
                <b>자세히 보기 →</b>
              </div>
            </Link>
          );
        }) : (
          <div className="boardEmpty eventBoardEmpty">
            <strong>현재 등록된 이벤트가 없습니다.</strong>
            <p>새 이벤트가 등록되면 이곳에 표시됩니다.</p>
          </div>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
