import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@harmony/ui";
import { BoardHeader, type CommunityLocation } from "../../../components/board-header";
import { fetchPublicBoard, getEventMetadata, getLocationLabel, HARMONY_LOCATIONS } from "../../../lib/boards";
import { formatEventPeriod } from "../../../lib/events";
import { sanitizeWebsiteHtml } from "../../../lib/public-html";

function parseLocation(value?: string): CommunityLocation | undefined {
  return value === "gangnam" || value === "daejeon" ? value : undefined;
}

export default async function EventDetailPage({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ location?: string }>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const location = parseLocation(query.location);
  const event = await fetchPublicBoard(id, "EVENT");
  const expectedLocationId = location ? HARMONY_LOCATIONS[location].id : null;
  if (!event || event.location_id !== expectedLocationId) notFound();

  const metadata = getEventMetadata(event);
  const backHref = location ? `/events?location=${location}` : "/events";
  const contentHtml = sanitizeWebsiteHtml(event.content);

  return (
    <main className="boardPage">
      <BoardHeader active="event" location={location} />
      <article className="eventDetail sectionShell">
        <div className="eventDetailMeta">
          <span>{getLocationLabel(event.location_id)}</span>
          <time>{formatEventPeriod(event)}</time>
        </div>
        <h1>{event.title}</h1>

        {metadata.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="eventDetailImage" src={metadata.imageUrl} alt="" />
        ) : null}

        <div className="boardDetailBody richTextContent" dangerouslySetInnerHTML={{ __html: contentHtml }} />

        <div className="eventDetailActions">
          <Link className="boardBackLink" href={backHref}>← 이벤트 목록</Link>
          {metadata.ctaHref ? (
            <Link className="primaryButton" href={metadata.ctaHref}>
              {metadata.ctaLabel || "자세히 보기"} <span>→</span>
            </Link>
          ) : null}
        </div>
      </article>
      <SiteFooter />
    </main>
  );
}
