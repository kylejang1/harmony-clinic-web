import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@harmony/ui";
import { BoardHeader, type CommunityLocation } from "../../../components/board-header";
import { fetchPublicBoard, getLocationLabel, HARMONY_LOCATIONS } from "../../../lib/boards";
import { sanitizeWebsiteHtml } from "../../../lib/public-html";

function parseLocation(value?: string): CommunityLocation | undefined {
  return value === "gangnam" || value === "daejeon" ? value : undefined;
}

export default async function NoticeDetailPage({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ location?: string }>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const location = parseLocation(query.location);
  const notice = await fetchPublicBoard(id, "NOTICE");
  const expectedLocationId = location ? HARMONY_LOCATIONS[location].id : null;
  if (!notice || notice.location_id !== expectedLocationId) notFound();

  const date = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric" }).format(new Date(notice.published_at ?? notice.created_at));
  const backHref = location ? `/notices?location=${location}` : "/notices";
  const contentHtml = sanitizeWebsiteHtml(notice.content);

  return (
    <main className="boardPage">
      <BoardHeader active="notice" location={location} />
      <article className="boardDetail sectionShell">
        <div className="boardDetailMeta">
          {notice.is_pinned ? <span className="boardPinned">중요</span> : null}
          <span>{getLocationLabel(notice.location_id)}</span>
          <time>{date}</time>
        </div>
        <h1>{notice.title}</h1>
        <div className="boardDetailBody richTextContent" dangerouslySetInnerHTML={{ __html: contentHtml }} />
        <Link className="boardBackLink" href={backHref}>← 공지사항 목록</Link>
      </article>
      <SiteFooter />
    </main>
  );
}
