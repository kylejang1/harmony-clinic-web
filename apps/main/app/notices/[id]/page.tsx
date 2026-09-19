import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@harmony/ui";
import { BoardHeader, type CommunityLocation } from "../../../components/board-header";
import { fetchPublicBoard, getLocationLabel } from "../../../lib/boards";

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
  if (!notice) notFound();

  const date = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric" }).format(new Date(notice.published_at ?? notice.created_at));
  const backHref = location ? `/notices?location=${location}` : "/notices";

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
        <div className="boardDetailBody">
          {notice.content.split("\n").map((line, index) => line ? <p key={index}>{line}</p> : <br key={index} />)}
        </div>
        <Link className="boardBackLink" href={backHref}>← 공지사항 목록</Link>
      </article>
      <SiteFooter />
    </main>
  );
}
