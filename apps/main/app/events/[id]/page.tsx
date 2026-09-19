import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@harmony/ui";
import { BoardHeader } from "../../../components/board-header";
import { fetchPublicBoard, getEventMetadata, getLocationLabel } from "../../../lib/boards";
import { formatEventPeriod } from "../../../lib/events";

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await fetchPublicBoard(id, "EVENT");
  if (!event) notFound();

  const metadata = getEventMetadata(event);

  return (
    <main className="boardPage">
      <BoardHeader />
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

        <div className="boardDetailBody">
          {event.content.split("\n").map((line, index) => line ? <p key={index}>{line}</p> : <br key={index} />)}
        </div>

        <div className="eventDetailActions">
          <Link className="boardBackLink" href="/events">← 이벤트 목록</Link>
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
